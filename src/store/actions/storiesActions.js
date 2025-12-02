import { storyRelatedMedia } from '../../api/stories';

export const openPopup = (id) => ({
  type: 'OPEN_POPUP',
  payload: id,
});
export const popupOpened = (value) => ({
  type: 'POPUP_OPENED',
  payload: value,
});
export const closePopup = (id) => ({
  type: 'CLOSE_POPUP',
  payload: id,
});

export const setYoutubeVideoId = (videoId) => ({
  type: 'SET_YOUTUBE_VIDEO_ID',
  payload: videoId,
});

export const setInternalStoryLink = (boolValue) => ({
  type: 'SET_INTERNAL_STORY_LINKS',
  payload: boolValue,
});

export const setRelatedMedia = (mediaData) => ({
  type: 'SET_RELATED_MEDIA',
  payload: mediaData,
});

export const updateEditorData = (data) => ({
  type: 'UPDATE_EDITOR_DATA',
  payload: data,
});

export const insertEditorContent = (type, text) => ({
  type: 'INSERT_EDITOR_CONTENT',
  payload: { type, text },
});

// Loading action for related media
export const setRelatedMediaLoading = (isLoading) => ({
  type: 'SET_RELATED_MEDIA_LOADING',
  payload: isLoading,
});

// Error action for related media
export const setRelatedMediaError = (error) => ({
  type: 'SET_RELATED_MEDIA_ERROR',
  payload: error,
});

// Async action creator for fetching related media
export const fetchRelatedMedia = (storyId) => async (dispatch) => {
  dispatch(setRelatedMediaLoading(true));
  dispatch(setRelatedMediaError(null));
  
  try {
    const response = await storyRelatedMedia({ story_id: storyId });
    
    if (response.success) {
      dispatch(setRelatedMedia(response.data || []));
    } else {
      dispatch(setRelatedMediaError('Failed to load related media'));
      console.log('Failed to load related media');
    }
  } catch (error) {
    dispatch(setRelatedMediaError(error.message || 'Error fetching related media'));
    console.log('Error fetching related media', error);
  } finally {
    dispatch(setRelatedMediaLoading(false));
  }
};
