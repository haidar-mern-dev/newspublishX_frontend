import * as apiMethods from '../api/methods';
import { useError } from '../contexts/ErrorContext';

export const useApiWithError = () => {
  const { handleApiError, showSuccess } = useError();

  // Use the safe API methods that don't throw errors
  const createApiCall = (apiMethod) => {
    return async (...args) => {
      // Add error handler as the last parameter
      return await apiMethod(...args, handleApiError);
    };
  };

  const apiWithError = {
    get: createApiCall(apiMethods.getApiCallSafe),
    post: createApiCall(apiMethods.postApiCallSafe),
    put: createApiCall(apiMethods.putApiCallSafe),
    patch: createApiCall(apiMethods.patchApiCallSafe),
    delete: createApiCall(apiMethods.deleteApiCallSafe),
  };

  // Helper function for API calls with success messages
  const callWithSuccessMessage = async (apiCall, successMessage) => {
    const result = await apiCall();
    if (result.success && successMessage) {
      showSuccess(successMessage);
    }
    return result;
  };

  return {
    api: apiWithError,
    callWithSuccessMessage,
  };
}; 