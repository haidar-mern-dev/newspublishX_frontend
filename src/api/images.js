import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe } from './methods';

// ===================================
// IMAGE STATUS MANAGEMENT
// ===================================

export const getImageStatus = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getImageStatus,
    params,
    true,
    errorHandler
  );
};

export const addImageStatus = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addImageStatus,
    payload,
    {},
    errorHandler
  );
};

export const updateImageStatus = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.updateImageStatus,
    payload,
    {},
    errorHandler
  );
};

export const deleteImageStatus = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.deleteImageStatus,
    payload,
    {},
    errorHandler
  );
}; 