import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import 'assets/scss/MediaCard.scss';
import {
  Image,
  Info,
  Lock,
  Minus,
  Plus,
  CalendarPlus,
  Camera,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  deliverMedia, 
  getMediaStatuses, 
  reserveMedia, 
  updateMediaStatus, 
  deleteMedia, 
  downloadMedia, 
  getMediaInfo, 
  getMediaOptions, 
  linkMediaToStory 
} from '../../api/media';
import { setMediaStatusOptions } from '../../store/actions/storiesMediaActions';
import palette from '../../theme/palette';
import { hexToRgba } from '../../utils';
import { STORIES_ACTION } from '../../utils/constants';
import { dateAndTimeFormat } from '../../utils/dateFormat';
import Images from '../../utils/images';
import MoreOptionMenu from '../form/MoreOptionMenu';
import StatusChangeModal from '../storiesList/StatusChangeModal';
import { CustomBadge, CustomButton, CustomCheckbox, CustomIconButton, CustomImage } from '../ui';
import styles from './MediaCard.module.scss';
import MediaDetailsPopup from './MediaDetailsPopup';

const MediaCard = ({ data, toggleItem, checked, hideFeatures = false, listMode, onActionComplete }) => {
  const dispatch = useDispatch();
  const activeAddInternalLinksButton = useSelector(
    (state) => state.storiesState.setInternalStoryLinks
  );
  const [openDetails, setOpenDetails] = useState(false);
  const [mediaInfo, setMediaInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusChangeOpen, setStatusChangeOpen] = useState(false);
  const [mediaOptions, setMediaOptions] = useState([]);
  const statusOptions = useSelector(
    (state) => state.dropdown.dropdownData.mediaStatuses
  );

  const params = useParams();

  const fetchStatusOptions = async () => {
    try {
      const response = await getMediaStatuses();
      if (response.success) {
        dispatch(setMediaStatusOptions(response.data));
      }
    } catch (error) {
      console.error('Error fetching status options:', error);
    }
  };

  useEffect(() => {
    if (statusOptions.length === 0) {
      fetchStatusOptions();
    }
  }, [statusOptions]);

  useEffect(() => {
    setSelectedStatus(data?.status?.IMG_STA_NAME || 'Pending');
    setStatusColor(data?.status?.IMG_STA_COLOR || `#060DE8`);
  }, [data?.status?.IMG_STA_NAME, data?.status?.IMG_STA_COLOR]);

  const [selectedStatus, setSelectedStatus] = useState(
    data?.status?.IMG_STA_NAME || 'Pending'
  );
  const [statusColor, setStatusColor] = useState(
    data?.status?.IMG_STA_COLOR || `#060DE8`
  );

  const handleCardClick = async () => {
    setLoading(true);
    try {
      setOpenDetails(true);
      const response = await getMediaInfo({
        media_id: data?.im_files_id,
      });
      setMediaInfo({ ...response.data, main_image_url: data?.main_image_url });
      if (mediaOptions.length === 0) {
        fetchMediaOptions(data?.im_files_id);
      }
    } catch (error) {
      console.error('Error fetching media details:', error);
      setOpenDetails(false);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    const selectedOption = statusOptions?.find(
      (option) => option.IMG_STA_NAME === newStatus.label
    );
    if (selectedOption) {
      const statusId = selectedOption.IMG_STA_ID;
      setLoading(true);
      try {
        await updateMediaStatus({
          media_id: data?.im_files_id,
          media_status: statusId,
        });
        setSelectedStatus(newStatus.label);
        setStatusColor(selectedOption.IMG_STA_COLOR);
        if (onActionComplete) {
          onActionComplete();
        }
      } catch (error) {
        console.error('Error updating status:', error);
      } finally {
        setLoading(false);
        setStatusChangeOpen(false);
      }
    }
  };

  const fetchMediaOptions = async (id) => {
    try {
      setLoading(true);
      const response = await getMediaOptions({
        context: STORIES_ACTION.COMPOSE,
        media_id: id,
      });
      setMediaOptions(response.data);
    } catch (error) {
      console.error('Error fetching media options:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMedia({
        media_id: data?.im_files_id,
      });
      toast.success('Media deleted successfully');
      if (onActionComplete) {
        onActionComplete();
      }
    } catch (error) {
      console.error('Error deleting media:', error);
      toast.error(error?.message || 'Error deleting media');
    }
  };

  const handleOptionSelect = (option) => {
    if (option.to === 'download') {
      handleDownload();
    }
    if (option.to === 'delete') {
      handleDelete();
    }
    if (option.to === 'print') {
      handlePrint();
    }
  };

  const handleDownload = async () => {
    try {
      await downloadMedia({
        media_id: data?.im_files_id,
      });
    } catch (error) {
      console.error('Error downloading media:', error);
    }
  };

  const handlePrint = async () => {
    try {
      const printWindow = window.open('', '_blank');
      printWindow.document.write(
        `<div style="width: 100%; height: 98%;"><img src="${data?.main_image_url}" alt="Media" /></div >`
      );
      printWindow.document.close();
      printWindow.print();
    } catch (error) {
      console.error('Error printing media:', error);
    }
  };

  const LinkToStory = async () => {
    const response = await linkMediaToStory({
      media_ids: [data?.im_files_id],
      story_id: params.story_id,
    });
    if (response.success) {
      toast.success('Media linked to story successfully');
    }
  };

  const handleReserveclick = async () => {
    const response = await reserveMedia({
      media_id: data?.im_files_id,
    });
    if (response.success) {
      toast.success('Media reserved successfully');
      if (onActionComplete) {
        onActionComplete();
      }
    }
  };

  const handleDeliverClick = async () => {
    const response = await deliverMedia({
      media_id: data?.im_files_id,

      // Optional fields
      title: data?.im_files_title || data?.im_files_name || '',
      caption: data?.im_files_caption || '',
      description: data?.im_files_description || '',
      captured_on: data?.im_files_captured_on || data?.im_files_upload_date,
      ...(data?.im_files_keywords && { keywords: data?.im_files_keywords }),
      ...(data?.status?.IMG_STA_ID && { status: data?.status?.IMG_STA_ID }),
      ...(data?.im_files_language && { language: data?.im_files_language }),
      ...(data?.im_files_type && { type: data?.im_files_type }),
      ...(data?.im_files_categories && { categories: data?.im_files_categories }),
      ...(data?.im_files_cms_category && { cms_category: data?.im_files_cms_category }),
    });
    if (response.success) {
      toast.success('Media delivered successfully');
      if (onActionComplete) {
        onActionComplete();
      }
    }
  }

  return (
    <>
      <Card
        sx={
          data[0]
            ? { backgroundColor: palette.primary[50], height: '100%' }
            : { height: '100%' }
        }
      >
        <CardContent
          className={styles.cardContent}
          sx={{ display: 'flex', flexDirection: 'column' }}
        >
          {!hideFeatures && (
            <>
              {!activeAddInternalLinksButton && (
                <Box className={styles.cardHead}>
                  <Box
                    sx={{ display: 'flex', alignItems: 'center' }}
                    className="ar-md-ticks"
                  >
                    <CustomCheckbox
                      size="small"
                      disableRipple
                      sx={{ mr: 2, padding: '0' }}
                      checked={checked}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleItem(e, data?.im_files_id);
                      }}
                    />
                    <Typography
                      variant="small"
                      component="p"
                      sx={{ color: palette.neutral[600] }}
                    >
                      {data?.im_files_id}
                    </Typography>
                  </Box>

                  <MoreOptionMenu
                    options={mediaOptions}
                    setOptions={setMediaOptions}
                    loading={loading}
                    fetchOptions={() => fetchMediaOptions(data?.im_files_id)}
                    onOptionSelect={handleOptionSelect}
                    className="custom-menu"
                  />
                </Box>
              )}
            </>
          )}
          <Box sx={{ flexGrow: 1, display: listMode === 'grid' ? '' : 'flex' }}>
            <CustomImage
              className={`pointer ${styles.cardImage}`}
              src={data?.main_image_url}
              alt="media"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = Images.defaultImage;
              }}
              style={{
                width: listMode === 'grid' ? '100%' : '172px',
                marginRight: listMode === 'grid' ? '' : '16px',
              }}
              onClick={handleCardClick}
            />
            <Box sx={{ marginBottom: '8px', marginTop: '4px' }}>
              <Typography
                mb={1}
                variant="body1"
                component="h4"
                fontWeight={700}
                sx={{ color: palette.neutral[900] }}
              >
                {data.im_files_title}
              </Typography>
              {/* Created Date */}
              <Typography
                mb={1}
                variant="body2"
                component="p"
                sx={{ 
                  color: palette.neutral[700],
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <CalendarPlus size={14} />
                Created at: {data?.im_files_upload_date
                  ? dateAndTimeFormat(data.im_files_upload_date)
                  : 'N/A'}
              </Typography>

              {/* Captured Date if different from upload date */}
              {data?.im_files_captured_on && data?.im_files_captured_on !== data?.im_files_upload_date && (
                <Typography
                  mb={1}
                  variant="body2"
                  component="p"
                  sx={{ 
                    color: palette.neutral[700],
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <Camera size={14} />
                  Captured at: {dateAndTimeFormat(data.im_files_captured_on)}
                </Typography>
              )}
            </Box>
          </Box>
          <Box sx={{ mt: listMode === 'grid' ? '0' : 3 }}>
            <Typography
              mb={2}
              variant="small"
              component="p"
              color={palette.neutral[600]}
              sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}
              onClick={!hideFeatures && handleCardClick}
            >
              <Image size={16} /> {data?.size_text}
            </Typography>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '4px',
              }}
            >
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                {/* Display checked out user name above status when media is checked out by someone */}
                {data?.reserved_by?.name && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#FF0000',
                      fontWeight: 400,
                      fontSize: '11px',
                      textAlign: 'left',
                      width: '100%',
                      mb: 0.5,
                    }}
                  >
                    Checked out by {data.reserved_by.name}
                  </Typography>
                )}
                
                <CustomBadge
                  label={`${selectedStatus}`}
                  size="small"
                  color={statusColor}
                  onClick={() => !hideFeatures && setStatusChangeOpen(true)}
                  variant="outlined"
                  sx={{
                    borderColor: statusColor,
                    color: statusColor,
                    backgroundColor: hexToRgba(statusColor, 0.1),
                  }}
                />
              </Stack>
            </Box>
          </Box>
          {!hideFeatures && (
            <Box
              sx={{
                display: 'flex',
                gap: '12px',
                marginTop: '12px',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Box>
                {data?.user_action === 'deliver' && (
                  <CustomButton
                    variant="outlined"
                    size="small"
                    onClick={handleDeliverClick}
                    sx={{ minWidth: 'auto' }}
                  >
                    Deliver
                  </CustomButton>
                )}
                {data?.user_action === 'reserve' && (
                  <CustomIconButton
                    size="small"
                    disableRipple
                    aria-label="Reserve"
                    onClick={handleReserveclick}
                    title="Reserve"
                  >
                    <Lock size={16} color={palette.primary.main} />
                  </CustomIconButton>
                )}
              </Box>

              <CustomIconButton
                size="small"
                disableRipple
                aria-label="info"
                onClick={handleCardClick}
              >
                <Info size={16} color={palette.neutral[500]} />
              </CustomIconButton>
              {activeAddInternalLinksButton && (
                <CustomButton
                  variant="text"
                  startIcon={
                    data?.is_linked_to_story ? (
                      <Minus size={14} />
                    ) : (
                      <Plus size={14} />
                    )
                  }
                  onClick={LinkToStory}
                >
                  {data?.is_linked_to_story ? 'Unlink ' : 'Link'}
                </CustomButton>
              )}
            </Box>
          )}
        </CardContent>
      </Card>

      {openDetails && (
        <MediaDetailsPopup
          mediaItem={mediaInfo}
          mediaItemLoading={loading}
          show={openDetails}
          onClose={() => {
            setOpenDetails(false);
            setMediaInfo(null);
            setMediaOptions([]);
          }}
          fileSize={data?.size_text}
          mediaId={data?.im_files_id}
          mediaOptions={mediaOptions}
          onOptionSelect={handleOptionSelect}
        />
      )}
      {statusChangeOpen && (
        <StatusChangeModal
          open={statusChangeOpen}
          onClose={() => setStatusChangeOpen(false)}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          statusOptions={statusOptions}
          onSubmit={handleStatusChange}
          loading={loading}
        />
      )}
    </>
  );
};

MediaCard.propTypes = {
  data: PropTypes.object.isRequired,
  shareActions: PropTypes.bool,
  mode: PropTypes.string,
  toggleItem: PropTypes.func,
  checked: PropTypes.bool,
  hideFeatures: PropTypes.bool,
  listMode: PropTypes.string,
  onActionComplete: PropTypes.func,
};

export default MediaCard;
