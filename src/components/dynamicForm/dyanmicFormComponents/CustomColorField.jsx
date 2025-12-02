import { Box } from '@mui/material';
import { useField } from 'formik';
import PropTypes from 'prop-types';
import ColorPicker from '../../form/ColorPicker';

const CustomColorField = ({ data }) => {
  const [field, meta] = useField(data.name);
  const colorValue = field.value;

  return (
    <Box sx={{ width: '100%', marginBottom: 2 }}>
      <ColorPicker
        label={data.label}
        name={data.name}
        value={colorValue}
        onChange={field.onChange}
      />
    </Box>
  );
};

CustomColorField.propTypes = {
  data: PropTypes.object.isRequired,
};

export default CustomColorField;
