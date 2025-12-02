import { Box } from '@mui/material';
import { useEffect, useState } from 'react';
import ReusableModal from 'components/common/ReusableModal';
import DynamicForm from 'components/form/DynamicForm';
import fetchData from 'utils/fetchData';

const FindAndReplaceModal = ({ closePopup, openedPopup }) => {
  const [formFiels, setFormFields] = useState([]);

  const functionMap = {
    setFormFields,
  };
  const loadForm = () => {
    const apiConfigs = [
      { url: '/json/findAndReplaceForm.json', action: 'setFormFields' },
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

  const handleSaveAddLink = () => {
    closePopup();
  };

  useEffect(() => {
    loadForm();
  }, []);

  return (
    <>
      <ReusableModal
        open={openedPopup}
        handleClose={closePopup}
        title="Find And Replace"
      >
        <Box className="formPad noPad noBg">
          <DynamicForm
            formFields={formFiels}
            onSave={handleSaveAddLink}
            onCancel={closePopup}
          />
        </Box>
      </ReusableModal>
    </>
  );
};

export default FindAndReplaceModal;
