import { useState } from 'react';
import { getStoriesActions, changeStoryStatus, storyCheckout, getStoryComparison } from '../api/stories';
import { useError } from '../contexts/ErrorContext';
import { STORIES_ACTION } from '../utils/constants';

export const useStoryCard = () => {
  const { handleApiError, showSuccess, showError } = useError();
  
  const [storyActions, setStoryActions] = useState([]);
  const [actionLoading, setActionLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchStoriesActions = async (storyId) => {
    setActionLoading(true);
    try {
      const response = await getStoriesActions({
        context: STORIES_ACTION.COMPOSE,
        story_id: storyId,
      }, handleApiError);
      
      if (response?.success) {
        setStoryActions(response?.data);
      } else {
        setStoryActions([]);
      }
    } catch (error) {
      console.error('Error fetching story actions:', error);
      setStoryActions([]);
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusChange = async (storyId, newStatus, statusOptions) => {
    const selectedOption = statusOptions.find(
      (option) => option.STA_NAME === newStatus.label
    );
    
    if (!selectedOption) {
      showError('Invalid status selected');
      return false;
    }

    setLoading(true);
    try {
      const response = await changeStoryStatus({
        story_ids: [storyId],
        status_id: selectedOption.STA_ID,
      }, handleApiError);
      
      if (response?.success) {
        showSuccess('Story status updated successfully');
        return {
          success: true,
          newStatus: newStatus.label,
          statusColor: selectedOption.STA_COLOR
        };
      }
      return { success: false };
    } catch (error) {
      console.error('Error changing story status:', error);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async (storyId) => {
    try {
      const response = await storyCheckout({
        story_id: storyId,
      }, handleApiError);
      
      if (response?.success) {
        showSuccess('Story checked out successfully');
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error checking out story:', error);
      return false;
    }
  };

  const handleCompareRevisions = async (storyId) => {
    try {
      const response = await getStoryComparison(
        { story_id: storyId },
        handleApiError
      );
      
      if (response?.success) {
        return {
          success: true,
          data: response?.data
        };
      }
      return { success: false };
    } catch (error) {
      console.error('Error fetching story comparison:', error);
      return { success: false };
    }
  };

  const handleCheckedOutByAnotherUser = (data) => {
    console.log('data 123', data);
    if (data?.permissions?.can_override_checkout || data?.permissions?.can_checkout) {
      return true; // Allow checkout override
    } else {
      showError('You do not have permission to override checkout.');
      return false;
    }
  };

  return {
    storyActions,
    actionLoading,
    loading,
    fetchStoriesActions,
    handleStatusChange,
    handleCheckout,
    handleCompareRevisions,
    handleCheckedOutByAnotherUser,
  };
}; 