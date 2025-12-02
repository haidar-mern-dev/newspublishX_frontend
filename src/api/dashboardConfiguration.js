import { endPoints } from './endpoints';
import { getApiCallSafe, deleteApiCallSafe } from './methods';

export const fetchDashboardConfiguration = async (params) => {
  return await getApiCallSafe(
    endPoints.admin.getDashboardConfiguration,
    params,
    true
  );
};

export const deleteDashboardConfiguration = async (id) => {
  return await deleteApiCallSafe(
    endPoints.admin.deleteDashboardConfiguration,
    { id }
  );
}; 