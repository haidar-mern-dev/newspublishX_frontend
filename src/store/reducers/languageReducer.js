const initialState = {
  availableLanguages: [],
  downloadedLanguages: [],
  translations: {},
  currentLanguage: localStorage.getItem('selectedLanguage') || 'en',
  direction: localStorage.getItem('direction') || 'LTR'
};

export const languageReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_MANAGEMENT_LANGUAGE':
      // Persist language preference
      localStorage.setItem('selectedLanguage', action.payload.currentLanguage);
      localStorage.setItem('direction', action.payload.direction);
      
      return {
        ...state,
        currentLanguage: action.payload.currentLanguage,
        translations: action.payload.translations,
        direction: action.payload.direction,
      };
    case 'ADD_AVAILABLE_LANGUAGE':
      return {
        ...state,
        availableLanguages: [...state.availableLanguages, action.payload],
      };
    case 'DOWNLOAD_LANGUAGE':
      return {
        ...state,
        downloadedLanguages: [...state.downloadedLanguages, action.payload],
      };
    default:
      return state;
  }
};

export default languageReducer;
