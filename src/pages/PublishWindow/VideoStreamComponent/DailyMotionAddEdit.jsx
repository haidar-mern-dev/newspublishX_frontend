import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import { Trash, Film } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  addDailyMotionVideo,
  getVideoStreamEditData,
  updateDailyMotionVideo,
  getFoldersList,
} from '../../../api/videoStream';
import ReusableModal from '../../../components/common/ReusableModal';

import {
  CustomButton,
  CustomFileUpload,
  CustomInput,
  CustomSelect,
  CustomTextarea,
  CustomIconButton,
} from '../../../components/ui';

import { useError } from '../../../contexts/ErrorContext';
import palette from '../../../theme/palette';
import 'assets/scss/filesList.scss';
import {
  renderVideoPreview,
  renderThumbnailPreview,
} from '../../../utils/video/videoStreamUtils.jsx';

const VideoAddEditModal = ({
  isModalOpen,
  setIsModalOpen,
  isEdit,
  channelList,
  videoData,
  onSuccess,
  providerUiConfig,
}) => {
  const [isSaving, setIsSaving] = useState(false);
  const [foldersList, setFoldersList] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    channel: '',
    file: null,
    thumbnail: null,
    // Add fields for edit mode
    existingThumbnail: null,
    videoUrl: null,
    videoKey: null,
    keywords: '',
    description: '',
    status: '',
    folder: '',
  });
  const { handleApiError } = useError();
  const [searchParams, setSearchParams] = useSearchParams();
  const [fileError, setFileError] = useState('');
  const [thumbnailError, setThumbnailError] = useState('');

  // Check if we should show extra fields
  const showExtraFields = providerUiConfig?.show_upload_extra_fields || false;

  // Status options
  const statusOptions = [
    { value: 'Published', label: 'Published' },
    { value: 'Unpublished', label: 'Unpublished' },
  ];

  // Validation helpers
  const isVideoFile = (file) => file && file.type.startsWith('video/');
  const isImageFile = (file) => file && file.type.startsWith('image/');

  // Fetch folders list when extra fields are shown
  useEffect(() => {
    if (showExtraFields && isModalOpen) {
      fetchFoldersList();
    }
  }, [showExtraFields, isModalOpen]);

  const fetchFoldersList = async () => {
    try {
      const response = await getFoldersList(handleApiError);
      if (response?.success) {
        setFoldersList(
          response.data.map((item) => ({
            value: item.id,
            label: item.title,
          }))
        );
      }
    } catch (error) {
      console.error('Error fetching folders:', error);
    }
  };

  useEffect(() => {
    if (isEdit && searchParams.get('key')) {
      fetchVideoStreamEditData();
    } else {
      resetFormData();
    }
  }, [isEdit, videoData, isModalOpen]);

  const resetFormData = () => {
    setFormData({
      title: '',
      channel: '',
      file: null,
      thumbnail: null,
      existingThumbnail: null,
      videoUrl: null,
      videoKey: null,
      keywords: '',
      description: '',
      status: '',
      folder: '',
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileChange = (field, files) => {
    const file = files[0] || null;
    if (field === 'file') {
      if (file && !isVideoFile(file)) {
        setFileError('Only video files are allowed.');
        return;
      }
      setFileError('');
    }
    if (field === 'thumbnail') {
      if (file && !isImageFile(file)) {
        setThumbnailError('Only image files are allowed.');
        return;
      }
      setThumbnailError('');
    }
    setFormData((prev) => ({
      ...prev,
      [field]: file,
    }));
  };

  const handleClose = () => {
    setIsModalOpen(false);
    resetFormData();
    setSearchParams({});
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.channel || (!isEdit && !formData.file)) {
      return;
    }

    setIsSaving(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('channel', formData.channel.value);

      if (formData.file) {
        formDataToSend.append('file', formData.file);
      }

      if (formData.thumbnail) {
        formDataToSend.append('thumbnail', formData.thumbnail);
      }

      // Add extra fields if enabled
      if (showExtraFields) {
        if (formData.keywords) {
          formDataToSend.append('keywords', formData.keywords);
        }
        if (formData.description) {
          formDataToSend.append('description', formData.description);
        }
        if (formData.status) {
          formDataToSend.append('status', formData.status.value);
        }
        if (formData.folder) {
          formDataToSend.append('folder', formData.folder.value);
        }
      }

      // Add ID for editing
      if (isEdit && searchParams.get('key')) {
        formDataToSend.append('key', searchParams.get('key'));
      }

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const apiFunction = isEdit ? updateDailyMotionVideo : addDailyMotionVideo;
      const response = await apiFunction(
        formDataToSend,
        config,
        handleApiError
      );

      if (response?.success) {
        handleClose();
        if (onSuccess) {
          onSuccess(response.data);
        }
      }
    } finally {
      setIsSaving(false);
    }
  };

  const fetchVideoStreamEditData = async () => {
    try {
      const response = await getVideoStreamEditData(
        { key: searchParams.get('key') },
        handleApiError
      );
      if (response.success) {
        setFormData({
          title: response.data.title || '',
          channel:
            channelList.find(
              (channel) => channel.value === response.data.channel
            ) || '',
          file: null,
          thumbnail: null,
          existingThumbnail: response.data.thumbnail || null,
          videoUrl: response.data.video_url || null,
          videoKey: response.data.key || null,
          // Set extra fields if they exist in the response
          keywords: response.data.keywords || '',
          description: response.data.description || '',
          status: response.data.status
            ? statusOptions.find((opt) => opt.value === response.data.status) ||
              ''
            : '',
          folder: response.data.folder
            ? foldersList.find(
                (folder) => folder.value === response.data.folder
              ) || ''
            : '',
        });
      }
    } catch (error) {
      console.error('Error fetching video data:', error);
    }
  };

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={handleClose}
      title={`${isEdit ? 'Edit' : 'Add'} Daily Motion Video`}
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
          <>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <CustomInput
                  label="Video Title"
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={6}>
                <CustomSelect
                  label="Channel"
                  value={formData.channel}
                  onChange={(e) => handleInputChange('channel', e.target.value)}
                  options={channelList}
                  required
                />
              </Grid>

              {/* Extra fields - only show if configured */}
              {showExtraFields && (
                <>
                  <Grid item xs={6}>
                    <CustomTextarea
                      label="Keywords"
                      value={formData.keywords}
                      onChange={(e) =>
                        handleInputChange('keywords', e.target.value)
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomTextarea
                      label="Description"
                      rows={4}
                      value={formData.description}
                      onChange={(e) =>
                        handleInputChange('description', e.target.value)
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomSelect
                      label="Status"
                      value={formData.status}
                      onChange={(e) =>
                        handleInputChange('status', e.target.value)
                      }
                      options={statusOptions}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomSelect
                      label="Folder"
                      value={formData.folder}
                      onChange={(e) =>
                        handleInputChange('folder', e.target.value)
                      }
                      options={foldersList}
                    />
                  </Grid>
                </>
              )}

              {/* Show video preview for edit mode */}
              {isEdit &&
                renderVideoPreview({
                  videoUrl: formData.videoUrl,
                  title: formData.title,
                  label: 'Current Video',
                })}

              {!isEdit && (
                <Grid item xs={6}>
                  <CustomFileUpload
                    label="Select Video File"
                    subLabel="or drag and drop it here"
                    setFiles={(files) => handleFileChange('file', files)}
                    files={formData.file ? [formData.file] : []}
                    id="upload_video"
                    accept="video/*"
                  />
                  {fileError && (
                    <Typography color="error" variant="caption" sx={{ ml: 1 }}>
                      {fileError}
                    </Typography>
                  )}
                </Grid>
              )}
              <Grid item xs={isEdit ? 12 : 6}>
                <CustomFileUpload
                  label={
                    isEdit
                      ? 'Upload New Thumbnail (optional)'
                      : 'Select Video Thumbnail'
                  }
                  subLabel="or drag and drop it here (optional)"
                  setFiles={(files) => handleFileChange('thumbnail', files)}
                  files={formData.thumbnail ? [formData.thumbnail] : []}
                  id="upload_thumbnail"
                  accept="image/*"
                />
                {thumbnailError && (
                  <Typography color="error" variant="caption" sx={{ ml: 1 }}>
                    {thumbnailError}
                  </Typography>
                )}
              </Grid>
            </Grid>

            {/* File Preview Section */}
            {(formData.file ||
              formData.thumbnail ||
              (isEdit && formData.existingThumbnail)) && (
              <Box sx={{ mt: 3 }}>
                <Typography
                  variant="body1"
                  fontWeight={700}
                  component={'h6'}
                  sx={{ color: palette.variables.greyishBlue }}
                  mb={3}
                >
                  Files & Media
                </Typography>

                {/* Video File Entry (only for add mode) */}
                {formData.file && (
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    className="filesEntry"
                    sx={{ mb: 2 }}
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
                          backgroundColor: '#e3f2fd',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Film size={24} color="#1976d2" />
                      </Box>
                      <Box>
                        <Typography variant="body3" fontWeight={600}>
                          {formData.file.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          mt={0}
                          sx={{ color: palette.neutral[800] }}
                        >
                          {(formData.file.size / (1024 * 1024)).toFixed(2)} MB
                        </Typography>
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        width: '164px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                      }}
                    >
                      <CustomIconButton
                        onClick={() => handleFileChange('file', [])}
                        aria-label="delete"
                        color="error"
                      >
                        <Trash color="red" />
                      </CustomIconButton>
                    </Box>
                  </Box>
                )}

                {/* Thumbnail Preview (edit/add) */}
                {renderThumbnailPreview({
                  thumbnailUrl: isEdit ? formData.existingThumbnail : undefined,
                  thumbnailFile: formData.thumbnail,
                  onRemove: () => handleFileChange('thumbnail', []),
                  label: isEdit ? 'Current Thumbnail' : undefined,
                  subLabel: isEdit
                    ? 'Existing thumbnail from DailyMotion'
                    : undefined,
                  removable: !!formData.thumbnail,
                })}
              </Box>
            )}

            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                onClick={handleSubmit}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : isEdit ? (
                  'Update'
                ) : (
                  'Upload'
                )}
              </CustomButton>
            </Box>
          </>
        )}
      </Box>
    </ReusableModal>
  );
};

VideoAddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
  channelList: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string,
      label: PropTypes.string,
    })
  ),
  videoData: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    channel: PropTypes.object,
  }),
  onSuccess: PropTypes.func,
  providerUiConfig: PropTypes.shape({
    show_upload_extra_fields: PropTypes.bool,
    show_my_videos_filter: PropTypes.bool,
    show_sort_filter: PropTypes.bool,
    show_account_info_storage: PropTypes.bool,
  }),
};

export default VideoAddEditModal;
