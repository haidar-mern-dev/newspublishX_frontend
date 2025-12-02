import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import { getStoryTypes } from '../../../api/admin';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomInput } from '../../ui';

const RateCardFormModal = ({
  open,
  onClose,
  formData,
  onInputChange,
  onSave,
  isEdit,
}) => {
  const [storyTypes, setStoryTypes] = useState([]);

  const getStoryTypesList = async () => {
    const params = {
      rate_card_id: isEdit ? formData.id : null,
    };

    try {
      const response = await getStoryTypes(params);
      const storyTypesData = response?.data || [];
      setStoryTypes(storyTypesData);
    } catch (error) {
      console.log(error);
    }
  };

  const handlePriceChange = (storyTypeId, value) => {
    const updatedStoryTypes = storyTypes.map(item => 
      item.id === storyTypeId ? { ...item, price: value } : item
    );
    setStoryTypes(updatedStoryTypes);
  };

  useEffect(() => {
    if (open) {
      getStoryTypesList();
    }

    return () => {
      setStoryTypes([]);
    }
  }, [open, isEdit]);

  const handleSave = () => {
    const storyTypesWithPrices = storyTypes.map(storyType => ({
      id: storyType.id,
      price: storyType.price || '0'
    }));
    onSave(storyTypesWithPrices);
  };

  return (
    <ReusableModal
      open={open}
      title={isEdit ? 'Edit Rate Card' : 'Add Rate Card'}
      handleClose={onClose}
    >
      <Box
        sx={{
          display: 'flex',
          marginTop: '0 -6px 0 ',
          width: '100%',
          flexWrap: 'wrap',
        }}
      >
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            id="name"
            label="Name"
            name="name"
            required={true}
            value={formData.name}
            onChange={onInputChange}
          />
        </Box>
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            id="description"
            label="Description"
            name="description"
            required={true}
            value={formData.description}
            onChange={onInputChange}
          />
        </Box>
        
        {storyTypes.map((storyType) => (
          <Box key={storyType.id} sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 3, width: '100%' }}>
            <CustomInput 
              value={storyType.name} 
              disabled={true} 
              label="Story Type" 
            />
            <CustomInput
              id={`price-${storyType.id}`}
              label="Price"
              name={`price-${storyType.id}`}
              required={true}
              type="number"
              value={storyType.price || '0'}
              onChange={(e) => handlePriceChange(storyType.id, e.target.value)}
            />
          </Box>
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
        <CustomButton
          variant="contained"
          color="primary"
          size="medium"
          onClick={handleSave}
        >
          Save
        </CustomButton>
      </Box>
    </ReusableModal>
  );
};

RateCardFormModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  formData: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    id: PropTypes.number,
  }).isRequired,
  onInputChange: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
};

export default RateCardFormModal;
