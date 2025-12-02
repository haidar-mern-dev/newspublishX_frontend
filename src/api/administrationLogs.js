import { endPoints } from './endpoints';
import { getApiCallSafe } from './methods';

export const fetchAdministrationLogs = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getAdministrationLogs, params, true, errorHandler);
};

export const fetchAdminUsers = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getUserList, undefined, false, errorHandler);
};

export const fetchLogList = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getLogList, undefined, false, errorHandler);
};
