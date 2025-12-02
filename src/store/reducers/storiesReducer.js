const initialState = {
  popups: [],
  openDrawer: null,
  drawerSource: null,
  youtubeVideoId: null,
  setInternalStoryLinks: false,
  relatedMedia: [],
  relatedMediaLoading: false,
  relatedMediaError: null,
  editorData: null,
};

const storiesReducer = (state = initialState, action) => {
  let newArray, type, text, newBlock, updatedBlocks;
  
  switch (action.type) {
    case 'OPEN_POPUP':
      return {
        ...state,
        popups: [...state.popups, action.payload],
      };
    case 'CLOSE_POPUP':
      return {
        ...state,
        popups: state.popups.filter((popup) => popup !== action.payload),
      };
    case 'OPEN_DRAWER':
      return {
        ...state,
        openDrawer: action.payload.drawerType,
        drawerSource: action.payload.source,
      };
    case 'CLOSE_DRAWER':
      return {
        ...state,
        openDrawer: null,
        drawerSource: null,
      };
    case 'CLOSE_ALL_DRAWERS':
      return {
        ...state,
        openDrawer: null,
        drawerSource: null,
      };
    case 'SET_YOUTUBE_VIDEO_ID':
      return {
        ...state,
        youtubeVideoId: action.payload,
      };
    case 'SET_INTERNAL_STORY_LINKS':
      return {
        ...state,
        setInternalStoryLinks: action.payload,
      };
    case 'SET_RELATED_MEDIA':
      return {
        ...state,
        relatedMedia: action.payload,
        relatedMediaError: null,
      };
    case 'SET_RELATED_MEDIA_LOADING':
      return {
        ...state,
        relatedMediaLoading: action.payload,
      };
    case 'SET_RELATED_MEDIA_ERROR':
      return {
        ...state,
        relatedMediaError: action.payload,
        relatedMediaLoading: false,
      };
    case 'POPUP_OPENED': 
      newArray = state.popups.filter((item) => item !== action.payload);
      return {
        ...state,
        popups: newArray,
      };
    case 'UPDATE_EDITOR_DATA':
      return {
        ...state,
        editorData: action.payload,
      };
    case 'INSERT_EDITOR_CONTENT':
      type = action.payload.type;
      text = action.payload.text;
      newBlock = {
        id: `block-${Date.now()}`,
        type: type === 'headline' ? 'header' : 'paragraph',
        data: type === 'headline' ? { level: 2, text } : { text },
      };
      
      updatedBlocks = [];
      
      if (!state.editorData) {
        updatedBlocks = [newBlock];
      } else if (type === 'headline') {
        // Place the headline block at the top
        updatedBlocks = [newBlock, ...(state.editorData.blocks || [])];
      } else {
        // Append other content to the end
        updatedBlocks = [...(state.editorData.blocks || []), newBlock];
      }
      
      return {
        ...state,
        editorData: {
          ...state.editorData,
          time: Date.now(),
          blocks: updatedBlocks,
        },
      };
    default:
      return state;
  }
};

export default storiesReducer;
