import { Box, IconButton, Typography } from '@mui/material';
import { Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import * as UiComponents from '../../ui';

const PollAnswerFields = ({ formik, onRemoveOption }) => {
  return (
    <Box>
      <Typography variant="body2" fontWeight={600} mb={2}>
        Answer
      </Typography>
      <Box display="flex" flexDirection="column" gap={2}>
        {formik.values.options.map((option, index) => (
          <Box key={index}>
            <Typography variant="body2" color="text.secondary" mb={0.5}>
              {index + 1} Answer Title
            </Typography>
            <Box display="flex" alignItems="flex-start" gap={1}>
              <Box flex={1}>
                <UiComponents.CustomInput
                  placeholder="Answer title"
                  size="large"
                  name={`options[${index}]`}
                  value={option}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.options?.[index] &&
                    Boolean(formik.errors.options?.[index])
                  }
                  helperText={
                    formik.touched.options?.[index] &&
                    formik.errors.options?.[index]
                  }
                />
              </Box>
              <IconButton
                onClick={() => onRemoveOption(index)}
                color="error"
                sx={{ mt: 0.5 }}
              >
                <Trash2 />
              </IconButton>
            </Box>
          </Box>
        ))}
        {formik.touched.options && typeof formik.errors.options === 'string' && (
          <Typography variant="body2" color="error" sx={{ mt: -1 }}>
            {formik.errors.options}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

PollAnswerFields.propTypes = {
  formik: PropTypes.object.isRequired,
  onRemoveOption: PropTypes.func.isRequired,
};

export default PollAnswerFields;

