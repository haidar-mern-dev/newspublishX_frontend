import { Box } from '@mui/material';
import { useEffect, useState } from 'react';
import ReusableModal from 'components/common/ReusableModal';
import DynamicForm from 'components/form/DynamicForm';
import fetchData from 'utils/fetchData';

const SearchModal = ({ closePopup, openedPopup }) => {
  const [formFiels, setFormFields] = useState([]);
  const [openModals, setOpenModals] = useState([]);
  const functionMap = {
    setFormFields,
  };
  const loadForm = () => {
    const apiConfigs = [
      { url: '/json/searchForm.json', action: 'setFormFields' },
      // Add more configurations as needed
    ];

    fetchData(apiConfigs)
      .then((response) => {
        response.forEach(({ action, data }) => {
          const functionToCall = functionMap[action];
          if (functionToCall) {
            functionToCall(data); // Call the function
          } else {
            console.warn(`Function ${action} not found`);
          }
        });
      })
      .catch((error) => {
        console.error('An error occurred while fetching data:', error);
      });
  };

  const closeModal = (modalId) => {
    setOpenModals(openModals.filter((modal) => modal !== modalId));
  };

  const handleSaveAddLink = () => {
    closeModal('add_link');
  };

  useEffect(() => {
    loadForm();
  }, []);

  return (
    <>
      <ReusableModal
        open={openedPopup('search_modal')}
        handleClose={() => closePopup('search_modal')}
        title="Search"
      >
        <Box className="formPad noPad noBg">
          <DynamicForm
            formFields={formFiels}
            onSave={handleSaveAddLink}
            onCancel={() => closeModal('add_link')}
          />
        </Box>
      </ReusableModal>
    </>
  );
};

export default SearchModal;
