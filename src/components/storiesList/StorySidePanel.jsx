import { Drawer, Typography, Box, CircularProgress, Divider } from '@mui/material';
import { Eye, MessageSquare, Info, Upload, X, Lock, PenLine, AArrowUp, AArrowDown } from 'lucide-react';
import 'assets/scss/StorySidePanel.scss';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useStoryCard } from '../../hooks/useStoryCard';
import { PATHS } from '../../routes/routePaths';
import { closeInfoModal } from '../../store/actions/listActions';
import { CHECKOUT_STATUS } from '../../utils/constants';
import { handleStoryPreview } from '../../utils/storiesMediaUtils/storiesUtils';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import { CustomIconButton, CustomTooltip, CustomSelect, CustomImage } from '../ui';
import styles from './storyinfopanel.module.scss';

const StorySidePanel = ({
  data,
  loading,
  setInfoModalData,
  setCommentsModalOpen,
  setSelectedStoryId,
  setStoryImagesModalOpen,
  setClickedMediaId,
  setRevisionCompareData,
  openPopupAction,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { infoModalOpen } = useSelector((state) => state.list);
  const activeAddInternalLinksButton = useSelector(
    (state) => state.storiesState.setInternalStoryLinks
  );

  const {
    storyActions,
    actionLoading,
    fetchStoriesActions,
    handleCheckout,
    handleCompareRevisions,
    handleCheckedOutByAnotherUser,
  } = useStoryCard();

  const getInfoValue = (title) =>
    data?.info?.find((item) => item.title === title)?.value || 'N/A';

  // Story data
  const storyData = {
    id: data?.story?.A_ID ?? getInfoValue('Article Name'),
    title: data?.story?.A_TITLE  
    || data?.story?.A_NAME || getInfoValue('Title'),
    subtitle: data?.story?.A_SUBTITLE || 'N/A',
    byline: data?.story?.A_BYLINE || getInfoValue('Byline'),
    body: data?.story?.A_BODY || '',
    wordCount:
      typeof data?.story?.A_NBRWORDS === 'number' && data?.story?.A_NBRWORDS > 0
        ? data.story.A_NBRWORDS
        : getInfoValue('Number of Words'),
    status: data?.story?.status?.STA_NAME || getInfoValue('Status'),
    createdBy: data?.story?.CREATED_BY?.USERNAME || getInfoValue('Created By'),
    editedBy: data?.story?.EDITEDBY?.USERNAME || getInfoValue('Edited By'),
    issueDate: data?.story?.A_ISSUEDATE || getInfoValue('Issue Date'),
    pageNumber: getInfoValue('Page Number'),
  };

  console.log(storyData, "storyData xxxxx", data, "data xxxxx");

  // Info metadata
  const infoMetadata = [
    { label: 'Article Name', value: storyData.id ?? 'N/A' },
    { label: 'Issue Date', value: storyData.issueDate ?? 'N/A' },
    { label: 'Byline', value: storyData.byline || 'N/A' },
    { label: 'Created By', value: storyData.createdBy || 'N/A' },
    { label: 'Edited By', value: storyData.editedBy || 'N/A' },
    { label: 'Number of Words', value: storyData.wordCount || 'N/A' },
    { label: 'Section', value: getInfoValue('Section') },
    { label: 'Page Number', value: storyData.pageNumber || 'N/A' },
    { label: 'Status', value: storyData.status || 'N/A' },
    { label: 'Widget Name', value: getInfoValue('Widget Name') },
    { label: 'Page Title', value: getInfoValue('Page Title') },
    { label: 'Country Name', value: getInfoValue('Country Name') },
    { label: 'Subsection Name', value: getInfoValue('Subsection Name') },
  ];



  const [selectedAction, setSelectedAction] = useState('');
  const [checkoutPopupOpen, setCheckoutPopupOpen] = useState(false);
  const [fontSize, setFontSize] = useState(16); // Default font size (matches SCSS)
  const [showInfoSection, setShowInfoSection] = useState(false);

  // Fetch story actions when component mounts
  useEffect(() => {
    if (data?.story?.A_ID) {
      fetchStoriesActions(data.story.A_ID);
    }
  }, [data?.story?.A_ID]);
  
  // Debug font size changes
  useEffect(() => {
    const timer = setTimeout(() => {}, 0);
    return () => clearTimeout(timer);
  }, [fontSize]);

  const handleClose = () => {
    dispatch(closeInfoModal());
    setInfoModalData(null);
  };

  const handleActionChange = (selectedOption) => {
    const action = storyActions?.find(a => a.label === selectedOption.label);
    if (action) {
      if (action.id === 13) {
        handleStoryPreview(data?.story?.A_ID);
      } else if (action.id === 12) {
        handleCompareRevisionsClick(data?.story?.A_ID);
      } else if (action.link_type === 'POPUP') {
        openPopupAction(action.to, data?.story?.A_ID);
      } else if (
        action.link_type === 'SAME_TAB' &&
        action.to.includes('story')
      ) {
        navigate(`${PATHS.STORY}/${data?.story?.A_ID}`);
      } else {
        window.open(action.to, '_blank');
      }
    }
    setSelectedAction(''); // Reset selection after action
  };

  const handleCheckoutByEdit = async () => {
    const success = await handleCheckout(data?.story?.A_ID);
    if (success) {
      window.open(`${PATHS.STORY}/${data?.story?.A_ID}`, '_blank');
    }
  };

  const handleCheckedOutByAnotherUserClick = () => {
    if(data?.story?.checkout_status === CHECKOUT_STATUS.CHECKED_OUT_BY_CURRENT_USER) {
      const canOverride = handleCheckedOutByAnotherUser(data?.story);
      if (canOverride) {
        window.open(`${PATHS.STORY}/${data?.story?.A_ID}`, '_blank');
      }
    } else {
      const canOverride = handleCheckedOutByAnotherUser(data?.story);
      if (canOverride) {
        setCheckoutPopupOpen(true);
      }
    }
  };

  const handleUploadClick = () => {
    const uploadAction = storyActions?.find(action => 
      action.label.toLowerCase().includes('upload') || 
      action.label.toLowerCase().includes('media') ||
      action.to?.includes('upload')
    );
    
    if (uploadAction) {
      if (uploadAction.link_type === 'POPUP') {
        openPopupAction(uploadAction.to, data?.story?.A_ID);
      } else if (uploadAction.link_type === 'SAME_TAB') {
        navigate(`${PATHS.STORY}/${data?.story?.A_ID}`);
      } else {
        window.open(uploadAction.to, '_blank');
      }
    } else {
      openPopupAction('upload_popup', data?.story?.A_ID);
    }
  };

  const handleCheckoutSubmit = async () => {
    setCheckoutPopupOpen(false);
    const success = await handleCheckout(data?.story?.A_ID);
    if (success) {
      window.open(`${PATHS.STORY}/${data?.story?.A_ID}`, '_blank');
    }
  };

  const handleCompareRevisionsClick = async (storyId) => {
    const result = await handleCompareRevisions(storyId);
    if (result?.success) {
      setRevisionCompareData(result.data);
      openPopupAction('revision_compare', storyId);
    }
  };

  const handleCommentsClick = () => {
    setSelectedStoryId(data?.story?.A_ID);
    setCommentsModalOpen(true);
  };

  const handleInfoClick = () => {
    // Toggle info section visibility
    setShowInfoSection(prevState => !prevState);
  };
  



  const handleIncreaseFontSize = () => {
    setFontSize(prevSize => {
      const newSize = Math.min(prevSize + 2, 20);
      console.log('Increasing font size to:', newSize);
      return newSize;
    });
  };

  const handleDecreaseFontSize = () => {
    setFontSize(prevSize => {
      const newSize = Math.max(prevSize - 2, 12);
      console.log('Decreasing font size to:', newSize);
      return newSize;
    });
  };

  return (
    <Drawer
      anchor="right"
      open={infoModalOpen}
      onClose={handleClose}
      BackdropProps={{
        sx: {
          backgroundColor: 'rgba(9, 30, 66, 0.2)',
        },
      }}
      sx={{
        '& .MuiDrawer-paper': {
          width: '400px',
          boxSizing: 'border-box',
          backgroundColor: '#ffffff',
          ...(activeAddInternalLinksButton ? { marginTop: '40px' } : {}),
        },
      }}
    >
      <Box
        className={styles.panelRoot}
        sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {/* Header Section */}
        <Box className={`${styles.header} story-panel-header`}>
          {loading ? (
            <Box className="story-panel-header-loader">
              {/* <CircularProgress size={20} /> */}
            </Box>
          ) : (
            <>
              <Box className={styles.headerRow}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 'bold', fontSize: '18px' }}
                >
                  {storyData.id}
                </Typography>

                <CustomIconButton
                  onClick={handleClose}
                  size="large"
                  color="secondary"
                >
                  <X size={18} />
                </CustomIconButton>
              </Box>

              {/* Action Dropdown */}
              {!activeAddInternalLinksButton && (
                <Box className={styles.actionDropdown}>
                  <CustomSelect
                    size="medium"
                    fullWidth
                    name="action"
                    value={selectedAction}
                    onChange={(e) => handleActionChange(e.target.value)}
                    placeholder="Choose Action"
                    options={storyActions?.map(action => ({
                      label: action.label,
                      value: action.label
                    })) || []}
                    sx={{ mb: 1 }}
                    disabled={actionLoading}
                  />
                </Box>
              )}

              {/* Action Icons */}
              <Box className={styles.actions}>
                {!activeAddInternalLinksButton && (
                  <>
                    <CustomTooltip title="Preview">
                      <CustomIconButton
                        size="large"
                        color="default"
                        sx={{ borderRadius: '4px', border: '1px solid #DCDEE6' }}
                        onClick={() => handleStoryPreview(data?.story?.A_ID)}
                      >
                        <Eye size={16} />
                      </CustomIconButton>
                    </CustomTooltip>

                    {/* Edit Button */}
                    {data?.story?.checkout_status === CHECKOUT_STATUS.NOT_CHECKED_OUT ? (
                      <CustomTooltip title="Edit">
                        <CustomIconButton
                          size="large"
                          color="default"
                          sx={{ borderRadius: '4px', border: '1px solid #DCDEE6' }}
                          onClick={handleCheckoutByEdit}
                        >
                          <PenLine size={16} />
                        </CustomIconButton>
                      </CustomTooltip>
                    ) : (
                      <CustomTooltip
                        title={
                          data?.story?.checked_out_by
                            ? `Checked Out By ${data?.story?.checked_out_by?.name}`
                            : 'Checked Out'
                        }
                      >
                        <CustomIconButton
                          size="large"
                          color="error"
                          sx={{ borderRadius: '4px', border: '1px solid #DCDEE6' }}
                          onClick={handleCheckedOutByAnotherUserClick}
                        >
                          <Lock size={16} />
                        </CustomIconButton>
                      </CustomTooltip>
                    )}

                    {/* Comments Button */}
                    <CustomTooltip title="Comments">
                      <CustomIconButton
                        size="large"
                        color="default"
                        sx={{ borderRadius: '4px', border: '1px solid #DCDEE6' }}
                        onClick={handleCommentsClick}
                      >
                        <MessageSquare size={16} />
                      </CustomIconButton>
                    </CustomTooltip>

                    {/* Upload Button */}
                
                  </>
                )}

                <CustomTooltip title={showInfoSection ? "Hide Info Section" : "Show Info Section"}>
                  <CustomIconButton
                    size="large"
                    color={showInfoSection ? "primary" : "default"}
                    sx={{ borderRadius: '4px', border: '1px solid #DCDEE6' }}
                    onClick={handleInfoClick}
                  >
                    <Info size={16} />
                  </CustomIconButton>
                </CustomTooltip>


                {!activeAddInternalLinksButton && (
                  <Box
                      className={styles.uploadButton}
                      color="primary"
                      sx={{ borderRadius: '4px', border: '1px solid #DCDEE6', cursor: 'pointer' }}
                      onClick={handleUploadClick}
                    >
                      <span className={styles.uploadButtonText}>
                        Upload
                        <Upload size={16} />
                      </span>
                    </Box>
                  )}
                {/* Font Size Controls */}
                <Box className={styles.fontSizeControls}>
                  <CustomIconButton
                    size="large"
                    color="default"
                    sx={{
                      borderRadius: '4px',
                      border: '1px solid #DCDEE6',
                      opacity: fontSize <= 12 ? 0.5 : 1,
                      p: 1
                    }}
                    onClick={handleDecreaseFontSize}
                    disabled={fontSize <= 12}
                  >
                    <AArrowDown size={18} />
                  </CustomIconButton>

                  {/* Increase Font Size Button */}
                  <CustomIconButton
                    size="large"
                    color="default"
                    sx={{
                      borderRadius: '4px',
                      border: '1px solid #DCDEE6',
                      opacity: fontSize >= 20 ? 0.5 : 1,
                      p: 1
                    }}
                    onClick={handleIncreaseFontSize}
                    disabled={fontSize >= 20}
                  >
                    <AArrowUp size={18} />
                  </CustomIconButton>
                </Box>
              </Box>
            </>
          )}
        </Box>

        {/* Content Area */}
        <Box className={styles.content}>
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
            <>
              {/* Info Section - Conditionally rendered */}
              {showInfoSection && (
                <Box mb={3} className={styles.infoSection}>
                  <Typography className={styles.sectionTitle}>
                    Info
                  </Typography>
                  {infoMetadata.map((item, index) => (
                    <Box key={index} className={styles.infoRow}>
                      <div className={styles.infoLabel} style={{ fontSize: `${fontSize}px` }}>
                        {item.label}:
                      </div>
                      <div className={styles.infoValue} style={{ 
                        fontSize: `${fontSize}px`,
                        transition: 'font-size 0.2s ease-in-out'
                      }}>
                        {item.value}
                      </div>
                    </Box>
                  ))}
                </Box>
              )}


              {/* Story Content Section */}
              <Box mb={3} pt={3}>
                <Typography variant="h6" className={styles.sectionTitle}>
                  {storyData?.title}
                </Typography>
                <div 
                  className={styles.storyBody}
                  style={{ 
                    fontSize: `${fontSize}px`,
                    lineHeight: 1.5,
                    transition: 'font-size 0.2s ease-in-out',
                    fontFamily: 'inherit',
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {storyData?.body || 'No content available'}
                </div>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Attached Media Section */}
              <Box className={styles.mediaContainer}>  
                 {data?.story?.IMAGES?.length > 0 && data?.story?.IMAGES?.map((item) => (
                  <Box className={styles.mediaItem} key={item.im_files_id}>
                    <CustomImage src={item.main_image_url} alt={item.name} className={styles.mediaMeta} />
                    <div className={styles.fileDetails}>
                      <Typography variant="body2" className={styles.mediaFilenameText}>{item.im_files_title || item.im_files_id}</Typography>
                      <Typography variant="body2" className={styles.mediaSub}>{item.dimentions || '200 x 200 px'}</Typography>
                    </div>
                  </Box>
                 ))}
            
              </Box>
            </>
          )}
        </Box>
      </Box>

      {/* Checkout Confirmation Modal */}
      {checkoutPopupOpen && (
        <ConfirmationModal
          open={checkoutPopupOpen}
          handleClose={() => setCheckoutPopupOpen(false)}
          title="Checkout"
          message={
            data?.story?.checkout_status ===
            CHECKOUT_STATUS.CHECKED_OUT_BY_ANOTHER_USER
              ? 'The story is checked out. Override anyway?'
              : 'Are you sure you want to checkout this story?'
          }
          confirmFunc={handleCheckoutSubmit}
          confirmText="Checkout"
        />
      )}
    </Drawer>
  );
};

StorySidePanel.propTypes = {
  data: PropTypes.object.isRequired,
  loading: PropTypes.bool,
  setInfoModalData: PropTypes.func,
  setCommentsModalOpen: PropTypes.func,
  setSelectedStoryId: PropTypes.func,
  setStoryImagesModalOpen: PropTypes.func,
  setClickedMediaId: PropTypes.func,
  setRevisionCompareData: PropTypes.func,
  openPopupAction: PropTypes.func,
};

export default StorySidePanel;
