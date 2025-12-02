import { Box, Typography } from '@mui/material';

import palette from '../../theme/palette';

const NumberGeneraterStep4 = () => {
  return (
    <Box sx={{ width: '100%', textAlign: 'center', mt: 4 }}>
      {/* Confirmation Message */}
      <Typography
        variant="h5"
        color={palette.success[500]}
        sx={{ fontWeight: 'bold', mb: 3 }}
      >
        Form Successfully Saved!
      </Typography>
      <Typography variant="body1" color={palette.success[400]} sx={{ mb: 4 }}>
        Your issue numbers have been successfully generated based on the
        provided information. Thank you for completing the process.
      </Typography>

      {/* Finish Button */}
    </Box>
  );
};

export default NumberGeneraterStep4;
