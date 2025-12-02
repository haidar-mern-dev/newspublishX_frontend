import { Box, Divider, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import PrepareStoryDynamicForm from '../dynamicForm/PrepareStoryDyanmicForm';
import { CustomButton } from '../ui';
import CustomFieldsModal from './CustomFieldsModal';

const PrepareStoryFormCustomFields = ({
  styles,
  categoriesFormData,
  editorData,
  channelId,
}) => {
  const [showCustomFieldsModal, setShowCustomFieldsModal] = useState(false);
  const handleFormSubmit = (values) => {
    console.log('Form submitted with values:', values);
    // Handle form submission here
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" fontWeight={700} component="h4" sx={{ mb: '4px' }}>
          Custom Fields
        </Typography>
        <CustomButton size="large" onClick={() => console.log('Add Custom Field')} variant="text" color="primary">
          See more
        </CustomButton>
      </Box>

      <Divider />
      <Box sx={{ mt: '20px' }}>
        <PrepareStoryDynamicForm
          styles={styles}
          data={categoriesFormData}
          onSubmit={handleFormSubmit}
          editorData={editorData}
          channelId={channelId}
        />
      </Box>
      {showCustomFieldsModal &&
        <CustomFieldsModal isModalOpen={showCustomFieldsModal} setIsModalOpen={setShowCustomFieldsModal} isEdit={false} />
      }
    </Box>
  );
};

PrepareStoryFormCustomFields.propTypes = {
  styles: PropTypes.object.isRequired,
  categoriesFormData: PropTypes.array.isRequired,
  editorData: PropTypes.object,
  channelId: PropTypes.object,
};

export default PrepareStoryFormCustomFields;
