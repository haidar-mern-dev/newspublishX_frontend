import * as Yup from 'yup';

// Validation helper for select objects
const validateSelectObject = (fieldName) =>
  Yup.object()
    .required(`${fieldName} is required`)
    .test(
      'has-value',
      `${fieldName} is required`,
      (v) => v && v.value !== undefined && v.value !== null && v.value !== ''
    );

// Validation schema for duplicate management form
export const duplicateManagementValidationSchema = Yup.object({
  presetName: Yup.string().required('Preset name is required'),
  source: Yup.object({
    channel: validateSelectObject('Source channel'),
    section: validateSelectObject('Source section'),
    status: validateSelectObject('Source status'),
    storyFlag: validateSelectObject('Source story flag'),
    fromDate: Yup.string().nullable().required('Source from date is required'),
    toDate: Yup.string().nullable().required('Source to date is required'),
  }),
  destination: Yup.object({
    channel: validateSelectObject('Destination channel'),
    section: validateSelectObject('Destination section'),
    status: validateSelectObject('Destination status'),
    storyFlag: validateSelectObject('Destination story flag'),
    changeOriginalArticleStatus: validateSelectObject(
      'Change original article status'
    ),
  }),
});

// Initial form values
export const duplicateManagementInitialValues = {
  presetName: '',
  source: {
    channel: null,
    section: null,
    subSection: null,
    status: null,
    storyFlag: null,
    fromDate: null,
    toDate: null,
  },
  destination: {
    channel: null,
    section: null,
    subSection: null,
    status: null,
    storyFlag: null,
    changeOriginalArticleStatus: null,
  },
  radioGroup: 1,
  excludeDuplicate: false,
};

// Transform form values to API payload
export const transformToApiPayload = (values, viewId) => ({
  id: viewId,
  name: values.presetName,
  source: {
    publication_id: values.source.channel.value,
    section_id: values.source.section.value,
    sub_section_id: values?.source?.subSection?.value || null,
    article_status_id: values.source.status.value,
    article_flag_id: values.source.storyFlag.value,
    issue_date: 'date_range',
    date_from: values.source.fromDate,
    date_to: values.source.toDate,
    reserved_articles: false,
  },
  destination: {
    publication_id: values.destination.channel.value,
    section_id: values.destination.section.value,
    article_status_id: values.destination.status.value,
    sub_section_id: values?.destination?.subSection?.value || null,
    article_flag_id: values.destination.storyFlag.value,
    changed_article_status_id:
      values.destination.changeOriginalArticleStatus.value,
    copy_images: values.radioGroup === 1 ? 'linked_images' : 'original_images',
  },
});

// Transform API response to form values
export const transformFromApiResponse = (data) => {
  const property = data.property || {};
  const source = property.source || {};
  const destination = property.destination || {};

  return {
    presetName: data.dp_name || '',
    source: {
      channel: source.publication
        ? {
            value: source.publication.PUB_ID,
            label: source.publication.PUB_NAME,
          }
        : null,
      section: source.section
        ? {
            value: source.section.SEC_ID,
            label: source.section.SEC_NAME,
          }
        : null,
      subSection: source.sub_section
        ? {
            value: source.sub_section.subs_id,
            label: source.sub_section.subs_name,
          }
        : null,
      status: source.status
        ? {
            value: source.status.STA_ID,
            label: source.status.STA_NAME,
          }
        : null,
      storyFlag: source.article_flag
        ? {
            value: source.article_flag.af_id,
            label: source.article_flag.af_value,
          }
        : null,
      fromDate: source.date_from || null,
      toDate: source.date_to || null,
    },
    destination: {
      channel: destination.publication
        ? {
            value: destination.publication.PUB_ID,
            label: destination.publication.PUB_NAME,
          }
        : null,
      section: destination.section
        ? {
            value: destination.section.SEC_ID,
            label: destination.section.SEC_NAME,
          }
        : null,
      subSection: destination.sub_section
        ? {
            value: destination.sub_section.subs_id,
            label: destination.sub_section.subs_name,
          }
        : null,
      status: destination.status
        ? {
            value: destination.status.STA_ID,
            label: destination.status.STA_NAME,
          }
        : null,
      storyFlag: destination.article_flag
        ? {
            value: destination.article_flag.af_id,
            label: destination.article_flag.af_value,
          }
        : null,
      changeOriginalArticleStatus: destination.status_on_duplicate
        ? {
            value: destination.status_on_duplicate.STA_ID,
            label: destination.status_on_duplicate.STA_NAME,
          }
        : null,
    },
    radioGroup: destination.copy_images === 'linked_images' ? 1 : 2,
    excludeDuplicate: source.reserved_articles || false,
  };
};

// Helper to get field props for formik
export const getFieldProps = (formik, side, field) => ({
  name: `${side}.${field}`,
  value: formik.values[side]?.[field] || '',
  onChange: formik.handleChange,
  onBlur: formik.handleBlur,
  error: formik.touched[side]?.[field] && Boolean(formik.errors[side]?.[field]),
  helperText: formik.touched[side]?.[field] && formik.errors[side]?.[field],
});

// Transform dropdown data to select options
export const transformDropdownOptions = (data, valueKey, labelKey) =>
  data?.map((item) => ({
    value: item[valueKey],
    label: item[labelKey],
  })) || [];

// Table columns configuration
export const duplicateManagementTableColumns = [
  {
    label: 'ID',
    key: 'id',
    type: 'text',
    render: (value) => value?.id || 'N/A',
  },
  {
    label: 'Preset',
    key: 'preset',
    type: 'text',
    render: (value) => value?.preset || 'N/A',
  },
];

// Transform table data from API response
export const transformTableData = (data) =>
  (data || []).map((item) => ({
    id: item.dp_id,
    preset: item.dp_name,
  }));
