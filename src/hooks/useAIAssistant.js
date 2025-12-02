import { useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../api/endpoints';
import { getApiCallSafe } from '../api/methods';
import { useError } from '../contexts/ErrorContext';

export const useAIAssistant = () => {
  const [loading, setLoading] = useState(false);
  const { handleApiError } = useError();

  const callAIAssistant = async (fieldId, fieldValue, channelId = null) => {
    if (!fieldId || !fieldValue) {
      return;
    }

    setLoading(true);
    const payload = {
      category_id: fieldId,
      body: fieldValue,
    };

    // Add channel_id if available
    if (channelId) {
      payload.channel_id = channelId;
    }

    const response = await getApiCallSafe(
      endPoints.stories.getAiAssistant,
      payload,
      false,
      handleApiError
    );
    if (response.success) {
      toast.success('AI suggestion generated successfully');
      return response.data?.text;
    }
    setLoading(false);
  };

  return {
    callAIAssistant,
    loading,
  };
};
