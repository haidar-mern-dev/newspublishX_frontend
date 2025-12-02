import {
  Box,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  FormHelperText
} from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import * as Yup from 'yup';
import * as UiComponents from '../ui';

const AddPageForm = ({ pageTypes, onCancel, createPage, loading }) => {
  const formik = useFormik({
    initialValues: {
      name: '',
      pageType: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      pageType: Yup.string().required('Page type is required'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const payload = {
        p_title: values.name,
        page_type: values.pageType,
      };
      try {
        await createPage(payload);
      } catch (error) {
        console.error('Error creating page:', error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        marginTop: '0 -6px 0',
        width: '100%',
        flexWrap: 'wrap',
      }}
      component="form"
      onSubmit={formik.handleSubmit}
    >
      <Box sx={{ width: '100%', padding: '0 6px 32px' }}>
        <UiComponents.CustomInput
          label="Name"
          id="name"
          name="name"
          required={true}
          size="small"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
        />
      </Box>

      <Box sx={{ width: '100%', padding: '0 6px 32px' }}>
        {loading && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(255, 255, 255, 0.7)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 10,
            }}
          >
            <CircularProgress />
          </Box>
        )}
        <InputLabel htmlFor="pageType" sx={{ marginRight: 2 }}>
          Page Type
        </InputLabel>
        <FormControl
          fullWidth
          error={formik.touched.pageType && Boolean(formik.errors.pageType)}
        >
          <Select
            id="pageType"
            name="pageType"
            displayEmpty
            value={formik.values.pageType}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          >
            <MenuItem value="" disabled>
              Select Page Type
            </MenuItem>
            {pageTypes.map((type) => (
              <MenuItem key={type.key} value={type.key}>
                {type.title}
              </MenuItem>
            ))}
          </Select>
          {formik.touched.pageType && formik.errors.pageType && (
            <FormHelperText>{formik.errors.pageType}</FormHelperText>
          )}
        </FormControl>
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 2,
        }}
      >
        <Button
          variant="outlined"
          color="primary"
          size="medium"
          onClick={onCancel}
          disabled={formik.isSubmitting}
          type="button"
        >
          Close
        </Button>
        <Button
          variant="contained"
          color="primary"
          size="medium"
          type="submit"
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? <CircularProgress size={24} /> : 'Save'}
        </Button>
      </Box>
    </Box>
  );
};

AddPageForm.propTypes = {
  createPage: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  channels: PropTypes.array.isRequired,
};

export default AddPageForm;
