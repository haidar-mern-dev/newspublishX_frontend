import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { endPoints } from '../../api/endpoints';
import { getApiCallSafe } from '../../api/methods';
import useStoryOperations from '../../hooks/useStoryOperations';
import { PATHS } from '../../routes/routePaths';
import { setStoryStatusList } from '../../store/actions/dropdownActions';
import palette from '../../theme/palette';
import { STORY_ELIGIBILITY_OPTIONS } from '../../utils/constants/StoriesConstants';
import { CustomButton, CustomSelect } from '../ui';

const StatusActionSection = ({
  storyId,
  storyPublishEligibility = {},
  onPublishClick,
  publishLoading = false,
  checkingLoading = false,
  onStatusChange,
  storyStatusValue = null,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const storyStatus = useSelector(
    (state) => state.dropdown.dropdownData?.statuses || []
  );
  const { user_default_article_status } = useSelector(
    (state) => state.user.user
  );

  const [selectedStatus, setSelectedStatus] = useState('');
  const [loadingStatus, setLoadingStatus] = useState(false);
  const { handleCheckinNoSave } = useStoryOperations(storyId);

  // Memoize status options to prevent unnecessary recalculations
  const statusOptions = useMemo(
    () =>
      storyStatus.map((item) => ({
        value: item.STA_ID,
        label: item.STA_NAME,
      })),
    [storyStatus]
  );

  // Fetch story status if not available
  const fetchStoryStatus = useCallback(async () => {
    // Only fetch if we don't have data already
    if (storyStatus.length > 0) return;

    setLoadingStatus(true);
    try {
      const response = await getApiCallSafe(
        `${endPoints.stories.statusOptions}`
      );
      console.log({ response });
      if (response?.success) {
        dispatch(setStoryStatusList(response.data));
      }
    } catch (error) {
      console.error('Error fetching story status:', error);
    } finally {
      setLoadingStatus(false);
    }
  }, [storyStatus.length, dispatch]);

  // Handle status change
  const handleStatusChange = useCallback(
    (event) => {
      const { value } = event.target;
      setSelectedStatus(value);
      
      // Find the full status object to pass to parent
      const selectedOption = statusOptions.find(
        (option) => option.value === value
      );
      if (selectedOption) {
        onStatusChange(selectedOption);
      }
    },
    [statusOptions, onStatusChange]
  );

  // Handle check-in without save
  const handleCheckinNoSaveClick = useCallback(async () => {
    await handleCheckinNoSave();
 
  }, [handleCheckinNoSave]);

  // Fetch data on mount if needed
  useEffect(() => {
    fetchStoryStatus();
  }, [fetchStoryStatus]);

  // Set initial status based on storyStatusValue or user_default_article_status
  useEffect(() => {
    if (statusOptions.length === 0) return;

    let statusToSet = null;

    // If storyStatusValue is provided, use it
    if (storyStatusValue?.STA_ID) {
      statusToSet = statusOptions.find(
        (option) => option.value === storyStatusValue.STA_ID
      );
    }
    // Otherwise, use user_default_article_status
    else if (user_default_article_status) {
      statusToSet = statusOptions.find(
        (option) => option.value === user_default_article_status
      );
    }

    if (statusToSet) {
      setSelectedStatus(statusToSet.value);
      onStatusChange(statusToSet);
    }
  }, [statusOptions, storyStatusValue, user_default_article_status, onStatusChange]);

  // Determine publish button state
  const isPublishAction =
    storyPublishEligibility?.publish_button_status ===
    STORY_ELIGIBILITY_OPTIONS.PUBLISH;
  
  // Check if story is actually published
  const isStoryPublished = 
    storyStatusValue?.STA_NAME?.toLowerCase() === 'published';
  
  // For Unpublish button: only show if story is actually published
  // For Publish button: show if not hidden
  const showPublishButton =
    storyPublishEligibility?.publish_button_status &&
    storyPublishEligibility.publish_button_status !==
      STORY_ELIGIBILITY_OPTIONS.HIDDEN &&
    (isPublishAction || isStoryPublished);

  const publishButtonText = publishLoading
    ? `${isPublishAction ? 'Publishing' : 'Unpublishing'}...`
    : isPublishAction
    ? 'Publish'
    : 'Unpublish';

  return (
    <Box>
      {/* Status and Action Section */}
      <Box
        sx={{
          background: palette.primary[100],
          padding: '32px',
          borderRadius: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        {/* Status Dropdown */}
        <Box sx={{ width: '100%' }}>
          <CustomSelect
            label="Story Status"
            required
            name="status"
            value={selectedStatus}
            onChange={handleStatusChange}
            options={statusOptions}
            loading={loadingStatus}
            placeholder={
              loadingStatus ? 'Loading statuses...' : 'Select status'
            }
          />
        </Box>

        {/* Action Buttons */}
        <Box
          sx={{
            gap: 1,
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            flexDirection: 'row',
          }}
        >
          {/* {showPublishButton && (
            <CustomButton
              variant="contained"
              color="primary"
              onClick={() => onPublishClick(isPublishAction)}
              disabled={publishLoading}
            >
              {publishButtonText}
            </CustomButton>
          )} */}
          <CustomButton
            variant="contained"
            onClick={handleCheckinNoSaveClick}
            disabled={checkingLoading}
          >
            {checkingLoading ? 'Checking...' : 'Check-in'}
          </CustomButton>
        </Box>
      </Box>
    </Box>
  );
};

StatusActionSection.propTypes = {
  storyId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  storyPublishEligibility: PropTypes.shape({
    publish_button_status: PropTypes.string,
  }),
  onPublishClick: PropTypes.func.isRequired,
  publishLoading: PropTypes.bool,
  checkingLoading: PropTypes.bool,
  onStatusChange: PropTypes.func.isRequired,
  storyStatusValue: PropTypes.shape({
    STA_ID: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    STA_NAME: PropTypes.string,
  }),
};

export default StatusActionSection;
