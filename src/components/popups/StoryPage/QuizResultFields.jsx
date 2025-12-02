import { Box, IconButton, Typography } from '@mui/material';
import { Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import * as UiComponents from '../../ui';

const QuizResultFields = ({ formik, onRemoveResult, showScore = false }) => {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      {formik.values.results.map((result, index) => (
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
              Result {index + 1}
            </Typography>
            <IconButton
              onClick={() => onRemoveResult(index)}
              color="error"
              size="small"
            >
              <Trash2 size={18} />
            </IconButton>
          </Box>

          <Box display="flex" flexDirection="column" gap={2}>
            {/* Result Title */}
            <Box>
              <Typography variant="body2" color="text.secondary" mb={0.5}>
                Result Title
              </Typography>
              <UiComponents.CustomInput
                placeholder="Enter result title"
                size="large"
                name={`results[${index}].title`}
                value={result.title || ''}
                onChange={formik.handleChange}
                error={
                  formik.touched.results?.[index]?.title &&
                  Boolean(formik.errors.results?.[index]?.title)
                }
                helperText={
                  formik.touched.results?.[index]?.title &&
                  formik.errors.results?.[index]?.title
                }
              />
            </Box>

            {/* Result Image */}
            <Box>
              <Typography variant="body2" color="text.secondary" mb={1}>
                Result Image
              </Typography>
              <UiComponents.CustomFileUpload
                name={`results[${index}].image`}
                onChange={(file) => {
                  formik.setFieldValue(`results[${index}].image`, file);
                }}
              />
            </Box>

            {/* Result Image Alt */}
            <Box>
              <Typography variant="body2" color="text.secondary" mb={0.5}>
                Result Image Alt
              </Typography>
              <UiComponents.CustomInput
                placeholder="Result image alt text"
                size="large"
                name={`results[${index}].imageAlt`}
                value={result.imageAlt || ''}
                onChange={formik.handleChange}
                error={
                  formik.touched.results?.[index]?.imageAlt &&
                  Boolean(formik.errors.results?.[index]?.imageAlt)
                }
                helperText={
                  formik.touched.results?.[index]?.imageAlt &&
                  formik.errors.results?.[index]?.imageAlt
                }
              />
            </Box>

            {/* Result Content */}
            <Box>
              <Typography variant="body2" color="text.secondary" mb={0.5}>
                Result Content
              </Typography>
              <UiComponents.CustomTextarea
                name={`results[${index}].content`}
                placeholder="Add Content"
                value={result.content || ''}
                onChange={formik.handleChange}
                error={
                  formik.touched.results?.[index]?.content &&
                  Boolean(formik.errors.results?.[index]?.content)
                }
                helperText={
                  formik.touched.results?.[index]?.content &&
                  formik.errors.results?.[index]?.content
                }
              />
            </Box>

            {/* Result Score - Only for Knowledge Quiz */}
            {showScore && (
              <Box>
                <Typography variant="body2" color="text.secondary" mb={0.5}>
                  Result Score
                </Typography>
                <UiComponents.CustomInput
                  placeholder="Enter Score"
                  size="large"
                  type="number"
                  name={`results[${index}].score`}
                  value={result.score || ''}
                  onChange={formik.handleChange}
                  error={
                    formik.touched.results?.[index]?.score &&
                    Boolean(formik.errors.results?.[index]?.score)
                  }
                  helperText={
                    formik.touched.results?.[index]?.score &&
                    formik.errors.results?.[index]?.score
                  }
                />
              </Box>
            )}
          </Box>
        </Box>
      ))}
      {formik.touched.results && typeof formik.errors.results === 'string' && (
        <Typography variant="body2" color="error" sx={{ mt: -1 }}>
          {formik.errors.results}
        </Typography>
      )}
    </Box>
  );
};

QuizResultFields.propTypes = {
  formik: PropTypes.object.isRequired,
  onRemoveResult: PropTypes.func.isRequired,
  showScore: PropTypes.bool,
};

export default QuizResultFields;

