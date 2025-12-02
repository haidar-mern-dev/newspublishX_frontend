import { Box, CircularProgress } from '@mui/material';
import { Formik, Form } from 'formik';
import PropTypes from 'prop-types';
import * as Yup from 'yup';

import ReusableModal from '../../../common/ReusableModal';
import { CustomButton, CustomInput, CustomSelect } from '../../../ui';

const AddMacroManagerModel = ({
  isModalOpen,
  setIsModalOpen,
  loading,
  onSubmit,
  typeOptions = [],
  presetOptions = [],
  criteriaOptions = [],
  isEdit = false,
  EditLoading,
  initialValues = {
    value: '',
    replacement: '',
    criteria: '',
    type: '',
    preset_id: '',
  },
}) => {  

  const validationSchema = Yup.object().shape({
    value: Yup.string().required('Value is required'),
    replacement: Yup.string().required('Replacement is required'),
  });

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title={isEdit ? 'Edit Macros Management' : 'Add Macros Management'}
    >
      {EditLoading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="300px"
        >
          <CircularProgress />
        </Box>
      ) : (
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            onSubmit(values);
          }}
        >
          {({ values, handleChange, handleBlur, errors, touched }) => (
            <Form>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <CustomInput
                  id="value"
                  name="value"
                  label="Value"
                  required
                  value={values.value}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.value && Boolean(errors.value)}
                  helperText={touched.value && errors.value}
                />
                <CustomInput
                  id="replacement"
                  name="replacement"
                  label="Replacement"
                  required
                  value={values.replacement}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.replacement && Boolean(errors.replacement)}
                  helperText={touched.replacement && errors.replacement}
                />
                <CustomSelect
                  id="criteria"
                  name="criteria"
                  label="Criteria"
                  required
                  options={criteriaOptions}
                  value={values.criteria}
                  onChange={handleChange}
                />
                <CustomSelect
                  label="Type"
                  id="type"
                  required
                  name="type"
                  options={typeOptions}
                  value={values.type}
                  onChange={handleChange}
                />
                <CustomSelect
                  label="Preset"
                  id="preset_id"
                  required
                  name="preset_id"
                  options={presetOptions}
                  value={values.preset_id}
                  onChange={handleChange}
                />
                <Box display="flex" justifyContent="flex-end" gap={2}>
                  <Box display="flex" justifyContent="flex-end" gap={2}>
                    <CustomButton
                      type="submit"
                      variant="contained"
                      color="primary"
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save Macro'}
                    </CustomButton>
                  </Box>
                </Box>
              </Box>
            </Form>
          )}
        </Formik>
      )}
    </ReusableModal>
  );
};

AddMacroManagerModel.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  typeOptions: PropTypes.array,
  presetOptions: PropTypes.array,
  criteriaOptions: PropTypes.array,
  isEdit: PropTypes.bool,
  EditLoading: PropTypes.bool,
  initialValues: PropTypes.object,
  loading: PropTypes.bool,
};

export default AddMacroManagerModel;
