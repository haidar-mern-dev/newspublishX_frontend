import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe } from './methods';

import { getSection, getPublication } from './stories';
import { getStoryStatusOptions } from './storyStatus';

export const fetchAuthorsProductivity = async (payload, errorHandler = null) => {
  return await postApiCallSafe(endPoints.reports.authorsProductivity, payload, {}, errorHandler);
};

export const fetchQuizzesReports = async (payload, errorHandler = null) => {
  const apiPayload = {
    channel_id: payload.channel_id || payload.channel,
    from_date: payload.from_date || payload.startDate,
    to_date: payload.to_date || payload.endDate,
    section_ids: payload.section_ids || payload.section_id,
    status_ids: payload.status_ids || payload.status_id,
  };
  
  const response = await postApiCallSafe(endPoints.reports.quizzesReports, apiPayload, {}, errorHandler);
  
  // Transform API response to match the expected format in QuizzesReports component
  if (response.success && response.data) {
    // Map the API response to the expected format
    const transformedData = response.data.report_data.map(publication => {
      return {
        heading: publication.publication.PUB_NAME,
        rows: publication.data.map(sectionData => {
          // Create an object for each section with all statuses
          const rowData = {
            section: sectionData.section.name,
            total: sectionData.total.toString()
          };
          
          // Map each status ID to its corresponding property
          if (response.data.statuses) {
            response.data.statuses.forEach(status => {
              const statusId = status.STA_ID.toString();
              const statusKey = status.STA_NAME.toLowerCase().replace(/\s+/g, '_');
              rowData[statusKey] = sectionData.counts[statusId] ? sectionData.counts[statusId].toString() : '0';
            });
          }
          
          return rowData;
        })
      };
    });
    
    return { 
      ...response, 
      data: transformedData 
    };
  }
  
  return response;
};


export const getReportChannels = getPublication;
export const getReportSections = getSection;
export const getReportStatuses = getStoryStatusOptions;


export const fetchArchiveNewsReport = async (payload, errorHandler = null) => {
  const apiPayload = {
    from_date: payload.from_date,
    to_date: payload.to_date,
    user_ids: payload.user_ids || [],
  };

  return await postApiCallSafe(endPoints.reports.archiveNewsReport, apiPayload, {}, errorHandler);
};

export const getUsersByGroup = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.user.getUserByGroup, {}, false, errorHandler);
};