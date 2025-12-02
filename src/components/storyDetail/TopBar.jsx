import {
  AppBar,
  Box,
  Toolbar,
} from '@mui/material';
import {
  ArrowLeftToLine,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import useSeoAnalysis from '../../hooks/useSeoAnalysis';
import useStoryActions from '../../hooks/useStoryActions';
import useStoryOperations from '../../hooks/useStoryOperations';
import useSubStories from '../../hooks/useSubStories';
import { PATHS } from '../../routes/routePaths';
import { changeNavigation } from '../../store/actions/commonActions';
import { closePopup, openPopup, setInternalStoryLink } from '../../store/actions/storiesActions';
import CustomButton from '../form/Button';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import DuplicateArticleModal from '../popups/DuplicateArticleModal';
import RevisionLogsModal from '../popups/RevisionLogsModal';
import RevisionCompareModal from '../storiesList/RevisionCompareModal';
import ActionsMenu from './TopBar/ActionsMenu';
import DeviceSizeControls from './TopBar/DeviceSizeControls';
import GlobeMenu from './TopBar/GlobeMenu';
import RightActions from './TopBar/RightActions';
import SeoAnalysisModal from './TopBar/SeoAnalysisModal';
import StoryComparisonModal from './TopBar/StoryComparisonModal';


const TopBar = ({
  prepareStory,
  setParentSize,
  parentSize,
  showAiSearch,
  setShowAiSearch,
  handleSaveStory,
  isSaving,
  isPrepareFormValid,
  handleplayStoryVisibility,
  playStoryVisibility,
  storyName,
  storyData,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const activeIds = useSelector((state) => state.common.activeIds);
  const popups = useSelector((state) => state.storiesState.popups);
  
  // State management
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorEl2, setAnchorEl2] = useState(null);
  const [open, setOpen] = useState(false);
  const [revisionCompareData, setRevisionCompareData] = useState(null);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  const { story_id } = useParams();
  const storyId = Number(story_id);

  // Custom hooks
  const { storyActions, actionLoading } = useStoryActions(storyId);
  const { subStories, fetchSubStories } = useSubStories(storyId);
  const { loading, seoAnalysis, fetchSeoAnalysis, getSeoButtonProps } = useSeoAnalysis(activeIds);
  const { handleCheckinNoSave, handleDownloadMedia } = useStoryOperations(storyId);

  // SEO related
  const seoScore = seoAnalysis?.indicator?.score || 0;
  const seoButtonProps = getSeoButtonProps(seoScore);
  const seoOpen = () => setOpen(true);
  const seoClose = () => setOpen(false);

  useEffect(() => {
    if (open) {
      fetchSeoAnalysis();
    }
  }, [open]);

  const popstateHandlerRef = useRef(null);
  useEffect(() => {
    const handlePopState = () => {
      setIsConfirmationModalOpen(true);
      window.history.pushState(null, '', window.location.href);
    };

    popstateHandlerRef.current = handlePopState;

    window.history.pushState(null, '', window.location.href);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Event handlers
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleGlobeClick = (event) => {
    setAnchorEl2(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleGlobeClose = () => {
    setAnchorEl2(null);
  };

  const openPopupAction = (modalId) => {
    dispatch(openPopup(modalId));
  };

  const closePopupAction = (modalId) => {
    dispatch(closePopup(modalId));
  };

  const openedPopup = (modalId) => {
    return popups?.includes(modalId);
  };

  const handleConfirm = async () => {
    await fetchSubStories();
    setAnchorEl2(null);
  };

  const handleBackClick = () => {
    setIsConfirmationModalOpen(true);
  };

  const handleConfirmQuit = () => {
    dispatch(setInternalStoryLink(false));
    dispatch(changeNavigation('general'));
    navigate(PATHS.STORIES_LIST);
    setIsConfirmationModalOpen(false);
  };

  const handleCancelQuit = () => {
    setIsConfirmationModalOpen(false);
  };

  const handleClickAction = (action) => {
    handleClose();
    if (action.link_type === 'POPUP') {
      openPopupAction(action.to);
    }
    if (action.to === 'checkin_no_save') {
      handleCheckinNoSave();
    }
    if (action.to === 'download_all_story_media') {
      handleDownloadMedia();
    }
    if (action.to === 'similar_titles') {
      openPopupAction('story_comparison');
    }
  };

  return (
    <>
      <AppBar
        position="fixed"
        className="appBar appBarOverlap"
        color="default"
        sx={{
          boxShadow: 'none',
          borderBottom: '1px solid #ddd',
          display: { sm: 'block' },
        }}
      >
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Box className="topIcons">
            <CustomButton variant="text" color="primary">
              <ArrowLeftToLine onClick={handleBackClick} />
            </CustomButton>
          </Box>

          <Box sx={{ display: 'flex' }}>
            <GlobeMenu
              anchorEl2={anchorEl2}
              handleGlobeClick={handleGlobeClick}
              handleGlobeClose={handleGlobeClose}
              subStories={subStories}
              storyName={storyName}
              openPopupAction={openPopupAction}
            />

            <DeviceSizeControls
              parentSize={parentSize}
              setParentSize={setParentSize}
              handleplayStoryVisibility={handleplayStoryVisibility}
              playStoryVisibility={playStoryVisibility}
            />

            <ActionsMenu
              anchorEl={anchorEl}
              handleClick={handleClick}
              handleClose={handleClose}
              storyActions={storyActions}
              actionLoading={actionLoading}
              handleClickAction={handleClickAction}
            />
          </Box>

          <RightActions
            showAiSearch={showAiSearch}
            setShowAiSearch={setShowAiSearch}
            seoButtonProps={seoButtonProps}
            seoScore={seoScore}
            seoOpen={seoOpen}
            prepareStory={prepareStory}
            handleSaveStory={handleSaveStory}
            isSaving={isSaving}
            isPrepareFormValid={isPrepareFormValid}
          />
        </Toolbar>
      </AppBar>

      <SeoAnalysisModal
        open={open}
        seoClose={seoClose}
        loading={loading}
        seoAnalysis={seoAnalysis}
      />

      <RevisionLogsModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
        setRevisionCompareData={setRevisionCompareData}
        selectedStoryId={storyId}
      />
      <DuplicateArticleModal
        closePopup={closePopupAction}
        openedPopup={openedPopup}
        selectedStoryId={storyId}
        handleConfirm={handleConfirm}
        selectedStoriesData={storyData}
      />
      {revisionCompareData && (
        <RevisionCompareModal
          openPopup={openPopupAction}
          closePopup={closePopupAction}
          openedPopup={openedPopup}
          data={revisionCompareData}
        />
      )}

      <StoryComparisonModal
        closePopup={closePopupAction}
        openedPopup={openedPopup}
        storyId={storyId}
      />

      <ConfirmationModal
        open={isConfirmationModalOpen}
        handleClose={handleCancelQuit}
        title="Are you sure you want to quit?"
        message="You will lose all the changes you made in the story."
        confirmFunc={handleConfirmQuit}
        confirmText="Yes, Quit"
      />
    </>
  );
};


TopBar.propTypes = {
  prepareStory: PropTypes.func.isRequired,
  setParentSize: PropTypes.func.isRequired,
  parentSize: PropTypes.string.isRequired,
  showAiSearch: PropTypes.bool.isRequired,
  setShowAiSearch: PropTypes.func.isRequired,
  handleSaveStory: PropTypes.func.isRequired,
  isSaving: PropTypes.bool.isRequired,
  isPrepareFormValid: PropTypes.bool,
  handleplayStoryVisibility: PropTypes.func.isRequired,
  playStoryVisibility: PropTypes.bool.isRequired,
  storyName: PropTypes.string.isRequired,
  storyData: PropTypes.object.isRequired,
};

export default TopBar;
