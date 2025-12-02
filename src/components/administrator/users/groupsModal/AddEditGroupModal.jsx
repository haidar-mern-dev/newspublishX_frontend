import { Box, CircularProgress } from "@mui/material";
import { useFormik } from 'formik';
import PropTypes from "prop-types";
import { useEffect } from "react";
import { toast } from 'sonner';
import * as Yup from 'yup';
import { endPoints } from "../../../../api/endpoints";
import { postApiCall, putApiCall } from "../../../../api/methods";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomInput, } from "../../../ui";

const AddEditGroupModal = ({ isModalOpen, setIsModalOpen, isEdit, fetchTableData, editItem, setEditItem }) => {

  useEffect(() => {
    if (isEdit) {
      formik.setValues({
        groupName: editItem?.gm_name || "",
        groupInfo: editItem?.gm_info || "",
      });
    }
  }, [editItem]);

  const validationSchema = Yup.object().shape({
    groupName: Yup.string().required('Group Name is required'),
    groupInfo: Yup.string().required('Group Info is required'),
  });

  const formik = useFormik({
    initialValues: {
      groupName: '',
      groupInfo: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        const transformedData = {
          name: values.groupName,
          info: values.groupInfo,
        };
        if (isEdit) {
          await putApiCall(endPoints.admin.updateGroup, { ...transformedData, id: editItem?.gm_id });
          toast.success('Group Edit successfully');
        } else {
          await postApiCall(endPoints.admin.addGroup, transformedData);
          toast.success('New Group added successfully');
        }
        fetchTableData({
          per_page: 10,
          page: 1,
        });
        setSubmitting(false);
        setIsModalOpen(false);
        resetForm();
      } catch (error) {
        toast.error('Something went wrong');
        setSubmitting(false);
        console.log('something went wrong', error);
      }
    },
  });

  const handleClose = () => {
    setIsModalOpen(false);
    setEditItem(null);
    formik.resetForm();
  };

  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        handleClose={handleClose}
        title={`${isEdit ? 'Edit' : 'Add New'} Group`}
      >
        <Box className="formPad noPad">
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
                  label="Group Name"
                  id="groupName"
                  name="groupName"
                  value={formik.values.groupName}
                  onChange={formik.handleChange}
                  error={formik.touched.groupName && formik.errors.groupName}
                  helperText={formik.touched.groupName && formik.errors.groupName}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Group Info"
                  id="groupInfo"
                  name="groupInfo"
                  value={formik.values.groupInfo}
                  onChange={formik.handleChange}
                  error={formik.touched.groupInfo && formik.errors.groupInfo}
                  helperText={formik.touched.groupInfo && formik.errors.groupInfo}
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
                onClick={formik.handleSubmit}
              >
                {formik.isSubmitting ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  isEdit ? "Edit" : "Add"
                )}
              </CustomButton>
            </Box>
          </Box>
        </Box>
      </ReusableModal>
    </div>
  )
}

AddEditGroupModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  fetchTableData: PropTypes.func.isRequired,
  editItem: PropTypes.any,
  setEditItem: PropTypes.func,
};

export default AddEditGroupModal