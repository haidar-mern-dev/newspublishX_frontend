import { Box, CircularProgress, InputAdornment, Typography } from "@mui/material";
import { useFormik } from "formik";
import PropTypes from "prop-types";
import { memo, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import * as Yup from "yup";

import { endPoints } from "../../../../api/endpoints";
import { getApiCall, postApiCall, putApiCall } from "../../../../api/methods";
import { setDropdownAdminChannelsList } from "../../../../store/actions/dropdownActions";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomCheckbox, CustomInput, CustomSelect, } from "../../../ui";


const AddEditDocumentSizePresetModal = memo(({ isModalOpen, setIsModalOpen, isEdit, fetchTableData, editItem, setEditItem }) => {
  const dispatch = useDispatch();
  const [selectedUnit, setSelectedUnit] = useState("cm");
  const [sectionIds, setSectionIds] = useState([]);
  const [data, setData] = useState(null);
  const { adminChannelsList } = useSelector((state) => state.dropdown.dropdownData);
  const [loading, setLoading] = useState(false);
  const isSaving = false

  const formik = useFormik({
    initialValues: {
      name: "",
      facing_pages: false,
      channel_id: "",
      section_id: "",
      unit: { value: 1, label: "cm" },
      default_pub: false,
      paper_width: "",
      paper_height: "",
      col_interval: "",
      nbr_of_columns: "",
      margin_top: "",
      margin_left: "",
      follow_page_parity: false,
      margin_bottom: "",
      margin_right: "",
      bleed_top: "",
      bleed_inside: "",
      bleed_bottom: "",
      bleed_outside: "",
      start: "",
      incrementEvery: "",
      nb_of_pages: "",
    },

    validationSchema: Yup.object({
      name: Yup.string().required("Preset name is required"),
      channel_id: Yup.object().required("Channel is required"),
      nb_of_pages: Yup.number()
        .typeError("Must be a number")
        .integer("Must be an integer")
        .positive("Must be positive")
        .nullable(),
      section_id: Yup.object().required("Section is required"),
      unit: Yup.object().required("Unit is required"),
      paper_width: Yup.number().typeError("Must be a number").required("Required"),
      paper_height: Yup.number().typeError("Must be a number").required("Required"),
      col_interval: Yup.number().typeError("Must be a number").nullable(),
      nbr_of_columns: Yup.number().typeError("Must be a number").nullable(),
      margin_top: Yup.number().typeError("Must be a number").nullable(),
      margin_left: Yup.number().typeError("Must be a number").nullable(),
      margin_bottom: Yup.number().typeError("Must be a number").nullable(),
      margin_right: Yup.number().typeError("Must be a number").nullable(),
      bleed_top: Yup.number().typeError("Must be a number").nullable(),
      bleed_inside: Yup.number().typeError("Must be a number").nullable(),
      bleed_bottom: Yup.number().typeError("Must be a number").nullable(),
      bleed_outside: Yup.number().typeError("Must be a number").nullable(),
      start: Yup.number().typeError("Must be a number").nullable(),
      incrementEvery: Yup.number().typeError("Must be a number").nullable(),
    }),

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        const transformedData = {
          ...values,
          facing_pages: values.facing_pages ? 1 : 0,
          default_pub: values.default_pub ? 1 : 0,
          follow_page_parity: values.follow_page_parity ? 1 : 0,
          section_id: values.section_id.value,
          channel_id: values.channel_id.value,

          // delete 
          extra_margin_right: 2,
          extra_margin_left: 2,
        };
        if (isEdit) {
          await putApiCall(endPoints.admin.updateDocumentSizePresets, { ...transformedData, id: editItem });
          toast.success('Group Edit successfully');
        } else {
          await postApiCall(endPoints.admin.addDocumentSizePresets, transformedData);
          toast.success('New Group added successfully');
        }
        fetchTableData({
          per_page: 10,
          page: 1,
        });
        setEditItem(undefined)
        setSubmitting(false);
        setIsModalOpen(false);
        resetForm();
      } catch (error) {
        // toast.error('Something went wrong');
        setSubmitting(false);
        console.log('something went wrong', error);
      }

    },
  });

  const fetchChannelList = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getAdminChannelsList);
      dispatch(setDropdownAdminChannelsList(res?.data));
    } catch (error) {
      console.log('something went wrong', error);
    }
  }

  const fetchSectionList = async (id) => {
    try {
      const res = await getApiCall(
        endPoints.admin.getAuthorSectionByChannelID,
        { channel_ids: [id] }
      );
      setSectionIds(res?.data);
    } catch (error) {
      console.log('something went wrong', error);
    }
  };

  const fetchData = async (id) => {
    try {
      setLoading(true)
      const res = await getApiCall(endPoints.admin.getDocumentSizePresetsById, { id });
      setData(res?.data);
    } catch (error) {
      console.log('something went wrong', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (Object.keys(formik.values.channel_id).length > 0) {
      const id = formik.values?.channel_id?.value
      fetchSectionList(id);
    }
  }, [formik.values.channel_id]);

  useEffect(() => {
    if (adminChannelsList?.length === 0)
      fetchChannelList();
  }, []);

  useEffect(() => {
    if (isEdit) {
      fetchData(editItem);
    }
  }, [editItem]);

  useEffect(() => {
    if (isEdit && data) {
      formik.setValues({
        name: data?.dsp_name,
        channel_id: { value: data?.publication?.PUB_ID, label: data?.publication?.PUB_NAME },
        section_id: { value: data?.section?.SEC_ID, label: data?.section?.SEC_NAME },
        paper_width: data?.dsp_paper_width,
        paper_height: data?.dsp_paper_height,
        col_interval: data?.dsp_col_interval,
        nbr_of_columns: data?.dsp_nbr_of_columns,
        margin_top: data?.dsp_margin_top,
        margin_left: data?.dsp_margin_left,
        margin_bottom: data?.dsp_margin_bottom,
        margin_right: data?.dsp_margin_right,
        bleed_top: data?.dsp_bleed_top,
        bleed_inside: data?.dsp_bleed_inside,
        bleed_bottom: data?.dsp_bleed_bottom,
        bleed_outside: data?.dsp_bleed_outside,
        start: data?.dsp_start,
        incrementEvery: data?.dsp_incrementEvery,
        nb_of_pages: data?.dsp_nb_of_pages,
        facing_pages: data?.dsp_facing_pages ? 1 : 0,
        default_pub: data?.dsp_default_pub ? 1 : 0,
        follow_page_parity: data?.dsp_follow_page_parity ? 1 : 0,
        unit: { value: 1, label: "cm" },
      });
    }
  }, [data, isEdit]);

  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        bottomPadding={true}
        handleClose={() => {
          setIsModalOpen(false);
          // setEditItem(null);
          formik.resetForm();
        }}
        title={`${isEdit ? 'Edit' : 'Add'} Document Size Preset Modal`}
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
                      label="Preset Name"
                      id="name"
                      name="name"
                      required={false}
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.name && Boolean(formik.errors.name)}
                      helperText={formik.touched.name && formik.errors.name}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px', marginTop: '25px' }}>
                    <CustomCheckbox
                      disableRipple
                      label="Facing Pages"
                      name="facing_pages"
                      onClick={formik.handleChange}
                      checked={formik.values.facing_pages}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomSelect
                      isMultiple={false}
                      required={true}
                      name="channel_id"
                      label="Channel"
                      value={formik.values?.channel_id}
                      onChange={formik.handleChange}
                      options={adminChannelsList?.map((list) => ({
                        value: list.PUB_ID,
                        label: list.PUB_NAME,
                      }))}
                      error={formik.touched.channel_id && Boolean(formik.errors.channel_id)}
                      helperText={formik.touched.channel_id && formik.errors.channel_id}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Number of Pages"
                      id="nb_of_pages"
                      name="nb_of_pages"
                      type="number"
                      required={false}
                      value={formik.values.nb_of_pages}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.nb_of_pages && Boolean(formik.errors.nb_of_pages)}
                      helperText={formik.touched.nb_of_pages && formik.errors.nb_of_pages}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomSelect
                      isMultiple={false}
                      required={false}
                      name="section_id"
                      label="Section"
                      value={formik.values.section_id}
                      onChange={formik.handleChange}
                      disabled={!(Object.keys(formik.values.channel_id).length > 0)}
                      options={sectionIds.map((list) => ({
                        value: list.SEC_ID,
                        label: list.SEC_NAME,
                      }))}
                      error={formik.touched.section_id && Boolean(formik.errors.section_id)}
                      helperText={formik.touched.section_id && formik.errors.section_id}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomSelect
                      isMultiple={false}
                      required={false}
                      name="unit"
                      label="Unit"
                      value={formik.values.unit}
                      onChange={(e) => {
                        formik.handleChange(e);
                        setSelectedUnit(e.target.value.label);
                      }}
                      options={[{ value: 1, label: "cm" }, { value: 2, label: "mm" }, { value: 3, label: "inch" }]}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px', marginTop: '20px' }}>
                    <CustomCheckbox
                      disableRipple
                      label="Set as Default"
                      name="default_pub"
                      onClick={formik.handleChange}
                      checked={formik.values.default_pub}
                    />
                  </Box>
                  <Box sx={{ width: '1000%', padding: '0 6px' }}>
                    <Typography variant="h6" className="sectionTitle" sx={{ marginBottom: "16px" }}>
                      Page Size
                    </Typography>
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px', display: 'flex' }}>
                    <CustomInput
                      required={true}
                      label="Paper Width"
                      id="paper_width"
                      name="paper_width"
                      value={formik.values.paper_width}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.paperWidth && Boolean(formik.errors.paper_width)}
                      helperText={formik.touched.paper_width && formik.errors.paper_width}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px', display: 'flex' }}>
                    <CustomInput
                      required={true}
                      label="Paper Height"
                      id="paper_height"
                      name="paper_height"
                      value={formik.values.paper_height}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '1000%', padding: '0 6px' }}>
                    <Typography variant="h6" className="sectionTitle" sx={{ marginBottom: "16px" }}>
                      Columns
                    </Typography>
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px', display: 'flex' }}>
                    <CustomInput
                      label="Column Interval"
                      id="col_interval"
                      name="col_interval"
                      type="number"
                      value={formik.values.col_interval}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Number of Columns"
                      id="nbr_of_columns"
                      name="nbr_of_columns"
                      type="number"
                      min
                      value={formik.values.nbr_of_columns}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </Box>
                  <Box sx={{ width: '1000%', padding: '0 6px' }}>
                    <Typography variant="h6" className="sectionTitle" sx={{ marginBottom: "16px" }}>
                      Margins
                    </Typography>
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Top"
                      id="margin_top"
                      name="margin_top"
                      type="number"
                      value={formik.values.margin_top}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Left"
                      id="margin_left"
                      name="margin_left"
                      type="number"
                      value={formik.values.margin_left}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px', marginTop: '25px' }}>
                    <CustomCheckbox
                      disableRipple
                      label="Follow Page Parity"
                      name="follow_page_parity"
                      onClick={formik.handleChange}
                      checked={formik.values.follow_page_parity}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Bottom"
                      id="margin_bottom"
                      name="margin_bottom"
                      type="number"
                      value={formik.values.margin_bottom}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Right"
                      id="margin_right"
                      type="number"
                      name="margin_right"
                      value={formik.values.margin_right}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '1000%', padding: '0 6px' }}>
                    <Typography variant="h6" className="sectionTitle" sx={{ marginBottom: "16px" }}>
                      Bleed
                    </Typography>
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Bleed Top"
                      id="bleed_top"
                      name="bleed_top"
                      type="number"
                      value={formik.values.bleed_top}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Bleed Inside"
                      id="bleed_inside"
                      name="bleed_inside"
                      type="number"
                      value={formik.values.bleed_inside}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Bleed Bottom"
                      id="bleed_bottom"
                      type="number"
                      name="bleed_bottom"
                      value={formik.values.bleed_bottom}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>

                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Bleed Outside"
                      id="bleed_outside"
                      type="number"
                      name="bleed_outside"
                      value={formik.values.bleed_outside}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
                    />
                  </Box>
                  <Box sx={{ width: '1000%', padding: '0 6px' }}>
                    <Typography variant="h6" className="sectionTitle" sx={{ marginBottom: "16px" }}>
                      Baseline Grid
                    </Typography>
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Start"
                      id="start"
                      type="number"
                      name="start"
                      value={formik.values.start}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </Box>
                  <Box sx={{ width: '50%', padding: '0 6px', display: 'flex' }}>
                    <CustomInput
                      label="Increment Every"
                      id="incrementEvery"
                      name="incrementEvery"
                      value={formik.values.incrementEvery}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      type="number"
                      endAdornment={<InputAdornment position="end">{selectedUnit}</InputAdornment>}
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
                    // onClick={saveCommon}
                    disabled={isSaving}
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
    </div>
  )
})

AddEditDocumentSizePresetModal.displayName = 'AddEditDocumentSizePresetModal';

AddEditDocumentSizePresetModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  fetchTableData: PropTypes.func.isRequired,
  editItem: PropTypes.number,
  setEditItem: PropTypes.func,
};
export default AddEditDocumentSizePresetModal