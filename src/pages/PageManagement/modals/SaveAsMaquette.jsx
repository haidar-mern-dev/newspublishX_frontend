import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';

import ReusableModal from '../../../components/common/ReusableModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
} from '../../../components/ui';

const SaveAsMaquette = ({ isModalOpen, setIsModalOpen }) => {
  const [formData, setFormData] = useState({
    maquetteName: '',
    savePageName: false,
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
      title="Save As Maquette"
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
                <CustomInput
                  label="Maquette Name"
                  name="maquetteName"
                  value={formData.maquetteName}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={6} sx={{ marginTop: '28px' }}>
                <CustomCheckbox
                  label="Save Page Name"
                  name="savePageName"
                  value={formData.savePageName}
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
                  'Save as Maquette'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

SaveAsMaquette.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  // isEdit: PropTypes.bool.isRequired,
};

export default SaveAsMaquette;
