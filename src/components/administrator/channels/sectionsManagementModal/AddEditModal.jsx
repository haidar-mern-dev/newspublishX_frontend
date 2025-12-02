import { Box, CircularProgress, Typography } from "@mui/material";
import { useFormik } from 'formik';
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import * as Yup from 'yup';
import {
  fetchPublications,
  fetchSectionDetailsById,
  fetchSubSectionById,
  addSection,
  updateSection,
  addSubSection,
  updateSubSection
} from "../../../../api/sectionsManagement";
import { useError } from "../../../../contexts/ErrorContext";
import { setDropdownChannelsList } from "../../../../store/actions/dropdownActions";
import palette from "../../../../theme/palette";
import { rgbaToHex } from "../../../../utils/argbToHax";
import { parseSectionParam } from "../../../../utils/dateFormat";
import { renderThumbnailPreview } from "../../../../utils/video/videoStreamUtils";
import ReusableModal from "../../../common/ReusableModal";
import ColorPicker from "../../../form/ColorPicker";
import { CustomButton, CustomFileUpload, CustomInput, CustomSelect } from "../../../ui";

const AddEditModal = ({ isModalOpen, setIsModalOpen, isEdit, id, isSubsection, parentId, fetchData, }) => {
  const dispatch = useDispatch();
  const { channels } = useSelector((state) => state.dropdown.dropdownData);
  const { showSuccess, showError, handleApiError } = useError();

  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    info: Yup.string(),
    reference: Yup.string(),
    description: Yup.string(),
    order: Yup.number(),
    xml_name: Yup.mixed(),
    initials: Yup.mixed(),
    color: Yup.mixed(),
    channel: Yup.object(),
    display_id: Yup.mixed(),
    image_url: Yup.mixed(),
  });

  const formik = useFormik({
    initialValues: { name: '', info: '', reference: '', description: '', order: '', channel: '', channel_ids: [], color: '#000000', xml_name: '', initials: '', display_id: '', image_url: '', file: '', },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      if (isSubsection) {
        const { xml_name, initials, channel, channel_ids, color, ...rest } = values;
        const { section_id, parent_id } = parseSectionParam(parentId);
        const formData = new FormData();
        formData.append('section_id', String(section_id));
        formData.append('display_id', String(values.display_id));
        if (parent_id != null) formData.append('parent_id', String(parent_id));
        Object.entries(rest).forEach(([key, val]) => {
          if (val == null) return;
          if (Array.isArray(val)) val.forEach(item => formData.append(`${key}[]`, String(item)));
          else if (val instanceof File) formData.append(key, val);
          else formData.append(key, String(val));
        });
        const res = await (isEdit ? updateSubSection(formData, handleApiError) : addSubSection(formData, handleApiError));
        if (res?.success) {
          showSuccess(isEdit ? 'Subsection updated successfully' : 'Subsection added successfully');
          setIsModalOpen(false); formik.resetForm(); fetchData();
        } else {
          showError(isEdit ? 'Something went wrong while updating subsection' : 'Something went wrong while adding subsection');
        }
      } else {
        const params = { ...values };
        params.channel = values.channel.value;
        params.color = rgbaToHex(values.color);
        const res = await (isEdit ? updateSection({ ...params, id }, handleApiError) : addSection(params, handleApiError));
        if (res?.success) {
          showSuccess(isEdit ? 'Section updated successfully' : 'Section added successfully');
          setIsModalOpen(false); formik.resetForm(); fetchData();
        } else {
          showError(isEdit ? 'Something went wrong while updating section' : 'Something went wrong while adding section');
        }
      }
      setSubmitting(false);
    },
  });

  const fetchDataById = async (targetId) => {
    setLoading(true);
    const res = await (isSubsection ? fetchSubSectionById(targetId, handleApiError) : fetchSectionDetailsById(targetId, handleApiError));
    if (res?.success) {
      formik.setValues({
        id: isSubsection ? res?.data?.subs_id : res?.data?.SEC_ID,
        name: isSubsection ? res?.data?.subs_name : res?.data?.SEC_NAME,
        info: isSubsection ? res?.data?.subs_info : res?.data?.SEC_INFO,
        reference: isSubsection ? res?.data?.subs_reference : res?.data?.sec_reference,
        description: isSubsection ? res?.data?.subs_description : res?.data?.SEC_DESCRIPTION,
        order: isSubsection ? res?.data?.subs_order : res?.data?.SEC_ORDER,
        xml_name: res?.data?.SECTION_XML_NAME || '',
        initials: res?.data?.SEC_INITIALS || '',
        color: res?.data?.SEC_COLOR || '',
        channel: res?.data?.SEC_CHANNEL || '',
        display_id: res?.data?.subs_disp_id || '',
        image_url: res?.data?.subs_image_url || '',
        file: res?.data?.file || '',
      });
    } else {
      showError('Something went wrong while fetching section data');
    }
    setLoading(false);
  };

  const fetchChannel = async () => {
    const res = await fetchPublications(handleApiError);
    if (res?.success) dispatch(setDropdownChannelsList(res?.data));
  };

  useEffect(() => { if (channels?.length === 0) fetchChannel(); }, []);
  useEffect(() => { if (isEdit) { fetchDataById(id); } }, [isEdit, id]);

  const handleFileChange = (files) => { formik.setFieldValue('file', files[0] || null); };

  return (
    <ReusableModal
      bottomPadding={true}
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title={`${isEdit ? 'Edit' : 'Add New'} Sections Management`}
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
                    label="Section ID"
                    id="id"
                    name="id"
                    value={formik.values.id}
                    disabled={true}
                  />
                </Box>
                {!isSubsection && (
                  <>
                    <Box sx={{ width: '50%', padding: '0 6px' }}>
                      <CustomSelect
                        label="Channel"
                        name="channel"
                        required={true}
                        value={formik.values.channel}
                        onChange={formik.handleChange}
                        options={channels?.map((channel) => ({
                          value: channel.PUB_ID,
                          label: channel.PUB_NAME,
                        }))}
                        placeholder="Select channel"
                        error={
                          formik.touched.channel &&
                          Boolean(formik.errors.channel)
                        }
                      />
                    </Box>
                    <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
                      <ColorPicker
                        label="Select Color*"
                        name="color"
                        value={formik.values.color}
                        onChange={formik.handleChange}
                      />
                    </Box>
                  </>
                )}
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label={isSubsection ? 'Sub Section Name' : 'Section Name'}
                    id="name"
                    name="name"
                    required={true}
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Secondary Language Translation"
                    id="info"
                    name="info"
                    value={formik.values.info}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.info && Boolean(formik.errors.info)}
                    helperText={formik.touched.info && formik.errors.info}
                  />
                </Box>
                {!isSubsection && (
                  <>
                    <Box sx={{ width: '50%', padding: '0 6px' }}>
                      <CustomInput
                        label="Section Xml Name"
                        id="xml_name"
                        name="xml_name"
                        value={formik.values.xml_name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.xml_name &&
                          Boolean(formik.errors.xml_name)
                        }
                        helperText={
                          formik.touched.xml_name && formik.errors.xml_name
                        }
                      />
                    </Box>
                    <Box sx={{ width: '50%', padding: '0 6px' }}>
                      <CustomInput
                        label="Sec Initials"
                        id="Sec Initials"
                        name="initials"
                        value={formik.values.initials}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.initials &&
                          Boolean(formik.errors.initials)
                        }
                        helperText={
                          formik.touched.initials && formik.errors.initials
                        }
                      />
                    </Box>
                  </>
                )}
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Reference"
                    id="reference"
                    name="reference"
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
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Order"
                    id="order"
                    name="order"
                    type="number"
                    value={formik.values.order}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.order && Boolean(formik.errors.order)}
                    helperText={formik.touched.order && formik.errors.order}
                  />
                </Box>
                {isSubsection && (
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Display ID"
                      id="display_id"
                      name="display_id"
                      type="number"
                      value={formik.values.display_id}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.display_id &&
                        Boolean(formik.errors.display_id)
                      }
                      helperText={
                        formik.touched.display_id && formik.errors.display_id
                      }
                    />
                  </Box>
                )}
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Description"
                    id="description"
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.description &&
                      Boolean(formik.errors.description)
                    }
                    helperText={
                      formik.touched.description && formik.errors.description
                    }
                  />
                </Box>
                {isSubsection && (
                  <>
                    <Box sx={{ width: '50%', padding: '0 6px' }}>
                      <CustomInput
                        label="Image Url"
                        id="url"
                        type="url"
                        name="image_url"
                        value={formik.values.image_url}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.image_url &&
                          Boolean(formik.errors.image_url)
                        }
                        helperText={
                          formik.touched.image_url && formik.errors.image_url
                        }
                      />
                    </Box>
                    <Box sx={{ width: '50%', padding: '0 6px' }}>
                      <CustomFileUpload
                        label={
                          isEdit
                            ? 'Upload New Image (optional)'
                            : 'Select an Image'
                        }
                        subLabel="or drag and drop it here"
                        setFiles={(files) => handleFileChange(files)}
                        files={formik.values.file ? [formik.values.file] : []}
                        id="upload_media_file"
                        accept="image/*"
                      />
                    </Box>
                    {(formik.values.file || (isEdit && formik.values.file)) && (
                      <Box sx={{ mt: 3 }}>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          component={'h6'}
                          sx={{ color: palette.variables.greyishBlue }}
                          mb={3}
                        >
                          Files & Media
                        </Typography>
                        {renderThumbnailPreview({
                          thumbnailUrl:
                            typeof formik.values.file === 'string'
                              ? formik.values.file
                              : '',
                          thumbnailFile:
                            typeof formik.values.file === 'string'
                              ? null
                              : formik.values.file,
                          onRemove: () => handleFileChange([]),
                          label: isEdit ? 'Current Uploaded Image' : undefined,
                          subLabel: isEdit
                            ? 'Existing Image from Sub Section'
                            : undefined,
                          removable: !!formik.values.file,
                        })}
                      </Box>
                    )}
                  </>
                )}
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
                    disabled={loading}
                  >
                    {loading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : isEdit ? (
                      'Update'
                    ) : (
                      'Add'
                    )}
                  </CustomButton>
                </Box>
              </Box>
            </Box>
          </form>
        )}
      </Box>
    </ReusableModal>
  );
};

AddEditModal.propTypes = { isModalOpen: PropTypes.bool.isRequired, setIsModalOpen: PropTypes.func.isRequired, isEdit: PropTypes.bool.isRequired, id: PropTypes.number || PropTypes.string, parentId: PropTypes.number, isSubsection: PropTypes.bool, fetchData: PropTypes.func, };

export default AddEditModal;