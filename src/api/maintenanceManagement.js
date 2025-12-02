import { endPoints } from './endpoints';
import { getApiCallSafe, deleteApiCallSafe, postApiCallSafe } from './methods';

export const fetchMaintenanceManagement = async (params, errorHandler = null) => {
  return await getApiCallSafe(
    endPoints.admin.getMaintenanceManagement,
    params,
    true,
    errorHandler
  );
};

export const deleteMaintenanceManagement = async (id, errorHandler = null) => {
  return await deleteApiCallSafe(
    endPoints.admin.deleteMaintenanceManagement,
    { id },
    errorHandler
  );
};

export const runMaintenanceManagementAction = async (id, errorHandler = null) => {
  return await postApiCallSafe( 
    endPoints.admin.runNowMaintenanceManagement,
    {
      id: id,
      run_now: true
    },
    {},
    errorHandler
  );
};

export const reorderMaintenanceManagement = async (order, errorHandler = null) => {
  return await postApiCallSafe(
    endPoints.admin.reorderMaintenanceManagement,
    { maintenances: order },
    {},
    errorHandler
  );
};
