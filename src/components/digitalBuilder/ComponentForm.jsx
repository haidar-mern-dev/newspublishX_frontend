import {
  Box,
  FormControl,
  Button,
  CircularProgress,
  Typography,
  Switch,
  FormControlLabel,
} from '@mui/material';
import { useFormik } from 'formik';
import { LockIcon } from 'lucide-react';
import { useState } from 'react';
import AceEditor from 'react-ace';
import * as Yup from 'yup';
import * as UiComponents from '../ui';

const validationSchema = Yup.object({
  title: Yup.string().required('Component name is required'),
  category: Yup.string().required('Category is required'),
  html: Yup.string().required('HTML content is required'),
});

const ComponentForm = ({
  componentData,
  saveComponent,
  isSaving,
  handleClose,
  categoryList,
}) => {
  const formik = useFormik({
    initialValues: {
      title: componentData.title || '',
      category: componentData.category || '',
      html: componentData.html || '',
      mode: componentData.mode || 'html',
      commit: componentData?.commit || '',
      isLocked: componentData?.is_locked || false,
    },
    validationSchema,
    onSubmit: (values) => {
      saveComponent(values);
    },
  });

  // Handler for switch toggle (Formik only)
  const [showInlineConfirm, setShowInlineConfirm] = useState(false);
  const handleLaravelBableSwitch = (event) => {
    const checked = event.target.checked;
    if (checked) {
      setShowInlineConfirm(true);
    }
    // Do nothing if unchecked (cannot unlock)
  };

  const handleConfirmLock = () => {
    formik.setFieldValue('isLocked', true);
    setShowInlineConfirm(false);
  };

  const handleCancelLock = () => {
    formik.setFieldValue('isLocked', false);
    setShowInlineConfirm(false);
  };

  return (
    <Box>
      {isSaving ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="300px"
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box sx={{ display: 'flex', gap: 2, marginBottom: '10px' }}>
            <Box sx={{ width: '100%' }}>
              <UiComponents.CustomInput
                id="title"
                name="title"
                label="Name"
                size="medium"
                fullWidth
                variant="outlined"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title && Boolean(formik.errors.title)}
                helperText={formik.touched.title && formik.errors.title}
              />
          
            </Box>
            
            <Box sx={{ width: '100%' }}>
              <FormControl fullWidth>
                <UiComponents.CustomSelect
                  label="Type"
                  size="medium"
                  onBlur={formik.handleBlur}
                  id="category"
                  name="category"
                  value={{ value: formik.values.category }}
                  onChange={(event) => {
                    formik.handleChange(event);
                    formik.setFieldValue('category', event.target.value.value);
                  }}
                  isMultiple={false}
                  error={
                    formik.touched.category && Boolean(formik.errors.category)
                  }
                  options={categoryList?.map((category) => ({
                    value: category.value,
                    label: category.value === '' ? 'Other' : category.title,
                  }))}
                  placeholder="Select Category"
                />
                {/* {formik.touched.category && formik.errors.category && (
                  <Typography color="error">
                    {formik.errors.category}
                  </Typography>
                )} */}
              </FormControl>
            </Box>
          </Box>

          <AceEditor
            className="custom-ace-editor"
            width="100%"
            height="400px"
            mode={formik.values.mode}
            theme="xcode"
            value={formik.values.html} // Make sure to bind the value to formik values
            onChange={(newValue) => formik.setFieldValue('html', newValue)}
            editorProps={{ $blockScrolling: true }}
            setOptions={{
              useWorker: false,
              enableBasicAutocompletion: true,
              enableLiveAutocompletion: true,
              enableSnippets: true,
              showLineNumbers: true,
            }}
            sx={{
              backgroundColor: 'rgba(173, 216, 230, 0.3)',
              padding: '10px',
            }}
          />
          <Box sx={{ width: '100%' }}>
            <UiComponents.CustomInput
              id="commit"
              name="commit"
              label="Commit Message"
              size="medium"
              fullWidth
              variant="outlined"
              value={formik.values.commit}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.commit && Boolean(formik.errors.commit)}
              helperText={formik.touched.commit && formik.errors.commit}
            />
          </Box>
          <Box sx={{ width: '100%', textAlign: 'right' }}>
            <FormControlLabel
              control={
                <Switch
                  checked={formik.values.isLocked}
                  onChange={handleLaravelBableSwitch}
                  name="isLocked"
                  disabled={formik.values.isLocked}
                />
              }
              label="Convert to Laravel Bable"
            />
            {showInlineConfirm && !formik.values.isLocked && (
              <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 2 }}>
                <Typography color="warning.main" sx={{ fontWeight: 500 }}>
                  Component will become read only and action cannot be undone
                </Typography>
                <Button onClick={handleConfirmLock} color="error" variant="contained" size="small">
                  Confirm
                </Button>
                <Button onClick={handleCancelLock} color="primary" variant="outlined" size="small">
                  Cancel
                </Button>
              </Box>
            )}
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              marginTop: 2,
            }}
          >
            <Typography
              sx={{ color: 'red', cursor: 'pointer', fontWeight: 600 }}
              onClick={() => formik.setFieldValue('html', '')}
              disabled={isSaving}
            >
              Delete
            </Typography>

            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
              <UiComponents.CustomToggle
                label="Publish Live"
                id="publishLive"
              />
              <UiComponents.CustomToggle
                label="Regenerate Preview"
                id="regeneratePreview"
              />

              <Button
                variant="outlined"
                color="primary"
                size="medium"
                onClick={handleClose}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                color="primary"
                size="medium"
                onClick={formik.handleSubmit}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Save'
                )}
              </Button>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};

export default ComponentForm;
