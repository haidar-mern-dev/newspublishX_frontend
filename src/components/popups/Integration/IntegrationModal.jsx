import { Box, Typography } from '@mui/material';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const IntegrationPopup = ({ open, handleClose, data }) => {
  return (
    <ReusableModal open={open} handleClose={handleClose} title="App Name">
      <Box className="noBg">
        <Box>
          <Typography
            variant="body2"
            sx={{
              letterSpacing: '-0.25px',
            }}
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s
          </Typography>
        </Box>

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
            color={data.status === 'deactivate' ? 'error' : 'primary'}
            size="large"
            onClick={() => {}}
          >
            {data.status === 'deactivate' ? 'Deactivate' : 'Activate'}
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

export default IntegrationPopup;
