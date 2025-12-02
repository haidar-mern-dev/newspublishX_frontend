import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import {
  allEvents,
  getEvents,
  getAllTasks,
  getMyTasks,
  getMyGroupTasks,
  getEventCount,
} from '../api/stories';
import palette from '../theme/palette';

export const useEventsData = () => {
  const [data, setData] = useState({
    all: [],
    events: [],
    my_tasks: [],
    all_tasks: [],
    my_group_tasks: [],
  });

  const [hasFetched, setHasFetched] = useState({
    all: false,
    events: false,
    my_tasks: false,
    all_tasks: false,
    my_group_tasks: false,
  });

  const [eventCount, setEventCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const fetchEventCount = useCallback(async () => {
    try {
      const res = await getEventCount();
      if (res?.success) {
        setEventCount(res?.data);
      }
    } catch (error) {
      console.error('Error fetching event count:', error);
    }
  }, []);

  const mapEventData = useCallback((item) => ({
    title: item.event_name,
    start: item.event_start_date,
    end: item.event_end_date,
    color: item.color || palette.primary[700],
    icon: '✅',
    type: 'event',
    ...item,
  }), []);

  const mapTaskData = useCallback((item) => ({
    title: item.at_name,
    start: item.at_start_date,
    end: item.at_end_date || item.at_start_date,
    description: item.at_description,
    icon: '📋',
    type: 'task',
    ...item,
  }), []);

  const mapMyTaskData = useCallback((item) => ({
    title: item.at_name,
    start: item.at_start_date,
    description: item.at_description,
    end: item.at_end_date || item.start_date,
    icon: '📝',
    type: 'task',
    ...item,
  }), []);

  const mapGroupTaskData = useCallback((item) => ({
    title: item.at_name,
    start: item.at_start_date,
    description: item.at_description,
    end: item.at_end_date || item.at_start_date,
    icon: '👥',
    type: 'task',
    publication: item.at_publication ? {
      id: item.at_publication.PUB_ID,
      name: item.at_publication.PUB_NAME
    } : null,
    section: item.at_section ? {
      id: item.at_section.SEC_ID,
      name: item.at_section.SEC_NAME
    } : null,
    assignedTo: item.at_assignedto ? {
      id: item.at_assignedto.USERID,
      name: item.at_assignedto.USERNAME
    } : null,
    status: item.at_status,
    ...item,
  }), []);

  const fetchData = useCallback(async (dataType, force = false) => {
    if (!hasFetched[dataType] || force) {
      setHasFetched(prev => ({ ...prev, [dataType]: true }));
      setIsLoading(true);

      try {
        switch (dataType) {
          case 'all': {
            const res = await allEvents();
            if (res?.success && Array.isArray(res?.data)) {
              const mappedEvents = res.data.map(mapEventData);
              setData(prev => ({ ...prev, all: mappedEvents }));
            } else {
              console.error('Error fetching all events:', res?.message);
            }
            break;
          }

          case 'events': {
            const res = await getEvents({
              all_events: true,
              current_page: 1,
              per_page: 100,
            });
            if (res?.success && Array.isArray(res?.data)) {
              const mappedEvents = res.data.map(mapEventData);
              setData(prev => ({ ...prev, events: mappedEvents }));
            } else {
              console.error('Error fetching events:', res?.message);
            }
            break;
          }

          case 'all_tasks': {
            const res = await getAllTasks();
            if (res?.success && Array.isArray(res?.data)) {
              const mappedTasks = res.data.map(mapTaskData);
              setData(prev => ({ ...prev, all_tasks: mappedTasks }));
            } else {
              console.error('Error fetching all tasks:', res?.message);
            }
            break;
          }

          case 'my_tasks': {
            const res = await getMyTasks();
            if (res?.success && Array.isArray(res?.data)) {
              const mappedMyTasks = res.data.map(mapMyTaskData);
              setData(prev => ({ ...prev, my_tasks: mappedMyTasks }));
            } else {
              console.error('Error fetching my tasks:', res?.message);
            }
            break;
          }

          case 'my_group_tasks': {
            const res = await getMyGroupTasks();
            if (res?.success && Array.isArray(res?.data)) {
              const mappedGroupTasks = res.data.map(mapGroupTaskData);
              setData(prev => ({ ...prev, my_group_tasks: mappedGroupTasks }));
            } else {
              console.error('Error fetching my group tasks:', res?.message);
            }
            break;
          }

          default:
            break;
        }
      } catch (error) {
        console.error(`Error fetching ${dataType}:`, error);
        toast.error(`Failed to fetch ${dataType.replace('_', ' ')}`);
      } finally {
        setIsLoading(false);
      }
    }
  }, [hasFetched, mapEventData, mapTaskData, mapMyTaskData, mapGroupTaskData]);

  const refreshData = useCallback(async (dataTypes) => {
    const typesToRefresh = Array.isArray(dataTypes) ? dataTypes : [dataTypes];
    await Promise.all(typesToRefresh.map(type => fetchData(type, true)));
  }, [fetchData]);

  return {
    data,
    eventCount,
    isLoading,
    fetchData,
    refreshData,
    fetchEventCount,
  };
}; 