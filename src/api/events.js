import { endPoints } from './endpoints';
import { deleteApiCallSafe, getApiCallSafe, postApiCallSafe, putApiCallSafe } from './methods';

// ===================================
// EVENT STATUS MANAGEMENT
// ===================================

export const getTaskStatus = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getTaskStatus,
    params,
    true,
    errorHandler
  );
};

export const addTaskStatus = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addTaskStatus,
    payload,
    {},
    errorHandler
  );
};

export const updateTaskStatus = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.updateTaskStatus,
    payload,
    {},
    errorHandler
  );
};

export const deleteTaskStatus = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteTaskStatus,
    payload,
    errorHandler
  );
};

// ===================================
// EVENT MEDIA
// ===================================

export const getEventMedia = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.event.getEventMedia,
    params,
    false,
    errorHandler
  );
}; 