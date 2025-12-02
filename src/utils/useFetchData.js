import { useCallback, useMemo, useState } from 'react';
import api from './api'; // replace with your actual API service

const useFetchData = () => {
  const [fields, setFields] = useState([]);
  const [filters, setFilters] = useState([]);
  const [newsData, setNewsData] = useState([]);
  const [listData, setListData] = useState([]);
  const [drawerFormFields, setDrawerFormFields] = useState([]);

  const actionMap = useMemo(
    () => ({
      setFields,
      setFilters,
      setNewsData,
      setDrawerFormFields,
      setListData,
      // Add more mappings as needed
    }),
    []
  );

  const fetchData = useCallback(
    (apiConfigs) => {
      const fetchApiData = async ({ url, action }) => {
        try {
          const response = await api.helpers.getApi(url);
          return { action, data: response.data };
        } catch (error) {
          console.error(`Error fetching ${url}:`, error);
          return null;
        }
      };

      return Promise.all(apiConfigs.map(fetchApiData)).then((results) => {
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
      });
    },
    [actionMap]
  );

  return { fetchData, fields, filters, newsData, drawerFormFields, listData };
};

export default useFetchData;
