import { Box, CircularProgress, Menu, MenuItem } from '@mui/material';
import { ChevronDown } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getStoriesActions } from '../../api/stories';
import DuplicateArticleModal from '../../components/popups/DuplicateArticleModal';
import MergeStoriesModal from '../../components/popups/MergeStoriesModal';
import PublishPostponeModal from '../../components/popups/PublishPostponeModal';
import RevisionLogsModal from '../../components/popups/RevisionLogsModal';
import RevisionCompareModal from '../../components/storiesList/RevisionCompareModal';
import { CustomButton } from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import { useStoriesData } from '../../hooks/useStoriesData';
import { closePopup, openPopup } from '../../store/actions/storiesActions';
import { STORIES_ACTION } from '../../utils/constants';

function ActionDropdown({
  selectedItems,
  selectedStoriesData = [],
  context = 'list',
  clearSelectedItems,
}) {
  const dispatch = useDispatch();
  const { handleApiError } = useError();
  const [anchorEl, setAnchorEl] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [storyActions, setStoryActions] = useState([]);
  const [revisionCompareData, setRevisionCompareData] = useState(null);
  const popups = useSelector((state) => state.storiesState.popups);
  const { fetchStories } = useStoriesData();

  const listActions = [
    {
      id: 'publish_postpone',
      label: 'Publish/Postpone Stories',
      link_type: 'POPUP',
      to: 'publish_postpone_stories',
    },
    {
      id: 'duplicate',
      label: 'Duplicate Story',
      link_type: 'POPUP',
      to: 'duplicate_article',
    },
    {
      id: 'change_status',
      label: 'Change Status',
      link_type: 'POPUP',
      to: 'change_status',
    },
    {
      id: 'merge',
      label: 'Merge Stories',
      link_type: 'POPUP',
      to: 'merge_stories',
    },
  ];

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const fetchStoriesActions = async (selectedItems) => {
    setActionLoading(true);
    const response = await getStoriesActions(
      {
        context: STORIES_ACTION.EDIT,
        story_id: selectedItems,
      },
      handleApiError
    );

    if (response?.success) {
      setStoryActions(response?.data);
    } else {
      setStoryActions([]);
    }
    setActionLoading(false);
  };

  useEffect(() => {
    if (context === 'detail') {
      fetchStoriesActions(selectedItems);
    } else {
      setStoryActions(listActions);
    }
  }, [selectedItems, context]);

  const openPopupAction = (modalId) => {
    dispatch(openPopup(modalId));
  };

  const closePopupAction = (modalId) => {
    dispatch(closePopup(modalId));
  };

  const openedPopup = (modalId) => {
    return popups?.includes(modalId);
  };

  const handleClickAction = (action) => {
    handleClose();

    if (action.link_type === 'POPUP') {
      openPopupAction(action.to);
    }

    if (action.to === 'download_all_story_media') {
      // TODO: Implement download functionality
    }
  };

  const onCloseMergeStories = () => {
    closePopupAction('merge_stories');
    clearSelectedItems();
  };


  return (
    <Box>
      <CustomButton
        variant="text"
        color="primary"
        id="demo-customized-button"
        aria-controls={anchorEl ? 'demo-customized-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={anchorEl ? 'true' : undefined}
        disableElevation
        onClick={handleClick}
        className="custom-select-action"
        endIcon={<ChevronDown />}
      >
        Select Actions
      </CustomButton>

      <Menu
        elevation={0}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        sx={{
          '& .MuiPaper-root': {
            borderRadius: '4px',
            pointerEvents: 'auto',
            border: '1px solid #DCDEE6',
          },
        }}
      >
        {actionLoading ? (
          <MenuItem
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '200px',
            }}
          >
            <CircularProgress size={20} />
          </MenuItem>
        ) : (
          storyActions?.map((action) => (
            <MenuItem
              key={action.id}
              onClick={() => handleClickAction(action)}
              disableRipple
            >
              {action.label}
            </MenuItem>
          ))
        )}
      </Menu>
      {openedPopup('revision_logs') && (
        <RevisionLogsModal
          openPopup={openPopupAction}
          closePopup={closePopupAction}
          openedPopup={openedPopup}
          setRevisionCompareData={setRevisionCompareData}
          selectedStoryId={selectedItems}
        />
      )}

      {openedPopup('duplicate_article') && (
        <DuplicateArticleModal
          openPopup={openPopupAction}
          closePopup={closePopupAction}
          openedPopup={openedPopup}
          selectedStoryId={selectedItems}
          selectedStoriesData={selectedStoriesData}
          clearSelectedItems={clearSelectedItems}
        />
      )}

      {openedPopup('publish_postpone_stories') && (
        <PublishPostponeModal
          open={true}
          onClose={() => closePopupAction('publish_postpone_stories')}
          selectedStoryIds={selectedItems}
          onConfirm={clearSelectedItems}
        />
      )}

      {/* {openedPopup('change_status') && (
        <ChangeStatusModal
          open={true}
          onClose={() => closePopupAction('change_status')}
          selectedStoryIds={selectedItems}
          onConfirm={() => {
            // Refresh stories list or perform other actions after status change
            console.log('Stories status changed successfully');
          }}
        />
      )}
      */}

      {openedPopup('merge_stories') && (
        <MergeStoriesModal
          open={true}
          onClose={onCloseMergeStories}
          selectedStoryIds={selectedItems}
          onConfirm={() => {
            fetchStories();
          }}
        />
      )}

      {revisionCompareData && (
        <RevisionCompareModal
          openPopup={openPopupAction}
          closePopup={closePopupAction}
          openedPopup={openedPopup}
          data={revisionCompareData}
        />
      )}
    </Box>
  );
}

ActionDropdown.propTypes = {
  selectedItems: PropTypes.array.isRequired,
  selectedStoriesData: PropTypes.array,
  context: PropTypes.oneOf(['list', 'detail']),
  clearSelectedItems: PropTypes.func,
};

export default ActionDropdown;
