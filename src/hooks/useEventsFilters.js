import { useState, useMemo } from 'react';

const useEventsFilters = (data, eventCount) => {
  const [activeButton, setActiveButton] = useState('events');
  const [calendarView, setCalendarView] = useState('dayGridMonth');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [selectedDateInFilters, setSelectedDateInFilters] = useState(new Date());

  const btnFilterList = useMemo(() => [
    { 
      label: 'All', 
      id: 'all', 
      count: (eventCount.events || 0) + (eventCount.tasks || 0)
    },
    { label: 'Events', id: 'events', count: eventCount.events || 0 },
    { label: 'My Tasks', id: 'my_tasks', count: eventCount.my_tasks || 0 },
    { label: 'All Tasks', id: 'all_tasks', count: eventCount.tasks || 0 },
    {
      label: 'My Group Tasks',
      id: 'my_group_tasks',
      count: data.my_group_tasks?.length || 0,
    },
  ], [data, eventCount]);

  const handleButtonClick = (buttonId) => {
    setActiveButton(buttonId);
  };

  const changeCalendarView = (value) => {
    setCalendarView(value);
  };

  const toggleFilterDrawer = (open) => {
    setFilterDrawerOpen(open);
  };

  return {
    // State
    activeButton,
    calendarView,
    filterDrawerOpen,
    selectedDateInFilters,
    btnFilterList,
    
    // Actions
    handleButtonClick,
    changeCalendarView,
    toggleFilterDrawer,
    
    // Setters
    setActiveButton,
    setCalendarView,
    setFilterDrawerOpen,
    setSelectedDateInFilters,
  };
};

export default useEventsFilters; 