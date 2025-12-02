export const switchListType = (filter) => {
  const breadcrumbs = [
    {
      label: filter?.type
        ? filter?.type?.charAt(0).toUpperCase() + filter?.type?.slice(1)
        : '',
      to: '',
    },
    { label: filter?.title, to: `` },
  ];

  return {
    type: 'SWITCH_LIST_TYPE',
    payload: { ...filter, breadcrumbs },
  };
};

export const setPageTitle = (pageTitle) => ({
  type: 'SET_PAGE_TITLE',
  payload: pageTitle,
});
export const setAdvancedFilters = (hasAdvancedFilters) => ({
  type: 'SET_ADVANCED_FILTERS',
  payload: hasAdvancedFilters,
});
export const setActiveFilterId = (activeFilterId) => ({
  type: 'SET_ACTIVE_FILTER_ID',
  payload: activeFilterId,
});
export const toggleSidePanel = () => ({
  type: 'TOGGLE_SIDE_PANEL',
});
export const openSidePanel = () => ({
  type: 'OPEN_SIDE_PANEL',
});
export const closeSidePanel = () => ({
  type: 'CLOSE_SIDE_PANEL',
});
export const toggleInfoModal = () => ({
  type: 'TOGGLE_INFO_MODAL',
});
export const closeInfoModal = () => ({
  type: 'CLOSE_INFO_MODAL',
});
export const openInfoModal = () => ({
  type: 'OPEN_INFO_MODAL',
});
export const refreshFilters = () => ({
  type: 'REFRESH_FILTERS',
});
