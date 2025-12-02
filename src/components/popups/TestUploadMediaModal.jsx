import { Box, Typography, CircularProgress } from '@mui/material';
import { Trash } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import ReusableModal from 'components/common/ReusableModal';
import { endPoints } from '../../api/endpoints';
import {
  postApiCall,
  getApiCall,
  deleteApiCall,
  putApiCall,
} from '../../api/methods';
import 'assets/scss/filesList.scss';
import { fetchRelatedMedia, setRelatedMedia } from '../../store/actions/storiesActions';
import { setMediaBuilder } from '../../store/actions/storiesMediaActions';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import { formatMediaData } from '../../utils/storiesMediaUtils/storiesUtils';
import * as UiComponents from '../ui';
import CustomFileUpload from '../ui/CustomFileUpload';
import EditMetadataModal from './EditMetadataModal';

const FileUploadMetadataModal = ({
  // Core modal props
  closePopup,
  openedPopup,
  modalKey = 'upload_media',

  // Data props
  selectedStoryId,
  entityId, // More generic than selectedStoryId
  entityType = 'story_id', // 'story', 'article', 'project', etc.

  isMultiple = true,
  singleFileFieldName = 'file',
  // API configuration
  apiEndpoints = {
    upload: endPoints.media.uploadMedia,
    fetch: endPoints.media.storyPendingMedia,
    delete: endPoints.media.deletePendingMedia,
    save: endPoints.media.saveMedia,
    relatedMedia: endPoints.stories.storyRelatedMedia,
  },

  // UI customization
  title = 'Add New',
  uploadLabel = 'Select an image or a video to upload',
  uploadSubLabel = 'or drag and drop it here',
  acceptedFileTypes = ['image/*', 'video/*'],
  maxFileSize = 10 * 1024 * 1024, // 10MB
  maxFiles = 10,

  // Feature flags
  enableMetadataEdit = true,
  enableFileDelete = true,
  enableBulkUpload = true,
  showFileCount = true,
  showProgress = true,
  isSaveButton = true,
  CloseAfterUpload = false,
  // Custom handlers
  onFileUpload,
  onFileDelete,
  onMetadataUpdate,
  onSaveComplete,
  onError,

  // Custom validation
  validateFile,

  // Redux actions (optional - for backwards compatibility)
  reduxActions = {
    setRelatedMedia,
    setMediaBuilder,
    fetchRelatedMedia,
  },

  // Custom styling
  customStyles = {},

  // Additional metadata fields
  additionalMetadataFields = [],

  // Custom components
  CustomFileUploadComponent = CustomFileUpload,
  CustomEditMetadataComponent = EditMetadataModal,
}) => {
  const dispatch = useDispatch();
  const [selectedFile, setSelectedFile] = useState(null);
  const { story_id } = useParams();

  // Dynamic entity ID resolution
  const effectiveEntityId = entityId || selectedStoryId || story_id;

  const [files, setFiles] = useState([]);
  const [uploadedMedia, setUploadedMedia] = useState([]);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Custom file validation
  const validateFileInternal = useCallback((file) => {
    const errors = [];

    // Size validation
    if (file.size > maxFileSize) {
      errors.push(`File size exceeds ${maxFileSize / (1024 * 1024)}MB limit`);
    }

    // Type validation
    if (acceptedFileTypes.length > 0) {
      const isValidType = acceptedFileTypes.some(type => {
        if (type.includes('*')) {
          return file.type.startsWith(type.replace('*', ''));
        }
        return file.type === type;
      });

      if (!isValidType) {
        errors.push(`File type ${file.type} not accepted`);
      }
    }
    // Custom validation

    const customErrors = validateFile(file);

    if (customErrors) {
      errors.push(...(Array.isArray(customErrors) ? customErrors : [customErrors]));
      // toast.error(`${file.name}: ${customErrors.join(', ')}`);
    }


    return errors;
  }, [maxFileSize, acceptedFileTypes, validateFile]);

  const handleEditMetadata = (file) => {
    setSelectedFile(file);
    setEditModalOpen(true);
  };

  const handleSaveMetadata = async (metadata) => {
    const payload = {
      media_id: metadata.im_files_id,
      title: metadata.im_files_title || undefined,
      captured_on: new Date().toISOString(),
      keywords: metadata.keywords || '',
      language: metadata.language || undefined,
      caption: metadata.im_files_caption || undefined,
      description: metadata.im_files_description || undefined,
      status: metadata.status || undefined,
      type: metadata.type || 'normal',
      categories: metadata.categories || [],
      cms_category: metadata.cms_category || undefined,
      [entityType]: effectiveEntityId,

      // Add additional metadata fields
      ...additionalMetadataFields.reduce((acc, field) => {
        if (metadata[field.key] !== undefined) {
          acc[field.key] = metadata[field.key];
        }
        return acc;
      }, {}),
    };

    try {
      const response = await postApiCall(apiEndpoints.upload, payload);
      if (response.success) {
        toast.success('Media updated successfully!');
        await fetchUploadedMedia();

        // Custom handler
        if (onMetadataUpdate) {
          onMetadataUpdate(metadata, response);
        }
      } else {
        const errorMsg = 'Failed to update media: ' + response.message;
        toast.error(errorMsg);
        if (onError) onError(new Error(errorMsg));
      }
    } catch (error) {
      console.error('Error updating media:', error);
      toast.error('An error occurred while updating media.');
      if (onError) onError(error);
    }
  };

  const uploadFiles = async (files) => {
    // Validate files
    const validFiles = [];
    const fileErrors = {};

    for (const file of files) {
      const validationErrors = validateFileInternal(file);

      if (validationErrors.length > 0) {
        fileErrors[file.name] = validationErrors;
        toast.error(`${file.name}: ${validationErrors.join(', ')}`);
      } else {
        validFiles.push(file);
      }
    }

    if (validFiles.length === 0) {
      setErrors(fileErrors);
      return;
    }

    // Check max files limit
    if (uploadedMedia.length + validFiles.length > maxFiles) {
      toast.error(`Maximum ${maxFiles} files allowed`);
      return;
    }

    // const previousUploadedMedia = uploadedMedia;
    const uploadPromises = validFiles.map(async (file) => {
      const randomId = Math.random().toString(36).substring(2, 15);
      const formData = new FormData();

      // Add file to UI immediately
      setUploadedMedia((prev) => [
        ...prev,
        {
          file,
          id: randomId,
          name: file.name,
          // it will show default image until the file is being uploaded in show progress bar
          // after the file is uploaded, it will show the uploaded image 
          // after the fetchUploadedMedia is called
          main_image_url: Images.defaultImage,
          progress: 0,
          uploading: true,
        },
      ]);

      // Simulate progress if enabled
      if (showProgress) {
        let progress = 0;
        const interval = setInterval(() => {
          if (progress < 100) {
            progress += 5;
            setUploadProgress((prev) => ({
              ...prev,
              [randomId]: progress,
            }));
          } else {
            clearInterval(interval);
          }
        }, 200);
      }

      formData.append(isMultiple ? 'files[]' : singleFileFieldName, file);
      formData.append(entityType, effectiveEntityId);

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      try {
        const response = await postApiCall(apiEndpoints.upload, formData, config);
        if (response?.success) {
          // Custom handler
          if (onFileUpload) {
            onFileUpload(file, response);
          }
          return response;
        }
        throw new Error(response?.message || 'Upload failed');
      } catch (error) {
        console.error('Error uploading file:', error);
        toast.error(`Error uploading ${file.name}: ${error.message}`);

        // Remove failed upload from UI
        setUploadedMedia((prev) => prev.filter(f => f.id !== randomId));

        if (onError) onError(error);
        throw error;
      }
    });

    try {
      await Promise.all(uploadPromises);
      if (endPoints?.fetch)
        await fetchUploadedMedia();
      toast.success(`${validFiles.length} file(s) uploaded successfully`);
      if(CloseAfterUpload){
        closePopup(modalKey);
      }
    } catch (error) {
      // Some uploads failed, but successful ones should still be visible
      console.error('Some uploads failed:', error);
    }
  };

  const fetchUploadedMedia = async () => {
    setLoading(true);
    try {
      const params = {
        [entityType]: effectiveEntityId,
      };

      const response = await getApiCall(apiEndpoints.fetch, params);
      if (response && response.data) {
        setUploadedMedia(response.data);
      } else {
        const errorMsg = 'Failed to fetch uploaded media: ' + (response?.message || 'Unknown error');
        console.error(errorMsg);
        toast.error(errorMsg);
        if (onError) onError(new Error(errorMsg));
      }
    } catch (error) {
      console.error('Error fetching uploaded media:', error);
      toast.error('Error fetching uploaded media');
      if (onError) onError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (selectedFiles) => {
    setFiles(selectedFiles);
    if (enableBulkUpload) {
      uploadFiles(selectedFiles);
    }
  };

  const handleDeleteMedia = async (file) => {
    if (!enableFileDelete) return;

    const params = {
      [entityType]: effectiveEntityId,
      media_id: file?.im_files_id,
    };

    try {
      const response = await deleteApiCall(apiEndpoints.delete, params);
      if (response.success) {
        toast.success('Media deleted successfully!');
        setUploadedMedia(uploadedMedia.filter((f) => f.id !== file.id));

        // Custom handler
        if (onFileDelete) {
          onFileDelete(file, response);
        }
      } else {
        const errorMsg = 'Failed to delete media: ' + response.message;
        toast.error(errorMsg);
        if (onError) onError(new Error(errorMsg));
      }
    } catch (error) {
      console.error('Error deleting media:', error);
      toast.error('An error occurred while deleting media.');
      if (onError) onError(error);
    }
  };

  const handleSaveMedia = async () => {
    try {
      const params = {
        [entityType]: effectiveEntityId,
      };

      const response = await putApiCall(apiEndpoints.save, params);

      if (apiEndpoints.relatedMedia && reduxActions.setRelatedMedia) {
        const res = await getApiCall(apiEndpoints.relatedMedia, params);
        const formattedData = formatMediaData(res.data);

        dispatch(reduxActions.setRelatedMedia(formattedData));
        if (reduxActions.setMediaBuilder) {
          dispatch(reduxActions.setMediaBuilder(formattedData));
        }
        if (reduxActions.fetchRelatedMedia) {
          dispatch(reduxActions.fetchRelatedMedia(effectiveEntityId));
        }
      }

      if (response) {
        toast.success('Media saved successfully!');
        closePopup(modalKey);

        // Custom handler
        if (onSaveComplete) {
          onSaveComplete(response);
        }
      }
    } catch (error) {
      console.error('Error saving media:', error);
      toast.error('Error saving media');
      if (onError) onError(error);
    }
  };

  useEffect(() => {
    if (effectiveEntityId && isSaveButton) {
      fetchUploadedMedia();
    }
  }, [effectiveEntityId]);

  return (
    <>
      {/* Main File Upload Modal */}
      <ReusableModal
        open={openedPopup(modalKey)}
        handleClose={() => closePopup(modalKey)}
        title={title}
        sx={customStyles.modal}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8, ...customStyles.container }}>
          <CustomFileUploadComponent
            label={uploadLabel}
            subLabel={uploadSubLabel}
            setFiles={handleFileChange}
            files={files}
            id={modalKey}
            acceptedTypes={acceptedFileTypes}
            maxSize={maxFileSize}
            maxFiles={isMultiple ? maxFiles : 1}
            multiple={isMultiple}
            {...customStyles.fileUpload}
          />

          {loading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="100%"
            >
              <CircularProgress />
            </Box>
          ) : (
            <Box sx={customStyles.filesList}>
              {showFileCount && (
                <Typography
                  variant="body1"
                  fontWeight={700}
                  component={'h6'}
                  sx={{ color: palette.variables.greyishBlue }}
                  mb={3}
                >
                  Files: {uploadedMedia?.length}
                </Typography>
              )}

              {uploadedMedia?.map((file, index) => (
                <Box
                  key={file.id || index}
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  className="filesEntry"
                  sx={customStyles.fileEntry}
                >
                  <Box
                    display="flex"
                    sx={{ width: 'calc(100% - 164px)' }}
                    alignItems="center"
                  >
                    <Box
                      sx={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '8px',
                        marginRight: '8px',
                        ...customStyles.thumbnail,
                      }}
                    >
                      <UiComponents.CustomImage
                        src={file?.main_image_url}
                        alt={file?.im_files_title}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = Images.defaultImage;
                        }}
                      />
                    </Box>
                    <Box>
                      <Typography variant="body3" fontWeight={600}>
                        {file?.im_files_title || file?.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        mt={0}
                        sx={{ color: palette.neutral[800] }}
                      >
                        {file.size}
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      width: '264px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                    }}
                  >
                    {file?.uploading && showProgress ? (
                      <Box sx={{ width: '200px' }}>
                        <UiComponents.CustomLinearProgress
                          value={uploadProgress[file.id] || 0}
                        />
                      </Box>
                    ) : (
                      <>
                        {enableMetadataEdit && (
                          <UiComponents.CustomButton
                            variant="text"
                            color="primary"
                            sx={{ textDecoration: 'underline', mr: 2 }}
                            onClick={() => handleEditMetadata(file)}
                          >
                            Edit Metadata
                          </UiComponents.CustomButton>
                        )}

                        {enableFileDelete && (
                          <UiComponents.CustomIconButton
                            onClick={() => handleDeleteMedia(file)}
                            aria-label="delete"
                            color="error"
                          >
                            <Trash />
                          </UiComponents.CustomIconButton>
                        )}
                      </>
                    )}
                  </Box>
                </Box>
              ))}
            </Box>
          )}

          {isSaveButton && <Box display="flex" sx={customStyles.actions}>
            <Box className="formActions" sx={{ width: '100%' }}>
              <Box className="leftButtonsGroup">
                <UiComponents.CustomButton
                  size="large"
                  variant="outlined"
                  color="primary"
                  onClick={() => closePopup(modalKey)}
                >
                  Close
                </UiComponents.CustomButton>
              </Box>
              <Box
                flexGrow={1}
                display={'flex'}
                justifyContent={'flex-end'}
                alignContent={'flex-end'}
              >
                <UiComponents.CustomButton
                  size="large"
                  variant="contained"
                  color="primary"
                  onClick={handleSaveMedia}
                  disabled={uploadedMedia.length === 0}
                >
                  Finish & Save
                </UiComponents.CustomButton>
              </Box>
            </Box>
          </Box>}
        </Box>
      </ReusableModal>

      {/* Edit Metadata Modal */}
      {isEditModalOpen && (
        <CustomEditMetadataComponent
          open={isEditModalOpen}
          onClose={() => setEditModalOpen(false)}
          metadata={selectedFile}
          onSave={handleSaveMetadata}
          additionalFields={additionalMetadataFields}
        />
      )}
    </>
  );
};

FileUploadMetadataModal.propTypes = {
  // Core modal props
  closePopup: PropTypes.func.isRequired,
  openedPopup: PropTypes.func.isRequired,
  modalKey: PropTypes.string,

  // Data props
  selectedStoryId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  entityId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  entityType: PropTypes.string,
  singleFileFieldName: PropTypes.string,

  // API configuration
  apiEndpoints: PropTypes.shape({
    upload: PropTypes.string,
    fetch: PropTypes.string,
    delete: PropTypes.string,
    save: PropTypes.string,
    relatedMedia: PropTypes.string,
  }),

  // UI customization
  title: PropTypes.string,
  uploadLabel: PropTypes.string,
  uploadSubLabel: PropTypes.string,
  acceptedFileTypes: PropTypes.arrayOf(PropTypes.string),
  maxFileSize: PropTypes.number,
  maxFiles: PropTypes.number,

  // Feature flags
  enableMetadataEdit: PropTypes.bool,
  enableFileDelete: PropTypes.bool,
  enableBulkUpload: PropTypes.bool,
  showFileCount: PropTypes.bool,
  showProgress: PropTypes.bool,
  isMultiple: PropTypes.bool,
  isSaveButton: PropTypes.bool,
  CloseAfterUpload: PropTypes.bool,

  // Custom handlers
  onFileUpload: PropTypes.func,
  onFileDelete: PropTypes.func,
  onMetadataUpdate: PropTypes.func,
  onSaveComplete: PropTypes.func,
  onError: PropTypes.func,

  // Custom validation
  validateFile: PropTypes.func,

  // Redux actions
  reduxActions: PropTypes.shape({
    setRelatedMedia: PropTypes.func,
    setMediaBuilder: PropTypes.func,
    fetchRelatedMedia: PropTypes.func,
  }),

  // Custom styling
  customStyles: PropTypes.object,

  // Additional metadata fields
  additionalMetadataFields: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    type: PropTypes.string,
    required: PropTypes.bool,
  })),

  // Custom components
  CustomFileUploadComponent: PropTypes.elementType,
  CustomEditMetadataComponent: PropTypes.elementType,
};

export default FileUploadMetadataModal;