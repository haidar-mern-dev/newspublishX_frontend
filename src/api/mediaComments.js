import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe } from './methods';

export const fetchMediaComments = async (mediaId, errorHandler = null) => {
  return await getApiCallSafe(endPoints.media.mediaComments, { media_id: mediaId }, false, errorHandler);
};

export const addMediaComment = async (mediaId, newComment, errorHandler = null) => {
  return await postApiCallSafe(endPoints.media.addMediaComment, { media_id: mediaId, new_comment: newComment }, {}, errorHandler);
};

export const updateMediaComment = async (commentId, newComment, errorHandler = null) => {
  return await postApiCallSafe(endPoints.media.updateMediaComment, { comment_id: commentId, new_comment: newComment }, {}, errorHandler);
};

export const deleteMediaComment = async (commentId, errorHandler = null) => {
  return await postApiCallSafe(endPoints.media.deleteMediaComment, { comment_id: commentId }, {}, errorHandler);
};
