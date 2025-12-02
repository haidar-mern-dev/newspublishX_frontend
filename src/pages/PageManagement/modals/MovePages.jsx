import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';

import ReusableModal from '../../../components/common/ReusableModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomSelect,
} from '../../../components/ui';
import { useContent } from '../../../utils/contentManager';

const MovePages = ({ isModalOpen, setIsModalOpen }) => {
  const content = useContent();
  const [formData, setFormData] = useState({
    fromPage: '',
    toPage: '',
    atTheEndOfPlan: false,
    afterPageNumber: false,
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
      title={content.pages.pageManagement.movePages()}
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
                  label="From Page"
                  name="fromPage"
                  value={formData.fromPage}
                  onChange={handleInputChange}
                  options={[
                    { label: '1', value: '1' },
                    { label: '2', value: '2' },
                    { label: '3', value: '3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={6}>
                <CustomSelect
                  label="To Page"
                  name="toPage"
                  value={formData.toPage}
                  onChange={handleInputChange}
                  options={[
                    { label: '1', value: '1' },
                    { label: '2', value: '2' },
                    { label: '3', value: '3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={6}>
                <CustomCheckbox
                  label={'Move at the end of plan'}
                  name="atTheEndOfPlan"
                  value={formData.atTheEndOfPlan}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomCheckbox
                  label={'After Page Number'}
                  name="afterPageNumber"
                  value={formData.afterPageNumber}
                  onChange={handleInputChange}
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
                  'Move Page'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

MovePages.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  // isEdit: PropTypes.bool.isRequired,
};

export default MovePages;
