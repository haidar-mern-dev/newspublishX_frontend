import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { addChannelManager, getChannelTypesList } from '../../../../api/admin';
import { getAiStylebooksList, getLanguages } from '../../../../api/stories';
import {
  setChannelType,
  setDropdownAiStylebooksList,
  setLanguage,
} from '../../../../store/actions/dropdownActions';
import ReusableModal from '../../../common/ReusableModal';
import {
  CustomButton,
  CustomInput,
  CustomSelect,
  CustomTimePicker,
} from '../../../ui';

const AddModal = ({ isModalOpen, setIsModalOpen, fetchData }) => {
  const {
    channelsType = [],
    language = [],
    aiStylebooksList = [],
  } = useSelector((state) => state.dropdown.dropdownData);
  const dispatch = useDispatch();
  const isSaving = false;

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Channel name is required'),
    type: Yup.object().required('Type is required'),
    reference: Yup.string().required('Reference is required'),

    ext: Yup.string().when('type', {
      is: (type) => type?.value === 1,
      then: (schema) => schema.required('Extension is required'),
      otherwise: (schema) => schema,
    }),
    dir: Yup.object().required('Directory is required'),
    initials: Yup.string()
      .required('Initials is required')
      .max(10, 'Initials must be 10 characters or less'),
    language: Yup.object().required('Language is required'),
    issue_on: Yup.object().required('Issue on is required'),
    sub_type: Yup.object().required('Sub type is required'),
    ai_stylebook_id: Yup.object().required('AI Stylebook is required'),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      info: '',
      sub_type: '',
      type: '',
      reference: '',

      ext: '',
      dir: '',
      initials: '',
      language: '',
      time_from: '',
      time_to: '',
      issue_on: '',
      ai_stylebook_id: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const params = {
        ...values,
        dir: values.dir.value,
        type: values.type.value - 1,
        language: values.language.value,
        issue_on: values.issue_on.value,
        sub_type: values.sub_type.value,
        ai_stylebook_id: values.ai_stylebook_id.value,
      };
      if (params.type !== 0) {
        delete params.ext;
      }
      const res = await addChannelManager(params);
      if (res?.success) {
        toast.success('Channel added successfully');
        setIsModalOpen(false);
        formik.resetForm();
        fetchData();
      } else {
        toast.error(res?.message || 'Something went wrong');
      }
      setSubmitting(false);
    },
  });

  const fetchChannelType = async () => {
    const res = await getChannelTypesList();
    if (res?.success) {
      dispatch(setChannelType(res?.data));
    } else {
      toast.error(res?.message || 'Something went wrong');
    }
  };

  const fetchLanguage = async () => {
    const res = await getLanguages();
    if (res?.success) {
      dispatch(setLanguage(res?.data));
    } else {
      toast.error(res?.message || 'Something went wrong');
    }
  };

  const fetchAiStylebooksList = async () => {
    const res = await getAiStylebooksList();
    if (res?.success) {
      dispatch(setDropdownAiStylebooksList(res?.data));
    } else {
      toast.error(res?.message || 'Something went wrong');
    }
  };

  useEffect(() => {
    if (channelsType?.length === 0) {
      fetchChannelType();
    }
    if (language?.length === 0) {
      fetchLanguage();
    }
    if (aiStylebooksList?.length === 0) {
      fetchAiStylebooksList();
    }
  }, []);

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => {
        formik.resetForm();
        setIsModalOpen(false);
      }}
      title="Add New Channel Management"
    >
      <Box className="formPad noPad">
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
          <form onSubmit={formik.handleSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  marginTop: '0 -6px 0 ',
                  width: '100%',
                  flexWrap: 'wrap',
                }}
              >
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Channel Name"
                    id="Channel"
                    name="name"
                    required
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="Channel Type"
                    id="type"
                    name="type"
                    required
                    isMultiple={false}
                    options={
                      channelsType?.map((item) => ({
                        value: item.id + 1,
                        label: item.value,
                      })) || []
                    }
                    value={formik.values.type}
                    onChange={formik.handleChange}
                    error={formik.touched.type && Boolean(formik.errors.type)}
                    helperText={formik.touched.type && formik.errors.type}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Secondary Language Translation"
                    id="info "
                    name="info"
                    value={formik.values.info}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.info && Boolean(formik.errors.info)}
                    helperText={formik.touched.info && formik.errors.info}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Reference"
                    id="reference"
                    name="reference"
                    required
                    value={formik.values.reference}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.reference &&
                      Boolean(formik.errors.reference)
                    }
                    helperText={
                      formik.touched.reference && formik.errors.reference
                    }
                  />
                </Box>

                {formik.values.type?.value === 1 && (
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Ext"
                      id="ext"
                      name="ext"
                      value={formik.values.ext}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.ext && Boolean(formik.errors.ext)}
                      helperText={formik.touched.ext && formik.errors.ext}
                    />
                  </Box>
                )}
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="Direction"
                    id="dir"
                    name="dir"
                    required
                    value={formik.values.dir}
                    onChange={formik.handleChange}
                    options={[
                      { value: 'ltr', label: 'LTR' },
                      { value: 'rtl', label: 'RTL' },
                    ]}
                    onBlur={formik.handleBlur}
                    error={formik.touched.dir && Boolean(formik.errors.dir)}
                    helperText={formik.touched.dir && formik.errors.dir}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Pub Initials"
                    id="initials"
                    name="initials"
                    required
                    value={formik.values.initials}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.initials && Boolean(formik.errors.initials)
                    }
                    helperText={
                      formik.touched.initials && formik.errors.initials
                    }
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="Language"
                    name="language"
                    required
                    isMultiple={false}
                    options={
                      language?.map((item) => ({
                        value: item.lm_id,
                        label: item.lm_lang_name,
                      })) || []
                    }
                    value={formik.values.language}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.language && Boolean(formik.errors.language)
                    }
                    helperText={
                      formik.touched.language && formik.errors.language
                    }
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="Sub Type"
                    id="sub_type"
                    name="sub_type"
                    required
                    isMultiple={false}
                    options={[
                      { value: 'Newspaper', label: 'Newspaper' },
                      { value: 'Magazine', label: 'Magazine' },
                    ]}
                    value={formik.values.sub_type}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.sub_type && Boolean(formik.errors.sub_type)
                    }
                    helperText={
                      formik.touched.sub_type && formik.errors.sub_type
                    }
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomTimePicker
                    label="Time From"
                    id="time_from"
                    name="time_from"
                    value={formik.values.time_from}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.time_from &&
                      Boolean(formik.errors.time_from)
                    }
                    helperText={
                      formik.touched.time_from && formik.errors.time_from
                    }
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomTimePicker
                    label="Time To"
                    id="time_to"
                    name="time_to"
                    value={formik.values.time_to}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.time_to && Boolean(formik.errors.time_to)
                    }
                    helperText={formik.touched.time_to && formik.errors.time_to}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="Issue On"
                    id="issue_on"
                    name="issue_on"
                    required
                    isMultiple={false}
                    options={[
                      { value: 'daily', label: 'Daily' },
                      { value: 'today', label: 'toady' },
                      { value: 'yearly', label: 'Yearly' },
                      { value: 'monthly', label: 'Monthly' },
                      { value: 'monday', label: 'Monday' },
                      { value: 'tuesday', label: 'Tuesday' },
                      { value: 'wednesday', label: 'Wednesday' },
                      { value: 'thursday', label: 'Thursday' },
                      { value: 'friday', label: 'Friday' },
                      { value: 'saturday', label: 'Saturday' },
                      { value: 'sunday', label: 'Sunday' },
                    ]}
                    value={formik.values.issue_on}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.issue_on && Boolean(formik.errors.issue_on)
                    }
                    helperText={
                      formik.touched.issue_on && formik.errors.issue_on
                    }
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="AI Stylebook"
                    id="ai_stylebook_id"
                    name="ai_stylebook_id"
                    options={aiStylebooksList?.map((item) => ({
                      value: item.id,
                      label: item.title,
                    }))}
                    value={formik.values.ai_stylebook_id}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.ai_stylebook_id &&
                      Boolean(formik.errors.ai_stylebook_id)
                    }
                    helperText={
                      formik.touched.ai_stylebook_id &&
                      formik.errors.ai_stylebook_id
                    }
                  />
                </Box>
              </Box>
              <Box
                className="formActions"
                sx={{
                  position: 'sticky',
                  bottom: 0,
                  backgroundColor: '#fff',
                  padding: '5px 0px 24px  0px',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '10px',
                  width: '100%',
                }}
              >
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  disabled={formik.isSubmitting}
                  loading={formik.isSubmitting}
                >
                  {isSaving ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    'Save'
                  )}
                </CustomButton>
              </Box>
            </Box>
          </form>
        )}
      </Box>
    </ReusableModal>
  );
};

AddModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  fetchData: PropTypes.func.isRequired,
};

export default AddModal;
