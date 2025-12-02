import { endPoints } from "./endpoints";
import { getApiCall, postApiCallSafe, deleteApiCallSafe } from "./methods";


export const getFileListing = async (params) => {
  const response = await getApiCall(endPoints.DigitalBuilder.getFileManagerData, params, null);
  return response;
};

export const createDirectory = async (params) => {
  const response = await postApiCallSafe(endPoints.DigitalBuilder.createDirectory, params, null);
  return response;
};

export const deleteFileOrFolder = async (params) => {
  const response = await deleteApiCallSafe(endPoints.DigitalBuilder.deleteFile, params, null);
  return response;
};

export const renameFileOrFolder = async (params) => {
  const response = await postApiCallSafe(endPoints.DigitalBuilder.renameFile, params, null);
  return response;
};