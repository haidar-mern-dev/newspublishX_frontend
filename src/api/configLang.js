import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe, putApiCallSafe } from './methods';

export const fetchConfigData = async (search = '', selectedCategory, errorHandler = null) => {
  const params = {};
  if (search) {
    params.search = search;
  }
  if (selectedCategory?.value) {
    params.category = selectedCategory?.label;
  }
  if (!search && !selectedCategory?.value) {
    params.validate_values = true;
  }
  return await getApiCallSafe(
    endPoints.admin.getConfigurationsCategories,
    params,
    true,
    errorHandler
  );
};

export const fetchCategoriesDropdownList = async (errorHandler = null) => {
  return await getApiCallSafe(
    endPoints.admin.getConfigurationsCategoriesDropdownList,
    {},
    true,
    errorHandler
  );
};

export const putConfig = async (arr_index, value, errorHandler = null) => {
  return await putApiCallSafe(
    endPoints.admin.updateConfigValue,
    {
      index: arr_index,
      value,
    },
    errorHandler,
    {}
  );
};

export const postSyncConfig = async (errorHandler = null) => {
  return await postApiCallSafe(endPoints.admin.syncConfiguration, {}, {}, errorHandler);
};

export const postGenerateConfig = async (errorHandler = null) => {
  return await postApiCallSafe(endPoints.admin.generateConfiguration, {}, {}, errorHandler);
};
