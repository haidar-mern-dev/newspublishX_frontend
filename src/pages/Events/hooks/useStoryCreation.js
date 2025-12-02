import { useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../../api/endpoints';
import { postApiCall } from '../../../api/methods';
import { transformedCreateStoryData } from '../../../utils/storiesMediaUtils/storiesUtils';
import { defaultFormValues } from '../constants/tableConfigs';

export const useStoryCreation = (onSuccess) => {
  const [formValues, setFormValues] = useState(defaultFormValues);
  const [createStoryLoading, setCreateStoryLoading] = useState(false);

  const createStory = async () => {
    setCreateStoryLoading(true);
    try {
      const response = await postApiCall(
        endPoints.stories.createNewStory,
        transformedCreateStoryData(formValues)
      );
      const storyId = response?.data?.A_ID;
      
      if (storyId) {
        toast.success('Story created successfully');
        resetForm();
        if (onSuccess) {
          await onSuccess();
        }
      }
    } catch (error) {
      console.error(error);
      toast.error('Error creating story');
    } finally {
      setCreateStoryLoading(false);
    }
  };

  const resetForm = () => {
    setFormValues(defaultFormValues);
  };

  return {
    formValues,
    setFormValues,
    createStoryLoading,
    createStory,
    resetForm,
  };
}; 