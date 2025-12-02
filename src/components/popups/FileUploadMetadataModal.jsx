import { Box, Typography, CircularProgress } from '@mui/material';
import { Trash } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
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
  closePopup,
  openedPopup,
  selectedStoryId,
}) => {
  const dispatch = useDispatch();
  const [selectedFile, setSelectedFile] = useState(null);
  const { story_id } = useParams();
  const effectiveStoryId = story_id || selectedStoryId;

  const [files, setFiles] = useState([]);
  const [uploadedMedia, setUploadedMedia] = useState([]);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [loading, setLoading] = useState(false);

  const handleEditMetadata = (file) => {
    setSelectedFile(file);
    setEditModalOpen(true);
  };

  const handleSaveMetadata = async (metadata) => {
    const payload = {
      media_id: metadata.im_files_id,
      title: metadata.im_files_title || undefined,
      captured_on: new Date().toISOString(),
      keywords: '',
      language: undefined,
      caption: metadata.im_files_caption || undefined,
      description: metadata.im_files_description || undefined,
      status: metadata.status || undefined,
      type: 'normal',
      categories: [],
      cms_category: undefined,
    };
    try {
      const response = await postApiCall(endPoints.media.updateMedia, payload);
      if (response.success) {
        toast.success('Media updated successfully!');
        fetchUploadedMedia();
      } else {
        toast.error('Failed to update media: ' + response.message);
      }
    } catch (error) {
      console.error('Error updating media:', error);
      toast.error('An error occurred while updating media.');
    }
  };

  const uploadFiles = async (files) => {
    const previousUploadedMedia = uploadedMedia;
    const randomId = Math.random().toString(36).substring(2, 15);
    const formData = new FormData();
    files.forEach((file) => {
      setUploadedMedia((prev) => [
        ...prev,
        {
          file,
          id: randomId,
          name: file.name,
          main_image_url: Images.defaultImage,
          progress: 0,
          uploading: true,
        },
      ]);
    });

    const simulateProgress = () => {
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
    };

    simulateProgress();
    files.forEach((file) => {
      formData.append('files[]', file);
    });
    formData.append('story_id', effectiveStoryId);

    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    try {
      const response = await postApiCall(
        endPoints.media.uploadMedia,
        formData,
        config
      );
      if (response?.success) {
        fetchUploadedMedia();
        toast.success('Files uploaded successfully');
      }
    } catch (error) {
      setUploadedMedia(previousUploadedMedia);
      console.error('Error uploading files:', error);
      toast.error('Error uploading files');
    }
  };

  const fetchUploadedMedia = async () => {
    setLoading(true);
    try {
      const response = await getApiCall(endPoints.media.storyPendingMedia, {
        story_id: effectiveStoryId,
      });
      if (response) {
        setUploadedMedia(response?.data);
      } else {
        console.error('Failed to fetch uploaded media:', response.message);
        toast.error('Failed to fetch uploaded media:', response.message);
      }
    } catch (error) {
      console.error('Error fetching uploaded media:', error);
      toast.error('Error fetching uploaded media:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (selectedFiles) => {
    setFiles(selectedFiles);
    uploadFiles(selectedFiles);
  };

  const handleDeleteMedia = async (file) => {
    const storyId = effectiveStoryId;
    const mediaId = file?.im_files_id;

    try {
      const response = await deleteApiCall(endPoints.media.deletePendingMedia, {
        story_id: storyId,
        media_id: mediaId,
      });
      if (response.success) {
        toast.success('Media deleted successfully!');
        setUploadedMedia(uploadedMedia.filter((f) => f.id !== file.id));
      } else {
        toast.error('Failed to delete media: ' + response.message);
      }
    } catch (error) {
      console.error('Error deleting media:', error);
      toast.error('An error occurred while deleting media.');
    }
  };

  const handleSaveMedia = async () => {
    try {
      const response = await putApiCall(endPoints.media.saveMedia, {
        story_id: effectiveStoryId,
      });
      const res = await getApiCall(endPoints.stories.storyRelatedMedia, {
        story_id: effectiveStoryId,
      });

      const formattedData = formatMediaData(res.data);
      dispatch(setRelatedMedia(formattedData));
      dispatch(setMediaBuilder(formattedData));
      dispatch(fetchRelatedMedia(effectiveStoryId));
      if (response) {
        toast.success('Media saved successfully!');
        closePopup('upload_media');
      }
    } catch (error) {
      console.error('Error saving media:', error);
      toast.error('Error saving media');
    }
  };

  useEffect(() => {
    if (effectiveStoryId) {
      fetchUploadedMedia();
    }
  }, [effectiveStoryId]);

  return (
    <>
      {/* Main File Upload Modal */}
      <ReusableModal
        open={openedPopup('upload_media')}
        handleClose={() => closePopup('upload_media')}
        title="Add New"
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <CustomFileUpload
            label="Select an image or a video to upload"
            subLabel="or drag and drop it here"
            setFiles={handleFileChange}
            files={files}
            id="upload_media"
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
            <Box>
              <Typography
                variant="body1"
                fontWeight={700}
                component={'h6'}
                sx={{ color: palette.variables.greyishBlue }}
                mb={3}
              >
                Files: {uploadedMedia?.length}
              </Typography>
              {uploadedMedia?.map((file, index) => (
                <Box
                  key={index}
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  className="filesEntry"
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
                        {file?.im_files_title}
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
                    {file?.uploading ? (
                      <Box sx={{ width: '200px' }}>
                        <UiComponents.CustomLinearProgress
                          value={uploadProgress[file.id] || 0}
                        />
                      </Box>
                    ) : (
                      <>
                        <UiComponents.CustomButton
                          variant="text"
                          color="primary"
                          sx={{ textDecoration: 'underline', mr: 2 }}
                          onClick={() => handleEditMetadata(file)}
                        >
                          Edit Metadata
                        </UiComponents.CustomButton>

                        <UiComponents.CustomIconButton
                          onClick={() => handleDeleteMedia(file)}
                          aria-label="delete"
                          color="error"
                        >
                          <Trash />
                        </UiComponents.CustomIconButton>
                      </>
                    )}
                  </Box>
                </Box>
              ))}
            </Box>
          )}

          <Box display="flex">
            <Box className="formActions" sx={{ width: '100%' }}>
              <Box className="leftButtonsGroup">
                <UiComponents.CustomButton
                  size="large"
                  variant="outlined"
                  color="primary"
                  onClick={() => closePopup('upload_media')}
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
                >
                  Finish & Save
                </UiComponents.CustomButton>
              </Box>
            </Box>
          </Box>
        </Box>
      </ReusableModal>

      {/* Edit Metadata Modal */}
      {isEditModalOpen && (
        <EditMetadataModal
          open={isEditModalOpen}
          onClose={() => setEditModalOpen(false)}
          metadata={selectedFile}
          onSave={handleSaveMetadata}
        />
      )}
    </>
  );
};

FileUploadMetadataModal.propTypes = {
  closePopup: PropTypes.func.isRequired,
  openedPopup: PropTypes.func.isRequired,
  selectedStoryId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default FileUploadMetadataModal;
