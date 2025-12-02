import { useSearchParams } from 'react-router-dom';

const useEventsUrlState = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const addEventPopup = searchParams.get('addEventModalState') === 'open';
  
  const handleAddEventModal = (open) => {
    if (open) {
      searchParams.set('addEventModalState', 'open');
    } else {
      searchParams.delete('addEventModalState');
    }
    setSearchParams(searchParams);
  };

  return {
    addEventPopup,
    handleAddEventModal,
  };
};

export default useEventsUrlState; 