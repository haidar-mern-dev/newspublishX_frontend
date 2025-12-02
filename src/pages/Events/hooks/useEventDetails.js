import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import {
  showEventDetails,
  getEventRelatedTasks,
  getEventRelatedArticles,
} from '../../../api/stories';

export const useEventDetails = (eventId) => {
  const [eventData, setEventData] = useState(null);
  const [tableData, setTableData] = useState();
  const [tableDataArticle, setTableDataArticle] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const fetchEventDetails = async () => {
    try {
      setIsLoading(true);
      const response = await showEventDetails({ id: eventId });
      if (response?.success) {
        const data = response?.data;

        const formattedStartDate = dayjs(data?.startDate).format(
          'YYYY-MM-DD HH:mm'
        );
        const formattedEndDate = dayjs(data?.endDate).format(
          'YYYY-MM-DD HH:mm'
        );

        setEventData({
          ...data,
          startDate: formattedStartDate,
          endDate: formattedEndDate,
        });
      }
    } catch (error) {
      console.error('Error fetching event details:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEventRelatedTasks = async () => {
    try {
      setIsLoading(true);
      const response = await getEventRelatedTasks({ event_id: eventId });
      if (response?.success) {
        const data = response?.data;
        setTableData(data);
      }
    } catch (error) {
      console.error('Error fetching event tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEventRelatedArticles = async () => {
    try {
      const response = await getEventRelatedArticles({ event_id: eventId });
      if (response?.success) {
        const data = response?.data;
        setTableDataArticle(data);
      }
    } catch (error) {
      console.error('Error fetching event related articles:', error);
    }
  };

  const refetchData = async () => {
    if (eventId) {
      await Promise.all([
        fetchEventDetails(),
        fetchEventRelatedTasks(),
        fetchEventRelatedArticles(),
      ]);
    }
  };

  useEffect(() => {
    if (eventId) {
      refetchData();
    }
  }, [eventId]);

  return {
    eventData,
    tableData,
    tableDataArticle,
    isLoading,
    refetchData,
    fetchEventRelatedArticles,
  };
}; 