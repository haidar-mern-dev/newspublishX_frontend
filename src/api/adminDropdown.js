import { endPoints } from './endpoints';
import { getApiCallSafe } from './methods';

export const fetchAdminChannelsList = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getAdminChannelsList, undefined, false, errorHandler);
};

export const fetchAdminOrganizationalList = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getAdminOrganizationalList, undefined, false, errorHandler);
};
