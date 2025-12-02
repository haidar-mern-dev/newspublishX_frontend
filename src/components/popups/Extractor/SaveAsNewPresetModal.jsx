import { Box, Grid } from '@mui/material';
import { useState } from 'react';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const SaveAsNewPresetModal = ({ open, handleClose }) => {
  const [publication, setPublication] = useState([]);

  const options = [
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];

  return (
    <>
      <ReusableModal open={open} handleClose={handleClose} title="Save As New Preset">
        <Box className="noBg">
          <Grid container spacing={6}>
            <Grid item xs={12} sm={12} md={12}>
              <UiComponents.CustomSelect
                label="Channel"
                size='large'
                value={publication}
                onChange={(event) => setPublication(event.target.value)}
                options={options}
              />
            </Grid>
          </Grid>

          <Box mt={7} display="flex" justifyContent="space-between" gap={5}>
            <UiComponents.CustomButton
              variant="outlined"
              size="large"
              color="primary"
              onClick={handleClose}
            >
              Close
            </UiComponents.CustomButton>
            <UiComponents.CustomButton
              variant="contained"
              size="large"
              color="primary"
            >
              Save
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

export default SaveAsNewPresetModal;
