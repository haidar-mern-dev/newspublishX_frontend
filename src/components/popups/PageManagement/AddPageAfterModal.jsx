import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomSelect } from '../../ui';

const AddPageAfterModal = ({ open, handleClose }) => {
  const pagesNumberOptions = [
    {
      label: '1',
      value: 1,
    },
    {
      label: '2',
      value: 2,
    },
  ];
  const sectionOptions = [
    {
      label: 'Section 1',
      value: 1,
    },
    {
      label: 'Section 2',
      value: 2,
    },
  ];
  return (
    <ReusableModal open={open} handleClose={handleClose} title="Add Page After">
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 4,
          }}
        >
          <CustomSelect label="Number of pages" options={pagesNumberOptions} />
          <CustomSelect label="Section" options={sectionOptions} />
        </Box>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <CustomButton size="small" onClick={handleClose}>
            Add New Page
          </CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

AddPageAfterModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
};

export default AddPageAfterModal;
