import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { Suspense, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  fetchApiOptions,
  updateApiConfig as updateApiConfigAPI,
  createApiConfig
} from "../../../../api/admin";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomSelect } from "../../../ui";
import { apiTypeComponents, transformFormValues } from './apiTypeComponents';

const AddEditModal = ({ isModalOpen, setIsModalOpen, isEdit, initialData, onSave }) => {
  const [formValues, setFormValues] = useState({
    ac_name: '',
    apiType: '',
    ac_publication_id: '',
    apiConfig: {},
  });
  const [apiOptions, setApiOptions] = useState([])

  const [isSaving, setIsSaving] = useState(false);

  const handleApiTypeChange = (newApiType) => {
    setFormValues({
      ...formValues,
      apiType: newApiType,
      apiConfig: {} // Reset API-specific config when type changes
    });
  };

  const getApiOptions = async () => {
    const response = await fetchApiOptions()
    if (response.success) {
      setApiOptions(
        response.data.map((item) => ({
          value: item.key,
          label: item.name,
        }))
      );
    }
  }

  const updateApiConfig = (configData) => {
    setFormValues({
      ...formValues,
      apiConfig: configData
    });
  };

  useEffect(() => {
    if (isEdit && initialData) {
      // Map the fetched data to form values
      const apiTypeValue = initialData.ac_api_type ?
        { value: initialData.ac_api_type, label: getApiTypeLabel(initialData.ac_api_type) } :
        '';

      setFormValues({
        ac_id: initialData.ac_id || '', // Include ID for updates
        ac_name: initialData.ac_name || '',
        apiType: apiTypeValue,
        ac_publication_id: initialData.ac_publication_id || '',
        apiConfig: {
          ac_name: initialData.ac_name || '',
          ac_type: initialData.ac_type || '',
          ac_publication_id: initialData.ac_publication_id || '',
          ...extractApiSpecificConfig(initialData)
        },
      });
    } else {
      // Reset form for new entries
      setFormValues({
        ac_name: '',
        apiType: '',
        ac_publication_id: '',
        apiConfig: {},
      });
    }
    getApiOptions()
  }, [isEdit, initialData, isModalOpen]);

  // Helper function to get API type label from options
  const getApiTypeLabel = (apiTypeKey) => {
    const option = apiOptions.find(opt => opt.value === apiTypeKey);
    return option ? option.label : apiTypeKey;
  };

  // Helper function to extract API-specific configuration from the response
  const extractApiSpecificConfig = (data) => {
    const apiSpecificConfig = {};

    // Extract all fields that are not base fields
    const baseFields = ['ac_id', 'ac_name', 'ac_type', 'ac_publication_id', 'ac_api_type', 'ac_url', 'ac_version'];

    Object.keys(data).forEach(key => {
      if (!baseFields.includes(key)) {
        apiSpecificConfig[key] = data[key];
      }
    });

    return apiSpecificConfig;
  };

  /**
   * Renders the appropriate API type configuration component
   * based on the selected API type with lazy loading
   */
  const renderApiTypeFields = () => {
    if (!formValues.apiType) {
      return null;
    }

    const ApiTypeComponent = apiTypeComponents[formValues.apiType.value || formValues.apiType];

    if (!ApiTypeComponent) {
      return null;
    }

    return (
      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="100px">
            <CircularProgress size={24} />
          </Box>
        }
      >
        <ApiTypeComponent
          config={formValues.apiConfig}
          onChange={updateApiConfig}
        />
      </Suspense>
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    // Basic validation
    if (!formValues.apiType) {
      toast.error('Please select an API type');
      return;
    }

    setIsSaving(true);

    try {
      const apiData = {
        name: formValues.apiConfig?.ac_name,
        api_type: formValues.apiType?.value,
        type: formValues.apiConfig?.ac_type?.value,
        publication_id: formValues.apiConfig?.ac_publication_id?.value || undefined,
        version: formValues.apiConfig?.version || 0,
        secret_key: formValues.apiConfig.secretKey || '',
        url: formValues.apiConfig?.ac_url || '',
        data: {},
      };

      const data = transformFormValues(formValues.apiConfig);
      apiData.data = data;

      // Add ID for update operations
      if (isEdit && formValues.ac_id) {
        apiData.ac_id = formValues.ac_id;
      }

      if (isEdit) {
        // Call update API
        const response = await updateApiConfigAPI(apiData);
        if (response?.success) {
          toast.success('API configuration updated successfully!');
          setIsModalOpen(false);
          if (onSave) {
            onSave();
          }
        } else {
          toast.error(response?.message || 'Failed to update API configuration');
        }
      } else {
        // Call create API for new entries
        const response = await createApiConfig(apiData);
        if (response?.success) {
          toast.success('API configuration added successfully!');
          setIsModalOpen(false);
          if (onSave) {
            onSave();
          }
        } else {
          toast.error(response?.message || 'Failed to create API configuration');
        }
      }

    } catch (error) {
      console.error('Error saving API configuration:', error);
      toast.error('An error occurred while saving the configuration');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        title={`${isEdit ? 'Edit' : 'Add New'} API Configuration`}
      >
        <Box className="formPad noPad">
          {isSaving ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="300px"
            >
              <CircularProgress />
            </Box>
          ) : (
            <form onSubmit={handleSave}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* Basic Configuration Fields */}
                <Box
                  sx={{
                    display: 'flex',
                    marginTop: '0 -6px 0 ',
                    width: '100%',
                    flexWrap: 'wrap',
                  }}
                >
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomSelect
                      isMultiple={false}
                      required={true}
                      name="apiType"
                      label="API Type"
                      value={formValues.apiType}
                      onChange={(e) => handleApiTypeChange(e.target.value)}
                      options={apiOptions}
                    />
                  </Box>

                  {/* Dynamic API Type-Specific Fields */}
                  {renderApiTypeFields()}
                </Box>

                {/* Form Actions */}
                <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
                  <CustomButton
                    variant="contained"
                    color="primary"
                    size="medium"
                    type="submit"
                    disabled={isSaving}
                  >
                    {isSaving ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : isEdit ? (
                      'Update'
                    ) : (
                      'Add'
                    )}
                  </CustomButton>
                </Box>
              </Box>
            </form>
          )}
        </Box>
      </ReusableModal>
    </div>
  );
};

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  initialData: PropTypes.object,
  onSave: PropTypes.func,
};

AddEditModal.defaultProps = {
  initialData: null,
  onSave: null,
};

export default AddEditModal;