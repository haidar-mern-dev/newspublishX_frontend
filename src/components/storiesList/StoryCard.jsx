import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CircularProgress,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from '@mui/material';
import 'assets/scss/StoryCard.scss';
import {
  CalendarPlus,
  EllipsisVertical,
  FilePen,
  Info,
  Lock,
  MessageSquare,
  Minus,
  PenLine,
  Plus,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import SocialSharing from 'components/common/SocialSharingWidget';
import { useError } from '../../contexts/ErrorContext';
import { useStoryCard } from '../../hooks/useStoryCard';
import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';
import { hexToRgba } from '../../utils';
import { CHECKOUT_STATUS } from '../../utils/constants';
import { dateFormat } from '../../utils/dateFormat';
import { handleStoryPreview } from '../../utils/storiesMediaUtils/storiesUtils';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import * as UiComponents from '../ui';
import SectionChangeModal from './SectionChangeModal';
import StatusChangeModal from './StatusChangeModal';
import styles from './storyCard.module.scss';

const StoryCard = ({
  data,
  layout,
  shareActions,
  toggleItem,
  checked,
  getStoryInfo,
  infoModalData,
  setCommentsModalOpen,
  setStoryImagesModalOpen,
  setSelectedStoryId,
  setClickedMediaId,
  statusOptions,
  handleOpenInfoModal,
  handleAddInternalLink,
  isInDigitalBuilder = false,
  setRevisionCompareData,
  openPopupAction,
  forceSilentRefresh,
}) => {
  const navigate = useNavigate();
  const { showError } = useError();
  const activeAddInternalLinksButton = useSelector(
    (state) => state.storiesState.setInternalStoryLinks
  );

  const {
    storyActions,
    actionLoading,
    loading,
    fetchStoriesActions,
    handleStatusChange,
    handleCheckout,
    handleCompareRevisions,
    handleCheckedOutByAnotherUser,
  } = useStoryCard();

  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [sectionChangeOpen, setSectionChangeOpen] = useState(false);
  const [statusChangeOpen, setStatusChangeOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(data?.status?.STA_NAME);
  const [statusColor, setStatusColor] = useState(data?.status?.STA_COLOR);
  const [localSection, setLocalSection] = useState(data?.section);
  const [localSubSection, setLocalSubSection] = useState(data?.subsection);

  useEffect(() => {
    setSelectedStatus(data?.status?.STA_NAME);
    setStatusColor(data?.status?.STA_COLOR);
  }, [data?.status?.STA_NAME, data?.status?.STA_COLOR]);

  useEffect(() => {
    setLocalSection(data?.section);
    setLocalSubSection(data?.subsection);
  }, [data?.section, data?.subsection]);

  const [checkoutPopupOpen, setCheckoutPopupOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleClick = (event, storyId) => {
    fetchStoriesActions(storyId);
    setOpen(true);
    setAnchorEl(event.currentTarget);
  };

  const handleStatusChangeSubmit = async (newStatus) => {
    const result = await handleStatusChange(
      data.A_ID,
      newStatus,
      statusOptions
    );
    if (result?.success) {
      setSelectedStatus(result.newStatus);
      setStatusColor(result.statusColor);
    }
    setStatusChangeOpen(false);
  };

  const handleCheckedOutByAnotherUserClick = () => {
    if (data?.checkout_status === CHECKOUT_STATUS.CHECKED_OUT_BY_CURRENT_USER) {
      const canOverride = handleCheckedOutByAnotherUser(data);
      if (canOverride) {
        window.open(`${PATHS.STORY}/${data.A_ID}`, '_blank');
      }
    } else {
      const canOverride = handleCheckedOutByAnotherUser(data);
      if (canOverride) {
        setCheckoutPopupOpen(true);
      }
    }
  };

  const handleCheckoutSubmit = async () => {
    setCheckoutPopupOpen(false); // Close the popup first
    const success = await handleCheckout(data.A_ID);
    if (success) {
      // Trigger silent refresh to update stories list
      if (forceSilentRefresh && typeof forceSilentRefresh === 'function') {
        forceSilentRefresh();
      }
      window.open(`${PATHS.STORY}/${data.A_ID}`, '_blank');
    }
  };

  const handleCompareRevisionsClick = async (storyId) => {
    const result = await handleCompareRevisions(storyId);
    if (result?.success) {
      setRevisionCompareData(result.data);
      openPopupAction('revision_compare', storyId);
    }
  };

  const handleSectionChangeClose = useCallback(() => {
    setSectionChangeOpen(false);
  }, []);

  const handleSectionChange = useCallback((newSectionData) => {
    if (newSectionData.section) {
      setLocalSection(newSectionData.section);
    }
    if (newSectionData.subsection) {
      setLocalSubSection(newSectionData.subsection);
    }

    if (newSectionData.section) {
      data.section = newSectionData.section;
    }
    if (newSectionData.subsection) {
      data.subsection = newSectionData.subsection;
    }
  }, [data]);

  const currentSectionId = localSection?.SEC_ID;
  const currentSubSectionId = localSubSection?.SUB_SEC_ID;

  const renderSectionName = () => {
    return (
      <Typography
        variant="small"
        component="span"
        color="#6B6F80"
        sx={{
          fontSize: '14px',
          cursor: 'pointer',
          '&:hover': {
            color: palette.primary[800],
          }
        }}
        onClick={(e) => {
          e.stopPropagation();
          setSectionChangeOpen(true);
        }}
      >
        {localSection?.SEC_NAME ? localSection?.SEC_NAME : 'N/A'}
      </Typography>
    );
  }

  const renderCardHeader = () => (
    <Box
      className={styles.cardHead}
      style={layout === 'minimal' ? { height: '100%' } : {}}
    >
      {!activeAddInternalLinksButton && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
          }}
          className="ar-md-ticks"
        >
          <UiComponents.CustomCheckbox
            size="small"
            disableRipple
            sx={{ mr: 2, padding: '0' }}
            onClick={(e) => {
              e.stopPropagation();
              toggleItem(e, data?.A_ID);
            }}
            checked={checked}
          />
          <Typography
            variant="small"
            component="p"
            color="#6B6F80"
            sx={{ fontSize: '14px' }}
          >
            {data?.publication?.PUB_NAME} | {renderSectionName()} |{' '}
            {data?.A_ID} |{' '}
            {data?.A_ISSUEDATE ? dateFormat(data?.A_ISSUEDATE) : 'N/A'}
          </Typography>
        </Box>
      )}
      {layout !== 'minimal' && renderActionMenu()}
    </Box>
  );

  const renderActionMenu = () => (
    <Box>
      {!activeAddInternalLinksButton && (
        <UiComponents.CustomIconButton
          variant="text"
          size="small"
          color={open ? 'primary' : 'secondary'}
          onClick={(event) => {
            event.stopPropagation();
            handleClick(event, data?.A_ID);
          }}
        >
          <EllipsisVertical size={16} />
        </UiComponents.CustomIconButton>
      )}
      <Menu
        elevation={0}
        open={open}
        onClose={handleClose}
        anchorEl={anchorEl}
        anchorOrigin={{

          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        className="subMenu"
        onClick={(e) => e.stopPropagation()}
      >
        {actionLoading ? (
          <MenuItem
            sx={{
              display: 'flex',
              justifyContent: 'center',
              width: '130px',
            }}
          >
            <CircularProgress size={20} />
          </MenuItem>
        ) : (
          storyActions?.map((action) => (
            <MenuItem onClick={handleClose} disableRipple key={action.id}>
              <Link
                to={action.link_type === 'POPUP' ? '#' : action.to}
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                }}
                onClick={(e) => {
                  if (action.id === 13) {
                    handleStoryPreview(data.A_ID);
                  } else {
                    e.preventDefault();
                    if (action.id === 12) {
                      handleCompareRevisionsClick(data.A_ID);
                    } else if (action.link_type === 'POPUP') {
                      openPopupAction(action.to, data.A_ID);
                    } else if (
                      action.link_type === 'SAME_TAB' &&
                      action.to.includes('story')
                    ) {
                      navigate(`${PATHS.STORY}/${data.A_ID}`);
                    } else {
                      window.open(action.to, '_blank');
                    }
                  }
                }}
              >
                {action.label}
              </Link>
            </MenuItem>
          ))
        )}
      </Menu>
    </Box>
  );

  const renderStoryContent = () => (
    <Box
      onClick={(e) => {
        e.stopPropagation();
        if (!infoModalData || infoModalData.story?.A_ID !== data.A_ID) {
          getStoryInfo(data.A_ID);
        }
      }}
      sx={{ cursor: 'pointer' }}
    >
      <Button
        variant="text"
        sx={{
          fontWeight: 700,
          padding: 0,
          fontSize: '16px',
          lineHeight: '24px',
          minWidth: 'auto',
          margin: '0 0 4px 0',
          backgroundColor: 'transparent',
          color: palette.neutral[900],
          height: 'auto',
          border: 'none',
          '&:hover': {
            background: 'transparent',
            border: 'none',
          },
        }}
      >
        {data.A_NAME}
      </Button>
      <Typography
        variant="body2"
        sx={{
          mb: 2,
          fontWeight: 600,
          color: palette.neutral[600],
          cursor: 'pointer',
        }}
      >
        Official Launch
      </Typography>
      {!shareActions && (
        <Typography
          variant="body2"
          sx={{
            mb: 2,
            fontWeight: 400,
            color: palette.neutral[800],
            cursor: 'pointer',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {data?.A_BODY || ''}
        </Typography>
      )}
    </Box>
  );

  const renderStoryImages = () =>
    data?.IMAGES?.length > 0 && (
      <Box
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        {data?.IMAGES?.slice(0, 3).map((image, index) => (
          <Box
            sx={{
              width: '80px',
              height: '80px',
              borderRadius: 1,
              overflow: 'hidden',
            }}
            item
            key={index}
            onClick={() => {
              setStoryImagesModalOpen(true);
              setClickedMediaId(data.A_ID);
            }}
          >
            <UiComponents.CustomImage
              src={image.thumbs_urls.medium}
              alt={`image-${index}`}
              style={{
                objectFit: 'cover',
                width: '100%',
                height: '100%',
              }}
            />
          </Box>
        ))}
        {data?.IMAGES?.length > 3 && (
          <Box
            sx={{
              width: '80px',
              height: '80px',
              borderRadius: 1,
              backgroundColor: palette.neutral[100],
              border: `2px dashed ${palette.neutral[300]}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              '&:hover': {
                backgroundColor: palette.neutral[200],
                borderColor: palette.neutral[400],
              },
            }}
            onClick={() => {
              setStoryImagesModalOpen(true);
              setClickedMediaId(data.A_ID);
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                color: palette.neutral[600],
                fontSize: '14px',
              }}
            >
              +{data.IMAGES.length - 3}
            </Typography>
          </Box>
        )}
      </Box>
    );

  const renderStoryMeta = () => (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        my: 2,
        gap: 2,
      }}
      className="briefDesc ar-brief-desc"
    >
      {/* Created Date and User */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          color: palette.neutral[600],
        }}
      >
        <CalendarPlus size={14} />
        <Typography variant="small" sx={{ fontWeight: 500, fontSize: '14px' }}>
          Created at: {dateFormat(data.a_created_date_time)}{' '}
          {data.CREATED_BY?.USERNAME ? `by ${data.CREATED_BY?.USERNAME}` : ''}
        </Typography>
      </Box>

      {data.A_LASTEDITED && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: palette.neutral[600],
          }}
        >
          <FilePen size={14} />
          <Typography
            variant="small"
            sx={{
              fontWeight: 500,
              fontSize: '14px',
            }}
          >
            Last edited at {dateFormat(data.A_LASTEDITED)}
            {data.CREATED_BY?.USERNAME
              ? ` by ${data.CREATED_BY?.USERNAME}`
              : ''}
          </Typography>
        </Box>
      )}
      {/* Display checked out user name above status when story is checked out by someone else */}
      {data?.checked_out_by?.name && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: palette.neutral[600],
            fontSize: '14px',
          }}
        >
          <Lock size={14} />
          <Typography
            variant="small"
            sx={{
              fontWeight: 400,
              fontSize: '14px',
            }}
          >
            Checked out by:
          </Typography>
          <Typography
            variant="small"
            sx={{ color: '#FF0000', fontSize: '14px', fontStyle: 'italic' }}
          >
            {data.checked_out_by.name}
          </Typography>
        </Box>
      )}
    </Box>
  );

  const renderStatusBadge = () => (
    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
      <UiComponents.CustomBadge
        label={`${selectedStatus}`}
        color={statusColor}
        onClick={() => {
          if (data?.permissions?.can_change_status) {
            setStatusChangeOpen(true);
          } else {
            showError('You do not have permission to change the status.');
          }
        }}
        variant="outlined"
        sx={{
          borderColor: statusColor,
          color: statusColor,
          backgroundColor: hexToRgba(statusColor, 0.1),
        }}
      />
    </Stack>
  );

  const renderActionButtons = () => (
    <Box className="ar-btns-sty" sx={{ display: 'flex', gap: '12px' }}>
      {!isInDigitalBuilder && renderCheckoutButtons()}
      {renderInternalLinkButton()}
      {renderInfoButton()}
    </Box>
  );

  const handleCheckoutByEdit = async () => {
    const success = await handleCheckout(data.A_ID);
    if (success) {
      window.open(`${PATHS.STORY}/${data.A_ID}`, '_blank');
    }
  };


  const renderCheckoutButtons = () => (
    <>
      {!activeAddInternalLinksButton &&
        data?.checkout_status === CHECKOUT_STATUS.NOT_CHECKED_OUT ? (
        <UiComponents.CustomIconButton
          component="a"
          onClick={() => {
            handleCheckoutByEdit();
          }}
          variant="text"
          size="large"
          color="secondary"
        >
          <UiComponents.CustomTooltip title="Edit">
            <PenLine size={14} />
          </UiComponents.CustomTooltip>
        </UiComponents.CustomIconButton>
      ) : (
        <UiComponents.CustomIconButton
          component="p"
          variant="text"
          size="large"
          color="error"
        >
          <UiComponents.CustomTooltip
            title={
              data.checked_out_by
                ? `Checked Out By ${data?.checked_out_by?.name}`
                : 'Checked Out'
            }
          >
            <Lock
              size={14}
              color="red"
              onClick={handleCheckedOutByAnotherUserClick}
            />
          </UiComponents.CustomTooltip>
        </UiComponents.CustomIconButton>
      )}
      {!activeAddInternalLinksButton && (
        <UiComponents.CustomIconButton
          variant="text"
          size="large"
          color="secondary"
          onClick={() => {
            setSelectedStoryId(data.A_ID);
            setCommentsModalOpen(true);
          }}
        >
          <UiComponents.CustomTooltip title="Comments">
            <Box sx={{ position: 'relative' }}>
              <MessageSquare size={14} />
              {data.comments_count > 0 &&
                <Box
                  className={styles.commentBadge}
                  sx={{
                    position: 'absolute',
                    top: 0,
                    right: -5,
                    minWidth: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: palette.primary.main,
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 4px',
                    border: '1px solid white',
                  }}
                >
                  {data.comments_count > 99 ? '99+' : data.comments_count}
                </Box>
              }
            </Box>
          </UiComponents.CustomTooltip>
        </UiComponents.CustomIconButton>
      )}
    </>
  );

  const renderInternalLinkButton = () =>
    activeAddInternalLinksButton && (
      <UiComponents.CustomButton
        variant="text"
        startIcon={
          data?.is_linked_to_story ? <Minus size={14} /> : <Plus size={14} />
        }
        onClick={() => {
          handleAddInternalLink(data.A_ID, data?.is_linked_to_story);
        }}
      >
        {data?.is_linked_to_story ? 'Unlink Article' : 'Link Article'}
      </UiComponents.CustomButton>
    );

  const renderInfoButton = () => (
    <UiComponents.CustomIconButton
      variant="text"
      size="large"
      color="secondary"
      onClick={() => {
        if (!infoModalData || infoModalData.story?.A_ID !== data.A_ID) {
          handleOpenInfoModal(data.A_ID);
        }
      }}
    >
      <UiComponents.CustomTooltip title="Info">
        <Info size={14} />
      </UiComponents.CustomTooltip>
    </UiComponents.CustomIconButton>
  );

  const isInfoOpenForThis = infoModalData && infoModalData.story?.A_ID === data.A_ID;

  return (
    <>
      <Card
        sx={{
          height: '100%',
          border: isInfoOpenForThis
            ? `1px solid ${palette.primary[300]}`
            : checked
              ? `1px solid ${palette.primary[500]}`
              : `1px solid ${palette.background.default}`,
          backgroundColor: isInfoOpenForThis
            ? palette.primary[200]
            : checked
              ? palette.primary[50]
              : palette.background.default,
          transition: 'background-color 0.2s ease, border-color 0.2s ease',
        }}
      >
        <CardContent className={styles.storyCard}>
          <Box
            sx={{
              height: '100%',
              flexGrow: 1,
            }}
          >
            <Box
              sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              {layout !== 'minimal' && (
                <>
                  <Box sx={{ flexGrow: 1 }}>
                    {renderCardHeader()}
                    {/* Story content with individual click handlers */}
                    <Box>{renderStoryContent()}</Box>
                    {/* Images should NOT trigger preview */}
                    <Box onClick={(e) => e.stopPropagation()}>
                      {renderStoryImages()}
                    </Box>
                  </Box>
                  {!shareActions && (
                    <Box>
                      {/* Meta info clickable for preview */}
                      <Box>{renderStoryMeta()}</Box>
                      <CardActions
                        sx={{ padding: '0px', flexWrap: 'wrap', gap: 1 }}
                        onClick={(e) => e.stopPropagation()} // Prevent preview on actions
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            flexGrow: 1,
                          }}
                          className="br"
                        >
                          {renderStatusBadge()}
                          {data.A_NBRWORDS !== 0 && (
                            <Typography
                              variant="small"
                              component="p"
                              sx={{ fontWeight: 400, fontSize: '14px' }}
                              ml={6}
                              color={palette.neutral[500]}
                              className="ar-words-gap"
                            >
                              {data.A_NBRWORDS} words
                            </Typography>
                          )}
                        </Box>
                        {renderActionButtons()}
                      </CardActions>
                    </Box>
                  )}
                  {shareActions && (
                    <Box className="noteMain">
                      <PenLine size={16} />
                      <strong>Note:</strong> Pay $100 to promote the article
                    </Box>
                  )}
                </>
              )}
            </Box>
          </Box>
        </CardContent>
        {shareActions && (
          <>
            <SocialSharing />
          </>
        )}
      </Card>
      {statusChangeOpen && (
        <StatusChangeModal
          open={statusChangeOpen}
          onClose={() => setStatusChangeOpen(false)}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          statusOptions={statusOptions}
          onSubmit={handleStatusChangeSubmit}
          loading={loading}
        />
      )}
      {checkoutPopupOpen && (
        <ConfirmationModal
          open={checkoutPopupOpen}
          handleClose={() => setCheckoutPopupOpen(false)}
          title="Checkout"
          message={
            data?.checkout_status ===
              CHECKOUT_STATUS.CHECKED_OUT_BY_ANOTHER_USER
              ? 'The story is checked out. Override anyway?'
              : 'Are you sure you want to checkout this story?'
          }
          confirmFunc={handleCheckoutSubmit}
          confirmText="Checkout"
        />
      )}
      {sectionChangeOpen && (
        <SectionChangeModal
          open={sectionChangeOpen}
          onClose={handleSectionChangeClose}
          storyId={data.A_ID}
          currentSectionId={currentSectionId}
          currentSubSectionId={currentSubSectionId}
          onSectionChange={handleSectionChange}
          forceSilentRefresh={forceSilentRefresh}
        />
      )}
    </>
  );
};

StoryCard.propTypes = {
  data: PropTypes.object.isRequired,
  layout: PropTypes.string,
  shareActions: PropTypes.bool,
  toggleItem: PropTypes.func,
  checked: PropTypes.bool,
  getStoryInfo: PropTypes.func,
  infoModalData: PropTypes.object,
  setInfoModalData: PropTypes.func,
  setCommentsModalOpen: PropTypes.func,
  setStoryImagesModalOpen: PropTypes.func,
  setSelectedStoryId: PropTypes.func,
  statusOptions: PropTypes.array,
  selectedStatus: PropTypes.string,
  setSelectedStatus: PropTypes.func,
  statusColor: PropTypes.string,
  setStatusColor: PropTypes.func,
  loading: PropTypes.bool,
  isInDigitalBuilder: PropTypes.bool,
  activeAddInternalLinksButton: PropTypes.bool,
  handleAddInternalLink: PropTypes.func,
  setClickedMediaId: PropTypes.func,
  handleOpenInfoModal: PropTypes.func,
  setRevisionCompareData: PropTypes.func,
  openPopupAction: PropTypes.func,
  forceSilentRefresh: PropTypes.bool,
};

export default StoryCard;
