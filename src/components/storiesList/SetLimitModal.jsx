import { Box, CircularProgress } from "@mui/material";
import { useFormik } from 'formik';
import PropTypes from "prop-types";
import { useState } from "react";
import * as Yup from 'yup';
import ReusableModal from "../common/ReusableModal";
import TableComponent from "../common/TableComponent";
import { CustomButton, CustomInput, CustomSelect } from "../ui";

const SetLimitModal = ({
  isModalOpen,
  setIsModalOpen,
  isEdit,
  // id,
}) => {

  const columns = [
    {
      label: 'Type',
      key: 'type',
      type: 'text',
      render: (value) => value.type,
    },
    {
      label: 'Limit Type',
      key: 'limitType',
      type: 'text',
      render: (value) => value.limitType,
    },
    {
      label: 'Value',
      key: 'value',
      type: 'text',
      render: (value) => value.value,
    },
  ];

  const data = [
    {
      type: 'Credit',
      limitType: 'Daily',
      value: '1000'
    },
    {
      type: 'Debit',
      limitType: 'Monthly',
      value: '5000'
    },
    {
      type: 'Transfer',
      limitType: 'Weekly',
      value: '2000'
    },
    {
      type: 'Withdrawal',
      limitType: 'Daily',
      value: '500'
    },
    {
      type: 'Deposit',
      limitType: 'Monthly',
      value: '10000'
    }
  ];

  const [loading, setLoading] = useState(false);
  const [addEdit, setAddEdit] = useState(false);
  const [tableData, setTableData] = useState(data);

  const validationSchema = Yup.object().shape({
    type: Yup.object().required('Type is required'),
    limitType: Yup.object().required('Limit Type is required'),
    value: Yup.number().required('value is required'),
  });

  const formik = useFormik({
    initialValues: {
      type: '',
      limitType: '',
      value: '',
    },
    validationSchema: validationSchema,

    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      // const params = { ...values };
      // params.publication_ids = values.publication_ids.map((item) => item.value);
      // params.type = values.type.value;

      // const res = await (isEdit
      //   ? putApiCallSafe(endPoints.admin.updateComponentsEditor, { ...params, id })
      //   : postApiCallSafe(endPoints.admin.addComponentsEditor, params));

      // if (res?.success) {
      //   toast.success(isEdit ? 'Component editor updated successfully' : 'Component editor added successfully');
      //   setIsModalOpen(false);
      //   formik.resetForm();
      //   fetchData();
      // } else {
      //   toast.error(
      //     isEdit
      //       ? 'Something went wrong while updating type editor'
      //       : 'Something went wrong while adding type editor'
      //   );
      // }
      setSubmitting(false);
    }
  });

  // const fetchDataById = async (id) => {
  //   setLoading(true);
  //   const res = await getApiCallSafe(
  //     endPoints.admin.showComponentsEditor, { id: id }
  //   );
  //   if (res?.success) {
  //     formik.setValues(
  //       {
  //         id: res?.data?.cec_id,
  //         name: res?.data?.cec_name,
  //         order: res?.data?.cec_order,
  //         secondary_name: res?.data?.cec_secondary_name,
  //         type: res?.data?.cec_component ?
  //           { value: res?.data?.cec_component, label: res?.data?.cec_component }
  //           : '',
  //         publication_ids: res?.data?.cec_publication.map((item) =>
  //           ({ value: item.PUB_ID, label: item.PUB_NAME })
  //         ),
  //       }
  //     );
  //   } else {
  //     toast.error('Something went wrong while fetching section data');
  //   }
  //   setLoading(false);
  // };

  // useEffect(() => {
  //   if (isEdit) {
  //     fetchDataById(id);
  //   }
  // }, [isEdit])

  return (
    <ReusableModal
      bottomPadding={true}
      open={isModalOpen}
      handleClose={() => { setIsModalOpen(false); formik.resetForm(); }}
      title={`${!addEdit ? 'Story Limit' : isEdit ? 'Edit Story Limit' : 'Add New Story Limit'}`}

    >
      <Box className="formPad noPad">
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          addEdit ? <form onSubmit={formik.handleSubmit}>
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
                  <CustomSelect
                    label="Type"
                    name="type"
                    value={formik.values.type}
                    onChange={formik.handleChange}
                    options={[{ value: 'type', label: 'type 1' }]}
                    placeholder="Select Type"
                    helperText={formik.touched.type && formik.errors.type}
                    error={formik.touched.type && Boolean(formik.errors.type)}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="Limit Type"
                    name="limitType"
                    value={formik.values.limitType}
                    onChange={formik.handleChange}
                    options={[{ value: 'limitType', label: 'limitType 1' }]}
                    placeholder="Select Component"
                    helperText={formik.touched.limitType && formik.errors.limitType}
                    error={formik.touched.limitType && Boolean(formik.errors.limitType)}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Value"
                    id="value"
                    name="value"
                    value={formik.values.value}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.value && Boolean(formik.errors.value)}
                    helperText={formik.touched.value && formik.errors.value}
                  />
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
                  }}>
                  <CustomButton
                    variant="outlined"
                    color="primary"
                    size="medium"
                    onClick={() => { setAddEdit(false); formik.resetForm(); }}
                  >
                    Back
                  </CustomButton>
                  <CustomButton
                    variant="contained"
                    color="primary"
                    size="medium"
                    type="submit"
                    disabled={formik.isSubmitting}
                  >
                    {formik.isSubmitting ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      isEdit ? 'Update' : 'Add'
                    )}
                  </CustomButton>
                </Box>
              </Box>
            </Box>
          </form> :
            <>
              <TableComponent
                columns={columns}
                data={tableData}
                hasAction={true}
                onEdit={() => { }}
                onDelete={() => { }}
                hasCheckbox={false}
                hasPagination={true}
              // currentPage={params.page}
              // totalPages={pagination?.total_pages}
              // onPageChange={(event, page) => {
              //   event.preventDefault();
              //   setParams({ ...params, page });
              // }}
              // itemsPerPage={pagination?.per_page}
              // totalItems={pagination?.total_items}
              />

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
                  onClick={() => setAddEdit(true)}
                >
                  Add Story Limit
                </CustomButton>
              </Box>

            </>
        )}
      </Box>
    </ReusableModal>
  )
}

SetLimitModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  id: PropTypes.number || PropTypes.string,
};

export default SetLimitModal