import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect,
} from '../../ui';

const AddSectionModal = ({ open, handleClose }) => {
  return (
    <ReusableModal handleClose={handleClose} open={open} title="Add Section">
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr, 1fr', gap: 8 }}>
        <CustomInput label="Name" required={true} />
        <CustomSelect
          label="Link To Page"
          required={true}
          options={[
            { label: 'Page1', value: 'page1' },
            { label: 'Page2', value: 'page2' },
            { label: 'Page3', value: 'page3' },
          ]}
        />
        <Box>
          <CustomCheckbox label="Open in new tab" required={true} />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <CustomButton>Add to menu</CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

AddSectionModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
};

export default AddSectionModal;
