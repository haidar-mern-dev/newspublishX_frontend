import { endPoints } from "./endpoints";
import { getApiCallSafe, postApiCallSafe, postApiCall, deleteApiCallSafe } from "./methods";

export const addToBasket = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.media.addToBasket, payload, true, errorHandler)
}

export const deliverMedia = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.media.deliverMedia, payload, true, errorHandler)
}

export const reserveMedia = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.media.reserveMedia, payload, true, errorHandler)
}

export const getMediaStatuses = (payload, errorHandler = null) => {
  return getApiCallSafe(endPoints.media.getMediaStatuses, payload, true, errorHandler)
}

export const updateMediaStatus = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.media.updateMedia, payload, true, errorHandler)
}

export const deleteMedia = (payload, errorHandler = null) => {
  return deleteApiCallSafe(endPoints.media.deleteMedia, payload, errorHandler)
}

export const downloadMedia = (payload, errorHandler = null) => {
  return getApiCallSafe(endPoints.media.downloadMedia, payload, errorHandler)
}

export const getMediaInfo = (payload, errorHandler = null) => {
  return getApiCallSafe(endPoints.media.mediaInfo, payload, errorHandler)
}

export const getMediaOptions = (payload, errorHandler = null) => {
  return getApiCallSafe(endPoints.media.mediaOptions, payload, errorHandler)
}

export const getMediaList = (payload, errorHandler = null) => {
  return postApiCall(endPoints.media.list, payload, errorHandler)
}

export const linkMediaToStory = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.media.linkToStory, payload, true, errorHandler)
}

//Media Editor
export const handleFocalPointChange = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.media.setFocalPoint, payload, {}, errorHandler)
}

export const handleEditMedia = (payload, config, errorHandler = null) => {
  return postApiCallSafe(endPoints.media.setMediaEditor, payload, config, errorHandler)
}