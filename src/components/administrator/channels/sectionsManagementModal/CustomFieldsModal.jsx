import { Box, CircularProgress, Typography } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import AceEditor from 'react-ace';
import { toast } from "sonner";
import { endPoints } from "../../../../api/endpoints";
import { getApiCallSafe, putApiCallSafe } from "../../../../api/methods";
import { parseSectionParam } from "../../../../utils/dateFormat";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton } from "../../../ui";

const CustomFieldsModal = ({ isModalOpen, setIsModalOpen, isEdit, parentId, isSubsection = false }) => {
  const [loading, setLoading] = useState(false);
  const [configurationData, setConfigurationData] = useState('');

  const fetchFields = async () => {
    setLoading(true);
    let params = {};
    if (isSubsection) {
      const { section_id, parent_id } = parseSectionParam(parentId);
      params.section_id = section_id;
      if (typeof parent_id !== 'undefined') {
        params.subsection_id = parent_id;
      }
    }

    const response = await getApiCallSafe(
      isSubsection ? endPoints.admin.showSubSectionCustomFields :
        endPoints.admin.showCustomFields,
      params,
    )

    if (response?.success) {
      const jsonString = JSON.stringify(response?.data?.description, null, 2);
      setConfigurationData(jsonString);
    } else {
      toast.error('Unable to fetch data');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFields();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    let params = {};
    if (isSubsection) {
      const { section_id, parent_id } = parseSectionParam(parentId);
      params.section_id = section_id;
      if (typeof parent_id !== 'undefined') {
        params.subsection_id = parent_id;
      }
    }
    
    try {
      await putApiCallSafe(
        isSubsection ? endPoints.admin.updateSubSectionCustomField :
          endPoints.admin.updateCustomField,
        isSubsection ? {
          ...params,
          custom_fields: JSON.parse(configurationData),
        } :
          {
            description: JSON.parse(configurationData)
          }
      )
      toast.success('Custom fields updated successfully');
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error updating custom fields:", error);
      toast.error(`Failed to update custom fields Or ${error.message}`);
      setLoading(false);
      return;
    }
    setLoading(false);
  };

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title={`${isEdit ? 'Edit' : 'Add New'} Section Custom Fields`}
    >
      <Box className="formPad noPad">
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              sx={{
                display: 'flex',
                marginTop: '0 -6px 0 ',
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <Typography variant="h6">Code Editor</Typography>
                <AceEditor
                  mode="json"
                  theme="github"
                  name="code_editor_section_management"
                  width="100%"
                  height="100%"
                  zIndex={0}
                  value={configurationData}
                  onChange={(newValue) => setConfigurationData(newValue)}
                  setOptions={{
                    enableBasicAutocompletion: true,
                    enableLiveAutocompletion: true,
                    enableSnippets: true,
                  }}
                  style={{
                    position: 'relative',
                    zIndex: 0,
                  }}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <p>Json Format</p>
                <span>
                  <pre>
                    <code>
                      {`{
  "custom_field_1": {
    "label": "language 1",
    "type": "text",
    "field_name": "language_1",
    "required": "1"
  },
  "custom_field_2": {
    "label": "language 2",
    "type": "text",
    "field_name": "language_2",
    "required": "0"
  },
  "custom_field_3": {
    "label": "language 3",
    "type": "textarea",
    "field_name": "language_3",
    "required": "0"
  },
  "custom_field_4": {
    "label": "language 4",
    "type": "checkbox",
    "field_name": "language_4",
    "required": "0"
  }
  }`}
                    </code>
                  </pre>
                </span>
              </Box>
            </Box>
            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Save'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  )
}

CustomFieldsModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  isSubsection: PropTypes.bool,
  parentId: PropTypes.string,
};

export default CustomFieldsModal