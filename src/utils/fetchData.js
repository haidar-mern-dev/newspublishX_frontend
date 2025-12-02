import api from './api'; // replace with your actual API service

const fetchData = async (apiConfigs) => {
  const actionMap = {
    setFields: () => {
      /* Handle fields data */
    },
    setFilters: () => {
      /* Handle filters data */
    },
    setNewsData: () => {
      /* Handle newsData */
    },
    setDrawerFormFields: () => {
      /* Handle drawerFormFields data */
    },
    setListData: () => {
      /* Handle listData */
    },
    setMediaModalItem: () => {
      /* Handle listData */
    },
    setCreateAdFormFields: () => {
      /* Handle createAdFormFields */
    },
    // Add more mappings as needed
  };

  const fetchApiData = async ({ url, action, actionName, options }) => {
    try {
      const response = await api.helpers.getApi(url, options);
      if (options && options.returnObject) {
        return {
          actionName,
          action,
          data: response.data[options.returnObject],
        };
      }
      return { actionName, action, data: response.data };
    } catch (error) {
      console.error(`Error fetching ${url}:`, error);
      return null;
    }
  };

  const results = await Promise.all(apiConfigs.map(fetchApiData));
  results.forEach((result) => {
    if (result) {
      const actionFn = actionMap[result.action];
      if (actionFn) {
        actionFn(result.data);
      } else {
        console.warn(`Unknown action: ${result.action}`);
      }
    }
  });
  return results;
};

export default fetchData;
