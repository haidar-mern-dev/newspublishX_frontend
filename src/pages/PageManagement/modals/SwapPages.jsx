import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';

import ReusableModal from '../../../components/common/ReusableModal';
import {
  CustomButton,
  CustomDatePicker,
  CustomSelect,
} from '../../../components/ui';

const SwapPages = ({ isModalOpen, setIsModalOpen }) => {
  const [formData, setFormData] = useState({
    filterName: '',
    type: '',
    privilege: '',
    roles: '',
    users: '',
  });

  const [isSaving, setIsSaving] = useState(false);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      // title={`${isEdit ? "Edit" : "Add"} Story Filters Modal`}
      title="Swap Pages"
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
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <CustomSelect
                  label="First Page Number"
                  name="pages"
                  value={formData.pages}
                  onChange={handleInputChange}
                  options={[
                    { label: '1', value: '1' },
                    { label: '2', value: '2' },
                    { label: '3', value: '3' },
                  ]}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomSelect
                  label="Channel"
                  name="pages"
                  value={formData.pages}
                  onChange={handleInputChange}
                  options={[
                    { label: '1', value: '1 Channel' },
                    { label: '2', value: '2 Channel' },
                    { label: '3', value: '3 Channel' },
                  ]}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomDatePicker
                  label="Issue Date"
                  name="issueDate"
                  value={formData.issueDate}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomSelect
                  label="Second Page Number"
                  name="pages"
                  value={formData.pages}
                  onChange={handleInputChange}
                  options={[
                    { label: '1', value: '1' },
                    { label: '2', value: '2' },
                    { label: '3', value: '3' },
                  ]}
                />
              </Grid>
            </Grid>
            <Box
              className="formActions"
              sx={{
                position: 'sticky',
                bottom: 0,
                backgroundColor: '#fff',
                padding: '5px 0px 24px  0px',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                width: '100%',
              }}
            >
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={() => setIsSaving(false)}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Swap Pages'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

SwapPages.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  // isEdit: PropTypes.bool.isRequired,
};

export default SwapPages;
