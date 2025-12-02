export const saveState = (state) => ({
  type: 'SAVE_STATE',
  payload: state,
});
export const setEditingComponent = (component) => ({
  type: 'SET_EDITING_COMPONENT',
  payload: component,
});

export const setSelectedChannel = (channelId) => ({
  type: 'SET_SELECTED_CHANNEL',
  payload: channelId,
});

export const setChannels = (channels) => ({
  type: 'SET_CHANNELS',
  payload: channels,
});
export const setSelectedPage = (page) => ({
  type: 'SET_SELECTED_PAGE',
  payload: page,
});

export const setShowPageLayout = (value) => ({
  type: 'SET_SHOW_PAGE_LAYOUT',
  payload: value,
});

export const setComponentVisibility = (componentId, isVisible) => ({
  type: 'SET_COMPONENT_VISIBILITY',
  payload: { componentId, isVisible },
});

export const setComponentData = (componentId, data) => ({
  type: 'SET_COMPONENT_DATA',
  payload: { componentId, data },
});

export const setMultipleComponentsVisibility = (components) => ({
  type: 'SET_MULTIPLE_COMPONENT_VISIBILITIES',
  payload: components,
});

export const setSelectedStories = (stories) => ({
  type: 'SET_SELECTED_STORIES',
  payload: stories,
});
