import { endPoints } from './endpoints';
import { getApiCallSafe } from './methods';

// ===================================
// SOCIAL SHARING
// ===================================

export const getSocialSharing = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.socialSharing.getSocialSharing,
    params,
    false,
    errorHandler
  );
};

export const getSharedTimeline = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.socialSharing.sharedTimeline,
    null,
    false,
    errorHandler
  );
}; 