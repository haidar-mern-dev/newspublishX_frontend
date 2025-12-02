import { Box, CircularProgress, Tab, Tabs } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';

import ReusableModal from '../../../../components/common/ReusableModal';

import AuthorModal from './AuthorModal';
import BankInfo from './BankInfo';
import Contracts from './Contracts';

const AddEditModal = ({ isModalOpen, setIsModalOpen, isEdit }) => {
  const isSaving = false;
  const [value, setValue] = useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }

  CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => {
        setIsModalOpen(false);
        setValue(0);
      }}
      title={isEdit ? 'Edit Author' : 'Add New Author'}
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
          <>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
              >
                <Tab label="Author" />
                <Tab label="Bank Info" />
                <Tab label="Contracts" />
              </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
              <AuthorModal setIsModalOpen={setIsModalOpen} />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <BankInfo setIsModalOpen={setIsModalOpen} />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
              <Contracts />
            </CustomTabPanel>
          </>
        )}
      </Box>
    </ReusableModal>
  );
};

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
};

export default AddEditModal;
