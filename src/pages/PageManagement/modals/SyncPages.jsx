import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';

import ReusableModal from '../../../components/common/ReusableModal';
import { CustomButton, CustomSelect } from '../../../components/ui';

const SyncPages = ({ isModalOpen, setIsModalOpen }) => {
  const [formData, setFormData] = useState({
    syncTo: '',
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
      title="Sync Pages"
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
              <Grid item xs={12}>
                <CustomSelect
                  label="Sync To"
                  name="syncTo"
                  value={formData.syncTo}
                  onChange={handleInputChange}
                  options={[
                    { label: '1', value: '1 syncTo' },
                    { label: '2', value: '2 syncTo' },
                    { label: '3', value: '3 syncTo' },
                  ]}
                  placeholder="Select One"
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
                  'Sync'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

SyncPages.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  // isEdit: PropTypes.bool.isRequired,
};

export default SyncPages;
