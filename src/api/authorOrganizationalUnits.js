import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe, putApiCallSafe, deleteApiCallSafe } from './methods';

export const fetchAuthorOrganizationalUnits = async (params, errorHandler = null) => {
  return await getApiCallSafe(
    endPoints.admin.getAuthorOrganizationalList,
    params,
    true,
    errorHandler
  );
};

export const addAuthorOrganizationalUnit = async (payload, errorHandler = null) => {
  return await postApiCallSafe(
    endPoints.admin.addAuthorOrganizationalUnit,
    payload,
    {},
    errorHandler
  );
};

export const updateAuthorOrganizationalUnit = async (payload, errorHandler = null) => {
  return await putApiCallSafe(
    endPoints.admin.updateAuthorOrganizationalUnit,
    payload,
    errorHandler
  );
};

export const deleteAuthorOrganizationalUnit = async (id, errorHandler = null) => {
  return await deleteApiCallSafe(
    endPoints.admin.deleteAuthorOrganizationalUnit,
    { id },
    errorHandler
  );
};
