import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe } from './methods';

export const getMenuItems = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.menu.listNavigation,
    {},
    false,
    errorHandler
  );
};

export const addStarToMenuItem = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.menu.listNavigationAddStar,
    payload,
    {},
    errorHandler
  );
};

export const getQuickLinkMenu = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.menu.quickLinkMenu,
    {},
    false,
    errorHandler
  );
};

export const getMenuSettings = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getMenuSetting,
    {},
    false,
    errorHandler
  );
};

export const toggleMenuSettings = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.menuSettingAction,
    payload,
    {},
    errorHandler
  );
};

export const getMenuAnalyticsData = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.menu.analyticsData,
    params,
    false,
    errorHandler
  );
};

export const getMenuStatisticsData = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.menu.statisticsData,
    params,
    false,
    errorHandler
  );
};

export const getDashboardAnalyticsData = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.menu.getDashboardData,
    {},
    false,
    errorHandler
  );
};

export const getAvailableMenus = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.pageBuilder.getMenu,
    {},
    false,
    errorHandler
  );
};

export const getMenuData = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.pageBuilder.getMenuData,
    params,
    false,
    errorHandler
  );
}; 