import { Box, Typography } from '@mui/material';
import { useField } from 'formik';
import PropTypes from 'prop-types';
import InputFileUpload from '../../form/UploadFile';

const CustomUploadFileField = ({ data }) => {
  const [field, meta] = useField(data.name);

  return (
    <Box sx={{ width: '100%', marginBottom: 2 }}>
      <InputFileUpload
        label={data.label}
        onChange={(files) => {
          field.onChange({
            target: {
              name: data.name,
              value: files,
            },
          });
        }}
      />
      {meta.touched && meta.error && (
        <Box sx={{ color: 'red', marginTop: 1 }}>
          <Typography variant="body2">{meta.error}</Typography>
        </Box>
      )}
    </Box>
  );
};

CustomUploadFileField.propTypes = {
  data: PropTypes.object.isRequired,
};

export default CustomUploadFileField;
