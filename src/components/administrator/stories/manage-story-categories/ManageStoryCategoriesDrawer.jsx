import {
  Box,
  CircularProgress,
  Grid,
  SwipeableDrawer,
  Typography
} from '@mui/material';
import { useFormik } from 'formik';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { endPoints } from '../../../../api/endpoints';
import { getApiCallSafe, postApiCallSafe, putApiCallSafe } from '../../../../api/methods';
import {
  setDropdownCategoriesTypesList,
  setCategoriesChannelTypeList,
  setRolesList,
  setCategoriesLinkToList,
  setDropdownChannelsList
} from '../../../../store/actions/dropdownActions';
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomLabel,
  CustomSelect,
  CustomTextarea
} from "../../../ui";

const ManageStoryCategoriesDrawer = ({
  isModalOpen,
  setIsModalOpen,
  isEdit,
  id,
  clearId,
  isView,
  fetchData,
}) => {
  const dispatch = useDispatch();
  const {
    roles = [],
    categoriesChannelType = [],
    categoriesTypes = [],
    categoriesLinkTo = [],
    channels = [],
  } = useSelector((state) => state.dropdown.dropdownData);
  const [isLoading, setIsLoading] = useState(false);
  const [isAiAssist, setIsAiAssist] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: '',
      secondaryLanguageTranslation: '',
      xmlName: '',
      required: false,
      isHidden: false,
      inPopPup: false,
      text: '',
      fillOnTyping: false,
      aiAssist: false,
      aiPrompt: '',
      allowFilterByCustomFields: false,
      emptyNonDraggedOnSynchronize: false,
      order: '',
      reference: '',
      defaultValue: '',
      size: '',
      linkedTo: '',
      limit: '',
      excludeDuplicate: false,
      channelType: [],
      channel_ids: [],
      role: [],
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      secondaryLanguageTranslation: Yup.string().required('Secondary Language Translation is required'),
      xmlName: Yup.string().required('XML Name is required'),
      text: Yup.object().required('Text is required'),
      linkedTo: Yup.object().required('Linked To is required'),
      order: Yup.number().required('Order is required').positive().integer(),
      reference: Yup.string().required('Reference is required'),
      defaultValue: Yup.string().required('Default Value is required'),
      isHidden: Yup.boolean().oneOf([true], 'Is Hidden is required'),
      inPopPup: Yup.boolean().oneOf([true], 'In PopPup is required'),
      fillOnTyping: Yup.boolean().oneOf([true], 'Fill On Typing is required'),
      allowFilterByCustomFields: Yup.boolean().oneOf([true], 'Allow Filter By Custom Fields is required'),
      emptyNonDraggedOnSynchronize: Yup.boolean().oneOf([true], 'Empty Non Dragged On Synchronize is required'),
      excludeDuplicate: Yup.boolean().oneOf([true], 'Exclude Duplicate is required'),
      size: Yup.number().required('Size is required').positive().integer(),
      limit: Yup.number().required('Limit is required').positive().integer(),
      channelType: Yup.array()
        .min(1, 'Channel Type is required')
        .required('Channel Type is required'),
      role: Yup.array()
        .min(1, 'Role is required')
        .required('Role is required'),
      aiPrompt: Yup.string().when('aiAssist', {
        is: true,
        then: (schema) => schema.required('AI Prompt is required'),
        otherwise: (schema) => schema.notRequired(),
      }),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      const payload = {
        name: values.name,
        secondary_name: values.secondaryLanguageTranslation,
        xml_name: values.xmlName,
        ai_assist_prompt: values.aiPrompt,
        is_required: values.required,
        is_hidden: values.isHidden,
        is_popup: values.inPopPup,
        type: values.text?.value,
        fill_on_typing: values.fillOnTyping,
        ai_assist: values.aiAssist,
        allow_filter_by_custom_fields: values.allowFilterByCustomFields,
        empty_non_dragged_on_synchronize: values.emptyNonDraggedOnSynchronize,
        order: values.order,
        reference: values.reference,
        default_value: values.defaultValue,
        size: values.size,
        linked_to: values.linkedTo?.value,
        limit: values.limit,
        exclude_duplicate: values.excludeDuplicate,
        channel_type: values.channelType.map(item => item.value),
        channel_ids: values.channel_ids.map(item => item.value),
        role_ids: values.role.map(item => item.value),
      };

      if (isEdit) {
        payload.id = id;
        const res = await putApiCallSafe(endPoints.admin.updateStoryCategories, payload);
        if (res?.success) {
          toast.success('Story Category updated successfully');
          setIsModalOpen(false);
          resetForm();
          clearId();
          fetchData();
        } else {
          toast.error('Something went wrong while updating');
        }
      } else {
        const res = await postApiCallSafe(endPoints.admin.addStoryCategories, payload);
        if (res?.success) {
          toast.success('Story Category added successfully');
          setIsModalOpen(false);
          resetForm();
          clearId();
          fetchData();
        } else {
          toast.error('Something went wrong while adding');
        }
      }
      setSubmitting(false);
    },
  });

  const mapApiDataToFormik = (apiData) => ({
    name: apiData.ac_value || '',
    secondaryLanguageTranslation: apiData.ac_info || '',
    xmlName: apiData.ac_xml_name || '',
    required: Boolean(apiData.ac_is_mandatory),
    isHidden: Boolean(apiData.ac_is_hidden),
    inPopPup: Boolean(apiData.ac_in_popup),
    text: apiData.ac_type
      ? { value: apiData.ac_type.key, label: apiData.ac_type.name }
      : '',
    fillOnTyping: Boolean(apiData.ac_fill_on_typing),
    aiAssist: Boolean(apiData.ac_ai_assist),
    aiPrompt: apiData.ac_ai_assist_prompt || '',
    allowFilterByCustomFields: Boolean(apiData.ac_allow_filter_by_custom_fields),
    emptyNonDraggedOnSynchronize: Boolean(apiData.ac_empty_non_dragged_on_synchronize),
    order: apiData.ac_order || '',
    reference: apiData.ac_reference || '',
    defaultValue: apiData.ac_default_value || '',
    size: apiData.ac_size || '',
    linkedTo: apiData.ac_linked_to
      ? {
        value: apiData.ac_linked_to.ac_id,
        label: apiData.ac_linked_to.ac_value
      }
      : '',
    limit: apiData.ac_limit || '',
    excludeDuplicate: Boolean(apiData.ac_exclude_duplicate),
    channelType: apiData.ac_channel_type
      ? apiData.ac_channel_type.map(item => ({
        value: item.key,
        name: item.name,
      }))
      : [],
    channel_ids: (apiData.publications || apiData.ac_channels || apiData.ac_publications || [])
      .map(channel => ({
        value: channel.PUB_ID,
        label: channel.PUB_NAME
      })),
    role: apiData.ac_roles ? apiData.ac_roles.map(r => {
      return ({ value: r.RoleID, label: r.RoleID })
    }) : [],
  });

  const getDataById = async (id) => {
    setIsLoading(true);
    const response = await getApiCallSafe(
      endPoints.admin.getStoryCategoriesById,
      { id: id }
    );
    if (response?.success) {
      formik.setValues(mapApiDataToFormik(response?.data));
      if (response?.data.ac_ai_assist) setIsAiAssist(true);
    } else {
      toast.error('Unable to fetch data');
    }
    setIsLoading(false);
  }

  const fetchCategoriesChannelTypes = async () => {
    const res = await getApiCallSafe(
      endPoints.admin.getStoryCategoriesChannelTypes
    );
    if (res?.success)
      dispatch(setCategoriesChannelTypeList(res.data));
  };

  const fetchChannels = useCallback(async () => {
    try {
      const res = await getApiCallSafe(endPoints.storiesPrepare.publications);
      if (res.success) {
        dispatch(setDropdownChannelsList(res.data));
      }
    } catch (error) {
      toast.error('something went wrong while fetching channel', error);
    }
  }, [dispatch]);

  const fetchTypes = async () => {
    const res = await getApiCallSafe(
      endPoints.admin.getStoryCategoriesTypes
    );
    if (res?.success)
      dispatch(setDropdownCategoriesTypesList(res.data));
  };

  const fetchRolesList = async () => {
    const res = await getApiCallSafe(endPoints.admin.getRoles);
    if (res?.success)
      dispatch(setRolesList(res.data));
  };

  const fetchLinkToList = async () => {
    const res = await getApiCallSafe(endPoints.admin.getStoryCategoriesLinkTo);
    if (res?.success)
      dispatch(setCategoriesLinkToList(res.data));
  };

  useEffect(() => {
    if (categoriesChannelType.length === 0) {
      fetchCategoriesChannelTypes();
    }
    if (categoriesTypes.length === 0) {
      fetchTypes();
    }
    if (roles.length === 0) {
      fetchRolesList();
    }
    if (categoriesLinkTo.length === 0) {
      fetchLinkToList();
    }
    if (channels.length === 0) {
      fetchChannels();
    }
  }, []);

  useEffect(() => {
    if (id) {
      getDataById(id);
    } else {
      formik.resetForm();
    }
  }, [id]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    clearId();
  };
  return (
    <SwipeableDrawer
      anchor='right'
      open={isModalOpen}
      onClose={handleCloseModal}
    >
      <form onSubmit={formik.handleSubmit}>
        {isLoading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="400px"
            width='65vw'
          >
          <CircularProgress />
          </Box>
      ) : (
      <Box
        sx={{
          padding: "24px",
          width: '65vw',
          height: '97vh',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          <Typography variant="h6" component="h2">
            {isEdit ? 'Edit Manage Story Category'
              : isView ? 'View Manage Story Category'
                : 'Add Manage Story Category'
            }
          </Typography>
          <X onClick={handleCloseModal} />
        </Box>
        <Box sx={{ maxHeight: '90%', overflowY: 'auto', marginBottom: '14px' }}>
          <Grid container spacing={8} >
            <Grid item xs={4}>
              <CustomInput
                label="Name"
                disabled={isView}
                id="name"
                name="name"
                required={false}
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomLabel label="Secondary Language Translation" size="medium" required />
              <CustomInput
                id="secondaryLanguageTranslation"
                name="secondaryLanguageTranslation"
              required
                disabled={isView}
                value={formik.values.secondaryLanguageTranslation}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.secondaryLanguageTranslation && Boolean(formik.errors.secondaryLanguageTranslation)}
                helperText={formik.touched.secondaryLanguageTranslation && formik.errors.secondaryLanguageTranslation}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomInput
                label="Xml Name"
                disabled={isView}
                id="xmlName"
                name="xmlName"
                required={false}
                value={formik.values.xmlName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.xmlName && Boolean(formik.errors.xmlName)}
                helperText={formik.touched.xmlName && formik.errors.xmlName}
              />
            </Grid>
            <Grid item xs={4} >
              <CustomCheckbox
                label="Required"
                disabled={isView}
                name="required"
                checked={formik.values.required}
                onChange={formik.handleChange}
              />
            </Grid>
            <Grid item xs={4} >
              <CustomCheckbox
                label="Is Hidden"
                required
                name="isHidden"
                disabled={isView}
                checked={formik.values.isHidden}
                onChange={formik.handleChange}
              // onChange={(e) => setApplyOriginalSection(e.target.checked)}
              />
            </Grid>
            <Grid item xs={4} >
              <CustomCheckbox
                label="In PopPup"
                required
                disabled={isView}
                name="inPopPup"
                checked={formik.values.inPopPup}
                onChange={formik.handleChange}
              // onChange={(e) => setApplyOriginalSection(e.target.checked)}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomSelect
                isMultiple={false}
                name="text"
                label="Text"
                disabled={isView}
                required={false}
                options={categoriesTypes.map((item) => ({ label: item.name, value: item.key }))}
                value={formik.values.text}
                onChange={formik.handleChange}
                // onBlur={formik.handleBlur}
                error={formik.touched.text && Boolean(formik.errors.text)}
                helperText={formik.touched.text && formik.errors.text}

              //  onBlur={formik.handleBlur}
              // error={formik.touched.xmlName && Boolean(formik.errors.xmlName)}
              // helperText={formik.touched.xmlName && formik.errors.xmlName}
              />
            </Grid>
            <Grid item xs={4} sx={{ marginTop: '20px' }}>
              <CustomCheckbox
                label="Fill On Typing"
                required
                disabled={isView}
                name="fillOnTyping"
                checked={formik.values.fillOnTyping}
                onChange={formik.handleChange}
              // onChange={(e) => setApplyOriginalSection(e.target.checked)}
              />
            </Grid>
            <Grid item xs={4} sx={{ marginTop: '20px' }}>
              <CustomCheckbox
                label="Ai Assist"
                name="aiAssist"
                disabled={isView}
                checked={formik.values.aiAssist}
                onChange={(e) => {
                  setIsAiAssist(e.target.checked)
                  formik.handleChange(e)
                  // setApplyOriginalSection(e.target.checked)
                }
                }
              />
            </Grid>
            {isAiAssist && <Grid item xs={4}>
              <CustomTextarea
                label="Ai Prompt"
                disabled={isView}
                name="aiPrompt"
                size='medium'
                value={formik.values.aiPrompt}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.aiPrompt && Boolean(formik.errors.aiPrompt)}
                helperText={formik.touched.aiPrompt && formik.errors.aiPrompt}
              />
            </Grid>}
            <Grid item xs={4} sx={{ marginTop: '20px' }}>
              <CustomCheckbox
                label="Allow Filter By Custom Fields"
                required
                name="allowFilterByCustomFields"
                disabled={isView}
                checked={formik.values.allowFilterByCustomFields}
                onChange={formik.handleChange}
              />
            </Grid>
            <Grid item xs={4} sx={{ marginTop: '20px' }}>
              <CustomCheckbox
                label="Empty Non Dragged On Synchronize"
                required
                name="emptyNonDraggedOnSynchronize"
                disabled={isView}
                checked={formik.values.emptyNonDraggedOnSynchronize}
                onChange={formik.handleChange}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomInput
                label="Order"
                id="order"
                name="order"
                disabled={isView}
                type='number'
                value={formik.values.order}
                onChange={formik.handleChange}
                onBlur={formik.order}
                error={formik.touched.order && Boolean(formik.errors.order)}
                helperText={formik.touched.order && formik.errors.order}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomInput
                label="Reference"
                id="reference"
                disabled={isView}
                name="reference"
                value={formik.values.reference}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.reference && Boolean(formik.errors.reference)}
                helperText={formik.touched.reference && formik.errors.reference}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomInput
                label="Default Value"
                id="defaultValue"
                name="defaultValue"
                required
                disabled={isView}
                value={formik.values.defaultValue}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.defaultValue && Boolean(formik.errors.defaultValue)}
                helperText={formik.touched.defaultValue && formik.errors.defaultValue}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomInput
                label="Size"
                id="size"
                name="size"
                disabled={isView}
                type='number'
                value={formik.values.size}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.size && Boolean(formik.errors.size)}
                helperText={formik.touched.size && formik.errors.size}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomSelect
                isMultiple={false}
                name="linkedTo"
                label="Linked To"
                disabled={isView}
                required={false}
                options={categoriesLinkTo.map((category) => ({ value: category.ac_id, label: category.ac_value }))}
                value={formik.values.linkedTo}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.linkedTo && Boolean(formik.errors.linkedTo)}
                helperText={formik.touched.linkedTo && formik.errors.linkedTo}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomInput
                label="Limit"
                id="limit"
                name="limit"
                type='number'
                disabled={isView}
                value={formik.values.limit}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.limit && Boolean(formik.errors.limit)}
                helperText={formik.touched.limit && formik.errors.limit}
              />
            </Grid>
            <Grid item xs={4} sx={{ marginTop: '20px' }}>
              <CustomCheckbox
                label="Exclude Duplicate"
                required
                name="excludeDuplicate"
                disabled={isView}
                checked={formik.values.excludeDuplicate}
                onChange={formik.handleChange}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomSelect
                isMultiple={true}
                name="channelType"
                disabled={isView}
                label="Channel Type"
              required
                options={categoriesChannelType?.map((channel) => ({
                  value: channel.key,
                  label: channel.name
                }))}
                value={formik.values.channelType}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.channelType && Boolean(formik.errors.channelType)}
                helperText={formik.touched.channelType && formik.errors.channelType}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomSelect
                isMultiple={true}
                name="channel_ids"
                disabled={isView}
                label="Channels"
                options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
                value={formik.values.channel_ids}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.channel_ids && Boolean(formik.errors.channel_ids)}
                helperText={formik.touched.channel_ids && formik.errors.channel_ids}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomSelect
                isMultiple={true}
                name="role"
                disabled={isView}
                label="Roles"
                required={false}
                options={roles?.map((role) => ({ value: role.RoleID, label: role.Name }))}
                value={formik.values.role}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.role && Boolean(formik.errors.role)}
                helperText={formik.touched.role && formik.errors.role}
              />
            </Grid>
          </Grid>
        </Box>
        {!isView && <Box sx={{
          display: 'flex',
          justifyContent: 'end',
          padding: '0px 12px',
          marginTop: '20px'
        }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            type="submit"
            loading={isLoading}
          >
            Save
          </CustomButton>
        </Box>}
      </Box>
        )}
    </form>
    </SwipeableDrawer >
  );
};

ManageStoryCategoriesDrawer.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
  id: PropTypes.number || PropTypes.string,
  isView: PropTypes.bool,
  fetchData: PropTypes.func,
  clearId: PropTypes.func,
};

export default ManageStoryCategoriesDrawer;
