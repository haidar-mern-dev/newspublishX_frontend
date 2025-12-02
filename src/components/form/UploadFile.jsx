import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Box, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import PropTypes from 'prop-types';

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

const InputFileUpload = ({ label, onChange }) => {
  const handleFileChange = (event) => {
    // Get the selected files
    const files = event.target.files;

    // Call the onChange method to update Formik's state
    onChange(files);
  };

  return (
    <Box sx={{ width: '100%', marginBottom: 2 }}>
      {label && (
        <Typography variant="body2" sx={{ marginBottom: 1 }}>
          {label}
        </Typography>
      )}
      <Button
        component="label"
        variant="contained"
        startIcon={<CloudUploadIcon sx={{fontSize: '16px !important'}} />}
        sx={{ textTransform: 'none' }}
      >
        Upload files
        <VisuallyHiddenInput type="file" onChange={handleFileChange} multiple />
      </Button>
    </Box>
  );
};

InputFileUpload.propTypes = {
  label: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};

export default InputFileUpload;
