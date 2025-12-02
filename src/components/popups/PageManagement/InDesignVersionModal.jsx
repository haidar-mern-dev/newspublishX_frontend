import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import { CustomButton } from '../../ui';

const InDesignVersionModal = ({ open, handleClose }) => {
  const columns = [
    {
      label: 'User Name',
      key: 'user_name',
      type: 'text',
    },

    {
      label: 'Date',
      key: 'date',
      type: 'text',
    },
    {
      label: 'Version',
      key: 'version',
      type: 'text',
    },
    {
      label: 'Action',
      key: 'action',
      type: 'text',
    },
  ];
  const data = [
    {
      version: '1.0',
      date: '03-03-2022 10:32:21',
      action: 'add_page',
      user_name: 'John Doe',
    },
    {
      version: '2.0',
      date: '03-03-2022 10:29:49',
      action: 'add_page',
      user_name: 'Jane Doe',
    },
  ];

  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title="InDesign Version"
      size={{ maxWidth: 1200 }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Box>
          <TableComponent
            hasAction={false}
            columns={columns}
            data={data}
            hasPagination={false}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <CustomButton size="small" onClick={handleClose}>
            Close
          </CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

InDesignVersionModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
};

export default InDesignVersionModal;
