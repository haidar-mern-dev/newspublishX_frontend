export const saveNavigation = (navigation) => ({
  type: 'SAVE_NAVIGATION',
  payload: navigation,
});

export const saveNavigationStory = (navigation) => ({
  type: 'SAVE_NAVIGATION_STORY',
  payload: navigation,
});

export const changeNavigation = (key) => ({
  type: 'CHANGE_NAVIGATION',
  payload: key,
});

export const saveActiveId = (element) => ({
  type: 'SAVE_ACTIVE_ID',
  payload: element,
});

export const saveQuickLinks = (quickLinks) => ({
  type: 'SAVE_QUICK_LINKS',
  payload: quickLinks,
});

export const openSelectedFilter = (filter) => ({
  type: 'OPEN_SELECTED_FILTER',
  payload: filter,
})

export const setAdsVisibleAction = (visible) => ({
  type: 'SET_ADS_VISIBLE',
  payload: visible,
});
