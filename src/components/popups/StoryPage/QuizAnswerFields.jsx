import { Box, IconButton, Typography } from '@mui/material';
import { Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import * as UiComponents from '../../ui';

const QuizAnswerFields = ({ formik, onRemoveOption }) => {
  return (
    <Box>
      <Typography variant="body2" fontWeight={600} mb={2}>
        Answer
      </Typography>
      <Box display="flex" flexDirection="column" gap={3}>
        {formik.values.options.map((option, index) => (
          <Box
            key={index}
            sx={{
              border: '1px solid #e0e0e0',
              borderRadius: 2,
              p: 2,
              position: 'relative',
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="body2" fontWeight={600} color="text.secondary">
                {index + 1} Answer
              </Typography>
              <IconButton
                onClick={() => onRemoveOption(index)}
                color="error"
                size="small"
              >
                <Trash2 size={18} />
              </IconButton>
            </Box>

            <Box display="flex" flexDirection="column" gap={2}>
              {/* Answer Title */}
              <Box>
                <Typography variant="body2" color="text.secondary" mb={0.5}>
                  Answer Title
                </Typography>
                <UiComponents.CustomInput
                  placeholder="Answer title"
                  size="large"
                  name={`options[${index}].title`}
                  value={option.title || ''}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.options?.[index]?.title &&
                    Boolean(formik.errors.options?.[index]?.title)
                  }
                  helperText={
                    formik.touched.options?.[index]?.title &&
                    formik.errors.options?.[index]?.title
                  }
                />
              </Box>

              {/* Answer Image */}
              <Box>
                <Typography variant="body2" color="text.secondary" mb={1}>
                  Answer Image
                </Typography>
                <UiComponents.CustomFileUpload
                  name={`options[${index}].image`}
                  onChange={(file) => {
                    formik.setFieldValue(`options[${index}].image`, file);
                  }}
                />
              </Box>

              {/* Answer Image Alt */}
              <Box>
                <Typography variant="body2" color="text.secondary" mb={0.5}>
                  Answer Image Alt
                </Typography>
                <UiComponents.CustomInput
                  placeholder="Answer image alt text"
                  size="large"
                  name={`options[${index}].imageAlt`}
                  value={option.imageAlt || ''}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.options?.[index]?.imageAlt &&
                    Boolean(formik.errors.options?.[index]?.imageAlt)
                  }
                  helperText={
                    formik.touched.options?.[index]?.imageAlt &&
                    formik.errors.options?.[index]?.imageAlt
                  }
                />
              </Box>

              {/* Result Score */}
              <Box>
                <Typography variant="body2" color="text.secondary" mb={0.5}>
                  Result Score
                </Typography>
                <UiComponents.CustomInput
                  placeholder="Enter score"
                  size="large"
                  type="number"
                  name={`options[${index}].score`}
                  value={option.score || ''}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.options?.[index]?.score &&
                    Boolean(formik.errors.options?.[index]?.score)
                  }
                  helperText={
                    formik.touched.options?.[index]?.score &&
                    formik.errors.options?.[index]?.score
                  }
                />
              </Box>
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

QuizAnswerFields.propTypes = {
  formik: PropTypes.object.isRequired,
  onRemoveOption: PropTypes.func.isRequired,
};

export default QuizAnswerFields;

