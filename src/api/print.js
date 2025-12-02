import { getApiCall } from "./methods";
import { endPoints } from "./endpoints";

export const getAdsCategoriesList = () => {
  return getApiCall(endPoints.print.getAdsCategoriesList);
};

export const getAdsSearchList = (params) => {
  return getApiCall(endPoints.print.getAdsSearchList, params, true);
};

export const getAdsClientList = () => {
  return getApiCall(endPoints.print.getAdsClientList);
};

export const getAdsPublicationList = () => {
  return getApiCall(endPoints.storiesPrepare.publications);
};


export const getAdsPageList = () => {
  return getApiCall(endPoints.stories.getPageNumbers);
};