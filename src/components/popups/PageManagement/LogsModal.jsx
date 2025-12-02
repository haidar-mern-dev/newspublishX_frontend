import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import { CustomButton } from '../../ui';

const LogsModal = ({ open, handleClose }) => {
  const columns = [
    {
      label: 'Role',
      key: 'role',
      type: 'text',
    },
    {
      label: 'date',
      key: 'date',
      type: 'text',
    },
    {
      label: 'action',
      key: 'action',
      type: 'text',
    },
    {
      label: 'status',
      key: 'status',
      type: 'text',
    },
    {
      label: 'description',
      key: 'description',
      type: 'text',
    },
  ];
  const data = [
    {
      role: 'web department web department',
      date: '03-03-2022 10:32:21',
      action: 'Checkedout template File',
      status: 'No Status',
      description: 'Checkedout template File',
    },
    {
      role: 'web department web department',
      date: '03-03-2022 10:29:49',
      action: 'add_page',
      status: 'No Status',
      description: 'add page with page number 3 and of related page 3',
    },
  ];

  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title="Page Monitoring Logs"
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

LogsModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
};

export default LogsModal;
