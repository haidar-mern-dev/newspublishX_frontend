import { endPoints } from './endpoints';
import { getApiCallSafe, putApiCallSafe } from './methods';

export const fetchManageFiltersPrivilege = async (payload, errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getManageFiltersPrivilege, payload, true, errorHandler);
};

export const updateManageFiltersPrivilege = async (payload, errorHandler = null) => {
  return await putApiCallSafe(endPoints.admin.updateManageFiltersPrivilege, payload, errorHandler);
};

export const fetchUserList = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getUserList, undefined, false, errorHandler);
};

export const fetchRolesList = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getRoles, undefined, false, errorHandler);
};

export const fetchManageFiltersPrivilegeList = async (errorHandler = null) => {
  return await getApiCallSafe(
    endPoints.admin.getManageFiltersPrivilegeList,
    { access_type: "PUBLIC" },
    false,
    errorHandler
  );
};
