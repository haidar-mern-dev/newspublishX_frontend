import { Box, CircularProgress, Divider } from "@mui/material";
import { useFormik } from "formik";
import PropTypes from "prop-types";
import { toast } from 'sonner';
import * as Yup from 'yup';
import { endPoints } from "../../../../api/endpoints";
import { postApiCallSafe } from "../../../../api/methods";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomCheckbox, CustomInput } from "../../../ui";


const DuplicateModal = ({ isModalOpen, setIsModalOpen, id, fetchData }) => {
  const isSaving = false
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Channel name is required'),
    info: Yup.string().required('Channel info is required'),
    // order: Yup.number().required('Order is required'),
    initials: Yup.string().required('Initials is required'),
    reference: Yup.string().required('Reference is required'),
    duplicate_sections: Yup.boolean().required('Duplicate sections is required'),
    duplicate_user_sections: Yup.boolean().required('Duplicate user sections is required'),
    duplicate_npressxt_presets: Yup.boolean().required('Duplicate npressxt presets is required'),
    duplicate_document_size_presets: Yup.boolean().required('Duplicate document size presets is required'),
    duplicate_article_status: Yup.boolean().required('Duplicate article status is required'),
    duplicate_page_status: Yup.boolean().required('Duplicate page status is required'),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      info: '',
      // order: '',
      initials: '',
      reference: '',
      duplicate_sections: false,
      duplicate_user_sections: false,
      duplicate_npressxt_presets: false,
      duplicate_document_size_presets: false,
      duplicate_article_status: false,
      duplicate_page_status: false,
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const params = {
        ...values,
        id: id
      };
      const res = await postApiCallSafe(endPoints.admin.duplicateChannelManager, params);
      if (res?.success) {
        toast.success(res?.message);
        setIsModalOpen(false);
        formik.resetForm();
        fetchData();
      } else {
        toast.error("Something went wrong while duplicating channel manager");
      }
      setSubmitting(false);
    },
  });

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title="Duplicate Channel Manager"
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
                    id="name"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Channel Secondary Name"
                    id="info"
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
                    label="Channel Initials"
                    id="initials"
                    name="initials"
                    value={formik.values.initials}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.initials && Boolean(formik.errors.initials)}
                    helperText={formik.touched.initials && formik.errors.initials}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Reference"
                    id="reference"
                    name="reference"
                    value={formik.values.reference}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.reference && Boolean(formik.errors.reference)}
                    helperText={formik.touched.reference && formik.errors.reference}
                  />
                </Box>
                <Box sx={{ width: '100%', padding: '0 5px 0px' }}>
                  <Divider />
                </Box>
                <Box sx={{ width: '50%', padding: '25px 0px 0px' }}>
                  <CustomCheckbox
                    label="Duplicate Sections"
                    name="duplicate_sections"
                    onChange={formik.handleChange}
                    checked={formik.values.duplicate_sections}
                  />
                  <CustomCheckbox
                    label="Duplicate User Sections"
                    name="duplicate_user_sections"
                    onChange={formik.handleChange}
                    checked={formik.values.duplicate_user_sections}
                  />
                  <CustomCheckbox
                    label="Duplicate NpressXT Presets"
                    name="duplicate_npressxt_presets"
                    onChange={formik.handleChange}
                    checked={formik.values.duplicate_npressxt_presets}
                  />
                  <CustomCheckbox
                    label="Duplicate Document Size Presets"
                    name="duplicate_document_size_presets"
                    onChange={formik.handleChange}
                    checked={formik.values.duplicate_document_size_presets}
                  />
                  <CustomCheckbox
                    label="Allowed Article Status"
                    name="duplicate_article_status"
                    onChange={formik.handleChange}
                    checked={formik.values.duplicate_article_status}
                  />
                  <CustomCheckbox
                    label="Allowed Page Status"
                    name="duplicate_page_status"
                    onChange={formik.handleChange}
                    checked={formik.values.duplicate_page_status}
                  />
                </Box>
              </Box>
              <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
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
                    "Save"
                  )}
                </CustomButton>
              </Box>
            </Box>
          </form>
        )}
      </Box>
    </ReusableModal>
  )
}

DuplicateModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  fetchData: PropTypes.func.isRequired,
};

export default DuplicateModal