import { endPoints } from './endpoints';
import { getApiCall } from './methods';

export const fetchAdfsHosts = async (params, errorHandler= null) => {
  return await getApiCall(
    endPoints.admin.getAdfsHosts,
    params,
    true,
    errorHandler
  );
};
