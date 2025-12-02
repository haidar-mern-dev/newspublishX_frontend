import { endPoints } from './endpoints';
import { getApiCall, postApiCall, putApiCall } from './methods';

export const getPageWidgets = (pageId) => {
  return getApiCall(
    `${endPoints.DigitalBuilder.getPageWidgets}?page_id=${pageId}`
  );
};
