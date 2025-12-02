import { endPoints } from './endpoints';
import { getApiCallSafe, putApiCallSafe } from './methods';

/**
 * Fetch list of sync configuration servers
 * @returns {Promise<Object>} Response with server list
 */
export const fetchSyncConfigurationServers = async () => {
  return await getApiCallSafe(
    endPoints.admin.getSyncConfigurationsServerList
  );
};

/**
 * Fetch sync configuration actions for a specific server
 * @param {string} configurationId - The configuration ID
 * @returns {Promise<Object>} Response with actions list
 */
export const fetchSyncConfigurationActions = async (configurationId) => {
  return await getApiCallSafe(
    endPoints.admin.getSyncConfigurations,
    { configuration_id: configurationId }
  );
};

export const updateSyncConfigurationActions = async (actions) => {
  const payload = actions.map(({ id, enabled }) => ({
    action_id: id,
    enabled: enabled ? true : false
  }));

  return await putApiCallSafe(
    endPoints.admin.updateSyncConfigurations,
    { actions: payload }
  );
}; 