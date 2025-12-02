import { Box, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';

import ReusableModal from '../../../components/common/ReusableModal';
import TableComponent from '../../../components/common/TableComponent';

const PageDeadline = ({ isModalOpen, setIsModalOpen }) => {
  const columns = [
    {
      label: 'columns 1',
      key: 'name',
      render: (value) => value?.name || 'N/A',
    },
    {
      label: 'columns 2',
      key: 'domain',
      type: 'text',
      render: (value) => value?.domain || 'N/A',
    },
    {
      label: 'columns 3',
      key: 'host',
      render: (value) => value?.host || 'N/A',
    },

    {
      label: 'columns 4',
      key: 'port',
      render: (value) => value?.port || 'N/A',
    },
  ];

  const dummyData = [
    {
      name: 'Server 1',
      domain: 'example.com',
      host: 'localhost',
      port: 8080,
    },
    {
      name: 'Server 2',
      domain: 'sub.example.com',
      host: '192.168.1.100',
      port: 8081,
    },
    {
      name: 'Server 3',
      domain: 'test.example.com',
      host: 'server3.example.com',
      port: 8082,
    },
    {
      name: 'Server 4',
      domain: 'dev.example.com',
      host: 'localhost',
      port: 8083,
    },
    {
      name: 'Server 5',
      domain: 'prod.example.com',
      host: 'server5.example.com',
      port: 8084,
    },
  ];

  const isSaving = false;

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title="Page Deadline"
    >
      <Box className="formPad noPad">
        {isSaving ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box sx={{ mb: 3 }}>
            <p>
              Empty popup in old system with &apos;no page plan is set&apos;
              message
            </p>
            <TableComponent
              columns={columns}
              data={dummyData}
              hasAction={false}
              hasCheckbox={false}
            />
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

PageDeadline.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  // isEdit: PropTypes.bool.isRequired,
};

export default PageDeadline;
