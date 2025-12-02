import { endPoints } from './endpoints';
import {
  getApiCallSafe,
  postApiCallSafe,
  putApiCallSafe,
  deleteApiCallSafe,
} from './methods';

// ===================================
// STORY STATUS MANAGEMENT
// ===================================

export const getStoryStatusList = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getStoryStatus,
    params,
    true,
    errorHandler
  );
};
export const getStoryStatusOptions = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getStoryStatus,
    {},
    false,
    errorHandler
  );
};

    export const createStoryStatus = (storyStatusData, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addStoryStatus,
    storyStatusData,
    {},
    errorHandler
  );
};

export const updateStoryStatus = (storyStatusData, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.updateStoryStatus,
    storyStatusData,
    errorHandler
  );
};

export const deleteStoryStatus = (storyStatusId, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteStoryStatus,
    storyStatusId,
    errorHandler
  );
}; 