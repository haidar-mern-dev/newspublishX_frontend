import { Grid, Card, Typography, Box } from '@mui/material';
import { Eye, PenLine, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { deleteVideoStream, getVideoStreamEditData } from '../../../api/videoStream';
import defaultImage from '../../../assets/images/default.svg';
import ConfirmationModal from '../../../components/popups/Common/ConfirmationModal';
import { CustomButton, CustomImage } from '../../../components/ui';
import { useError } from '../../../contexts/ErrorContext';
import InfoModal from './InfoModal';
import styles from './VideoStreamCard.module.scss';

const VideoStreamCard = ({
  setEditModal,
  setIsModalOpen,
  isStory = false,
  item,
  searchParams,
  setSearchParams,
  fetchVideoStreamData,
}) => {
  const [openInfo, setOpenInfo] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [videoData, setVideoData] = useState(null);
  const { handleApiError } = useError();

  const handleEdit = () => {
    setEditModal(true);
    setIsModalOpen(true);
    setSearchParams({ key: item.key });
  };

  const handleDelete = () => {
    setSearchParams({ key: item.key });
    setOpenDelete(true);
  };

  const handleConfirmDelete = async () => {
    const response = await deleteVideoStream(
      { key: searchParams.get('key') },
      handleApiError
    );
    if (response.success) {
      fetchVideoStreamData();
    }
    handleCloseDeleteModal();
    setSearchParams({});
  };

  const handleCloseDeleteModal = () => {
    setOpenDelete(false);
    setSearchParams({});
  };

  const handleInfoOpen = (item) => {
    setSearchParams({ key: item.key });
    setOpenInfo(true);
    fetchVideoStreamEditData(item.key);
  };


  const fetchVideoStreamEditData = async (key) => {
    const response = await getVideoStreamEditData({ key }, handleApiError);
    if (response.success) {
      setVideoData(response.data);
    }else{
      setVideoData(null);
      setSearchParams({});
    }
  };

  return (
    <>
      <Card className={styles.videoStreamCard}>
        <Grid container spacing={2} className={styles.cardContent}>
          <Grid item>
            <Box className={styles.thumbnailContainer}>
              <CustomImage
                src={item?.thumbnail || defaultImage}
                alt="..."
                className={styles.thumbnail}
                width="100%"
                height="100%"
              />
            </Box>
          </Grid>
          <Grid item xs>
            <Box className={styles.infoSection}>
              <Typography className={styles.titleValue}>
                {item?.title || 'No title available'}
              </Typography>
            </Box>
            <Box className={styles.infoSection}>
              <Typography className={styles.titleLabel}>Key</Typography>
              <Typography className={styles.keyValue}>
                {item?.key || 'No key available'}
              </Typography>
            </Box>
            <Box className={styles.infoSection}>
              <Typography className={styles.titleLabel}>Keywords</Typography>
              <Typography className={styles.keywordsValue}>
                {item?.keywords || '-'}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Box className={styles.actionsContainer}>
          <Box className={styles.buttonGroup}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box className={styles.actionButtons}>
                  <CustomButton
                    className={styles.actionButton}
                    variant="outlined"
                    onClick={handleEdit}
                  >
                    <PenLine size={16} />
                  </CustomButton>
                  <CustomButton
                    className={styles.actionButton}
                    color="secondary"
                    variant="outlined"
                    onClick={() => handleInfoOpen(item)}
                  >
                    <Eye size={20} />
                  </CustomButton>
                </Box>
              </Grid>
              <Grid
                item
                xs={6}
                sx={{ display: 'flex', justifyContent: 'flex-end' }}
              >
                <CustomButton
                  className={styles.deleteButton}
                  variant="outlined"
                  onClick={() => handleDelete()}
                >
                  <Trash2 size={16} color="red" />
                </CustomButton>
              </Grid>
            </Grid>
          </Box>
          <Box className={styles.footerContainer}>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {isStory && (
                <Grid item xs={4.7}>
                  <CustomButton
                    className={styles.linkButton}
                    variant="outlined"
                    color="primary"
                  >
                    Link Video
                  </CustomButton>
                </Grid>
              )}
              <Grid
                item
                xs={isStory ? 7.3 : 12}
                sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}
              >
                <Typography className={styles.footerText}>
                  {item?.id || 'N/A'} | {item?.status || 'Unknown'} |{' '}
                  {item?.upload_date
                    ? new Date(item.upload_date).toLocaleDateString()
                    : 'N/A'}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Card>
      <InfoModal isModalOpen={openInfo} setIsModalOpen={setOpenInfo} videoData={videoData} setSearchParams={setSearchParams} setVideoData={setVideoData} />

      <ConfirmationModal
        open={openDelete}
        handleClose={handleCloseDeleteModal}
        setIsModalOpen={setOpenDelete}
        confirmFunc={handleConfirmDelete}
        title="Delete Video Stream"
        message={`Are you sure you want to delete video stream: ${searchParams.get(
          'key'
        )}?`}
        confirmText="Delete"
      />
    </>
  );
};

VideoStreamCard.propTypes = {
  setEditModal: PropTypes.func.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isStory: PropTypes.bool,
  item: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    key: PropTypes.string,
    thumbnail: PropTypes.string,
    keywords: PropTypes.string,
    status: PropTypes.string,
    upload_date: PropTypes.string,
  }),
  setSearchParams: PropTypes.func.isRequired,
  searchParams: PropTypes.object.isRequired,
  fetchVideoStreamData: PropTypes.func.isRequired,
};

export default VideoStreamCard;
