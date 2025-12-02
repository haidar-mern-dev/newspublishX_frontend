
export const addAvailableLanguages = (languages) => ({
  type: 'ADD_AVAILABLE_LANGUAGES',
  payload: languages,
});

export const downloadLanguage = (language, translations) => ({
  type: 'DOWNLOAD_LANGUAGE',
  payload: { language, translations },
});

export const setCurrentLanguage = (languageCode) => ({
  type: 'SET_CURRENT_LANGUAGE',
  payload: languageCode,
}); 
