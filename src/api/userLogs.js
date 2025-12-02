import { endPoints } from './endpoints';
import { getApiCallSafe } from './methods';

export const fetchUserLogs = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getUserLogs, params, true, errorHandler);
};

export const fetchUserLogList = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getUserLogList, undefined, false, errorHandler);
};

export const fetchUsers = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getUserList, undefined, false, errorHandler);
};

export const fetchRoles = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getRoles, undefined, false, errorHandler);
};
