import { Box, Grid, Typography } from '@mui/material';
import { FileText, Trash } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { getChannelList, getPageList, getSectionList, getTemplateTypes, uploadTemplate } from '../../../api/templates';
import ReusableModal from '../../common/ReusableModal';

import * as UiComponents from '../../ui';


const TemplatesUploadModal = ({ open, handleClose }) => {  

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    channel_ids: [],
    section_ids: [],
    pages: [],
    template_type_ids: [],
    reference_number: '',
    description: '',
    num_pages: ''
  });


  const [channelOptions, setChannelOptions] = useState([]);
  const [sectionOptions, setSectionOptions] = useState([]);
  const [pageOptions, setPageOptions] = useState([]);
  const [templateTypesOptions, setTemplateTypesOptions] = useState([]);
  
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [files, setFiles] = useState([]);

  const categoryOptions = [
    { value: 'Page Libraries', label: 'Page Libraries' },
    { value: 'Templates', label: 'Templates' },
  ];

  const fetchDataAndSetOptions = async (apiCall, setOptionsFunction, dataTransformer) => {
    try {
      const response = await apiCall();
      if (response.success) {
        const transformedData = response.data.map(dataTransformer);
        setOptionsFunction(transformedData);
      }
    } catch (error) {
      console.log(error, "error");
    }
  };

  const sectionTransformer = (item) => ({
    value: item.SEC_ID,
    label: item.SEC_NAME,
  });

  const pageTransformer = (item) => ({
    value: item.value,
    label: item.title,
  });

  const channelTransformer = (item) => ({
    value: item.PUB_ID,
    label: item.PUB_NAME,
  });

  const templateTypeTransformer = (item) => ({
    value: item.id,
    label: item.template_type_name,
  });

  useEffect(() => {
    fetchDataAndSetOptions(getSectionList, setSectionOptions, sectionTransformer);
    fetchDataAndSetOptions(getPageList, setPageOptions, pageTransformer);
    fetchDataAndSetOptions(getChannelList, setChannelOptions, channelTransformer);
    fetchDataAndSetOptions(getTemplateTypes, setTemplateTypesOptions, templateTypeTransformer);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileChange = (selectedFiles) => {
    setFiles(selectedFiles);
    
    if (selectedFiles && selectedFiles.length > 0) {
      const file = selectedFiles[0];
      const actualFile = file instanceof File ? file : file.file || file;
      
      // Validate file type
      if (actualFile && actualFile.name) {
        const fileName = actualFile.name.toLowerCase();
        const validExtensions = ['.indd', '.qxp'];
        const isValidFile = validExtensions.some(ext => fileName.endsWith(ext));
        
        if (!isValidFile) {
          toast.error('Please select a valid INDD or QXP file. Other file types are not supported.');
          setUploadedFile(null);
          setFiles([]);
          return;
        }
      }
      
      setUploadedFile(file);
    } else {
      setUploadedFile(null);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setFiles([]);
  };

  const extractValuesForAPI = () => {
    const formDataToSend = new FormData();
    
    // Add basic form fields
    if (formData.name) formDataToSend.append('name', formData.name);
    if (formData.description) formDataToSend.append('description', formData.description);
    if (formData.reference_number) formDataToSend.append('reference_number', formData.reference_number);
    if (formData.num_pages) formDataToSend.append('num_pages', Number(formData.num_pages));
    
    // Add array fields
    if (Array.isArray(formData.channel_ids) && formData.channel_ids.length > 0) {
      formData.channel_ids.forEach(item => formDataToSend.append('channel_ids[]', Number(item.value)));
    }
    if (Array.isArray(formData.section_ids) && formData.section_ids.length > 0) {
      formData.section_ids.forEach(item => formDataToSend.append('section_ids[]', Number(item.value)));
    }
    if (Array.isArray(formData.pages) && formData.pages.length > 0) {
      formData.pages.forEach(item => formDataToSend.append('pages[]', Number(item.value)));
    }
    if (Array.isArray(formData.template_type_ids) && formData.template_type_ids.length > 0) {
      formData.template_type_ids.forEach(item => formDataToSend.append('template_type_ids[]', Number(item.value)));
    }
    
    // Add file
    if (uploadedFile) {
      const fileToUpload = uploadedFile instanceof File ? uploadedFile : uploadedFile.file;
      if (fileToUpload instanceof File) {
        formDataToSend.append('file', fileToUpload);
      }
    }
    
    return formDataToSend;
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      channel_ids: [],
      section_ids: [],
      pages: [],
      template_type_ids: [],
      reference_number: '',
      description: '',
      num_pages: ''
    });
    setUploadedFile(null);
    setFiles([]);
  };

  const handleSaveTemplate = async () => {
    setIsUploading(true);
    
    const formDataToSend = extractValuesForAPI();

    try {
      const response = await uploadTemplate(formDataToSend);
      if (response.success) {
        toast.success('Template uploaded successfully!');
        handleClose();
        resetForm();
      } else {
        toast.error('Failed to upload template: ' + response.message);
      }
    } catch (error) {
      console.log(error, "error");
      toast.error('An error occurred while uploading template.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <ReusableModal open={open} handleClose={handleClose} title="Upload New">
      <Box className="noBg">
        <Grid container spacing={6}>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="Name"
              id="inputName"
              size="large"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Category"
              value={formData.category}
              onChange={(event) =>
                handleInputChange('category', event.target.value)
              }
              options={categoryOptions}
              size="large"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Channel"
              value={formData.channel_ids}
              onChange={(event) =>
                handleInputChange('channel_ids', event.target.value)
              }
              options={channelOptions}
              size="large"
              isMultiple={true}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Section"
              value={formData.section_ids}
              onChange={(event) =>
                handleInputChange('section_ids', event.target.value)
              }
              options={sectionOptions}
              size="large"
              isMultiple={true}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Page"
              value={formData.pages}
              onChange={(event) =>
                handleInputChange('pages', event.target.value)
              }
              options={pageOptions}
              size="large"
              isMultiple={true}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Template Types"
              value={formData.template_type_ids}
              onChange={(event) =>
                handleInputChange('template_type_ids', event.target.value)
              }
              options={templateTypesOptions}
              size="large"
              isMultiple={true}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="Reference Number"
              id="referenceNumber"
              size="large"
              value={formData.reference_number}
              onChange={(e) =>
                handleInputChange('reference_number', e.target.value)
              }
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="Pages Number"
              id="pagesNumber"
              size="large"
              type="number"
              value={formData.num_pages}
              onChange={(e) => handleInputChange('num_pages', e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={12} md={12}>
            <UiComponents.CustomTextarea
              label="Description"
              id="textareaDescription"
              minRows={3}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={12} md={12}>
            <Box className="">
              <UiComponents.CustomFileUpload
                label="Select a template file to upload"
                subLabel="Only INDD and QXP files are supported"
                setFiles={handleFileChange}
                files={files}
                id="upload_template"
              />
            </Box>
          </Grid>

          {/* Display uploaded file */}
          {uploadedFile && (
            <Grid item xs={12} sm={12} md={12}>
              <Box>
                <Typography variant="body1" fontWeight={600} mb={2}>
                  Uploaded File:
                </Typography>
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    padding: '12px',
                    backgroundColor: '#f9f9f9',
                  }}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    sx={{ width: 'calc(100% - 50px)' }}
                  >
                    <Box
                      sx={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '4px',
                        marginRight: '12px',
                        backgroundColor: '#e3f2fd',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <FileText size={16} />
                    </Box>
                    <Box>
                      {(() => {
                        const file = uploadedFile instanceof File ? uploadedFile : uploadedFile.file || uploadedFile;
                        return (
                          <>
                            <Typography variant="body2" fontWeight={600}>
                              {file.name}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              {file.size ? (file.size / 1024 / 1024).toFixed(2) + ' MB' : 'Unknown size'}
                            </Typography>
                          </>
                        );
                      })()}
                    </Box>
                  </Box>
                  <UiComponents.CustomIconButton
                    onClick={handleRemoveFile}
                    aria-label="remove file"
                    color="error"
                    size="small"
                  >
                    <Trash size={16} />
                  </UiComponents.CustomIconButton>
                </Box>
              </Box>
            </Grid>
          )}
        </Grid>

        <Box mt={7} display="flex" justifyContent="flex-end" gap={5}>
          <UiComponents.CustomButton
            variant="outlined"
            size="large"
            color="primary"
            onClick={handleClose}
            disabled={isUploading}
          >
            Close
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="contained"
            size="large"
            color="primary"
            onClick={handleSaveTemplate}
            disabled={isUploading}
          >
            {isUploading ? 'Uploading...' : 'Save'}
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

TemplatesUploadModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default TemplatesUploadModal;
