import { endPoints } from "./endpoints";
import { deleteApiCallSafe, getApiCallSafe, postApiCallSafe, putApiCallSafe } from "./methods";

export const getVideoStreamData = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.videoStream.getVideoStreamData, params, true, errorHandler);
};

export const getVideoStreamEditData = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.videoStream.getVideoStreamEditData, params, true, errorHandler);
};

export const addDailyMotionVideo = async (params, config, errorHandler = null) => {
  return await postApiCallSafe(endPoints.videoStream.uploadDailyMotion, params, config, errorHandler);
};

export const updateDailyMotionVideo = async (params, config, errorHandler = null) => {
  return await postApiCallSafe(endPoints.videoStream.updateDailyMotion, params, config, errorHandler);
};

export const getDailyMotionList = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.videoStream.getVideoDailyMotionList, {}, false, errorHandler);
};

export const getVideoStreamDetails = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.videoStream.getVideoStreamDetails, params, false, errorHandler);
};

export const getFoldersList = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.videoStream.getFoldersList, params, false, errorHandler);
};

export const deleteVideoStream = async (params, errorHandler = null) => {
  return await deleteApiCallSafe(endPoints.videoStream.deleteVideoStream, params, errorHandler);
};

export const getAccountInfo = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.videoStream.getAccountInfo, params, false, errorHandler);
};

export const getProviderUiConfig = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.videoStream.getProviderUiConfig, {}, false, errorHandler);
};