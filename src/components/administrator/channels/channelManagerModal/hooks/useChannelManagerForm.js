import { useFormik } from 'formik';
import { useCallback, useEffect, useState } from 'react';
import * as Yup from 'yup';
import { 
  formatChannelManagerData, 
  parseTimePreservingHHmm, 
  setArrayFormikToBoolean, 
  setEditionFormikValue, 
  setNPressPresetFormikValue, 
  setPresetFormikValue
 } from '../../../../../utils/channelManagerUtils';

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  language: Yup.object().required('Language is required'),
  initials: Yup.string().max(10, 'Initials must be 10 characters or less'),
});

const initialFormValues = {
  name: '',
  type: '',
  macros_ids: [],
  macros_preset_ids: [],
  social: [],
  info: '',
  language: '',
  reference: '',
  retouch_images: '',
  enable_fck_editor: false,
  initials: '',
  dir: '',
  npressxt_presets_id: '',
  issue_on: '',
  time_from: '',
  time_to: '',
  disable_page_plan: false,
  show_folding_line: false,
  enable_channels: false,
  image_alt_data: false,
  image_cms_data: false,
  hide_reserved_images_default_value: false,
  support_indesign_server: false,
  auto_assignment_generate: false,
  page_status_ids: [],
  story_ids: [],
  image: null,
  website_url: '',
  website_preview_url: '',
  section_language: '',
  menu_link: '',
  image_crop_sizes: '',
  columns_per_page: '',
  related_channels_ids: [],
  intermediate_page: false,
  vod_support: false,
  push_notification_title: '',
  email_notification_from_name: '',
  email_notification_from_email: '',
  watermark: null,
  support_of_chinese_display: false,
  facebook_app_id: '',
  facebook_app_secret: '',
  facebook_access_token: '',
  facebook_page_id: '',
  character_limit: '',
  twitter_consumer_key: '',
  twitter_consumer_password: '',
  twitter_application_token: '',
  twitter_auth_token_secret: '',
  sms_sc: '',
  sms_url: '',
  sms_password: '',
  sms_username: '',
  sms_coding: '',
  status: [],
  template_publication_articles: [],
  default_template_story: '',
  edition_ids: [],
  update_article_issue_date: false,
  component_editor: false,
  preset_id: '',
  ai_stylebook_id: '',
};

export const useChannelManagerForm = (
  id,
  data,
  channelsType,
  language,
  macrosList,
  macrosPresetList,
  reTouchImages,
  nPressXTPresetList,
  editionList,
  documentSizePresetList,
  aiStylebooksList,
  showError,
  updateChannelManagerData,
  navigateBack,
  uploadFile,
  activeList,
  platforms,
  setPreview,
  setWaterMarkPreview,
) => {
  const [items, setItems] = useState([
    { id: '1', label: 'Nation' },
    { id: '2', label: 'test abed' },
    { id: '3', label: 'Last Page' },
    { id: '4', label: 'Technology' },
    { id: '5', label: 'test' },
    { id: '6', label: 'Ramadan' },
    { id: '7', label: 'Thursday' },
    { id: '8', label: 'World' },
  ]);

  const formik = useFormik({
    initialValues: initialFormValues,
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const params = formatChannelManagerData(id, values, activeList, platforms?.print);
      console.log('Submitting channel manager data:', params);

      const result = await updateChannelManagerData(params);
      if (result.success) {
        formik.resetForm();
        navigateBack();
      }

      setSubmitting(false);
    },
  });

  const moveItem = useCallback((fromIndex, toIndex) => {
    const updatedItems = [...items];
    const [movedItem] = updatedItems.splice(fromIndex, 1);
    updatedItems.splice(toIndex, 0, movedItem);
    setItems(updatedItems);
  }, [items]);

  const handleDelete = useCallback((id) => {
    setItems(items.filter((item) => item.id !== id));
  }, [items]);

  const handleFileChange = useCallback((selectedFiles, setPreview, key) => {
    if (selectedFiles.length !== 1) {
      showError('Please select a single image file.');
      return;
    }

    const file = selectedFiles[0];
    uploadFile(file, setPreview, formik, key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Initialize form data when data is available
  useEffect(() => {
    if (data && channelsType) {
      const typeObj = channelsType.find(
        item => String(item.id) === String(data.pub_type)
      );
      const lan = data?.PUB_LANGUAGE ?
        language.find(item => item.lm_main_type === data.PUB_LANGUAGE || item.lm_id === Number(data.PUB_LANGUAGE))
        : '';
      const macroOptions = Array.isArray(data?.properties?.enabled_macros)
        ? macrosList?.filter(item =>
          data.properties.enabled_macros.includes(item.mm_id)
        )
        : [];

      const macrosPresetOption = Array.isArray(data?.properties?.enabled_macros_presets)
        ? macrosPresetList?.filter(item =>
          data.properties.enabled_macros_presets.includes(item.mp_id)
        )
        : [];
      const retouch_images = Array.isArray(data?.pub_retouch_images)
        ? reTouchImages?.filter(item =>
          data.pub_retouch_images.includes(item.sap_id)
        )
        : [];
      const sectionLanguage = data?.properties?.section_language ?
        data?.properties?.section_language === 'primary' ? { value: 'primary', label: 'Primary' } :
          { value: 'secondary', label: 'Secondary' } : '';

      if (data?.image) {
        // setPreview(data.image);
      }
      if (data?.watermark) {
        // setWaterMarkPreview(data.watermark);
      }

      formik.setValues({
        ...formik.initialValues,
        name: data?.PUB_NAME || '',
        info: data?.PUB_INFO || '',
        macros_ids: macroOptions
          ? macroOptions.map((macro) => ({ value: macro.mm_id, label: macro.mm_value }))
          : [],
        dir: data?.PUB_DIR ? {
          value: data.PUB_DIR,
          label: data.PUB_DIR.toUpperCase()
        } : '',
        initials: data?.PUB_INITIALS || '',
        language: lan ? { value: lan.lm_id, label: lan.lm_lang_name } : '',
        type: typeObj ? { value: typeObj.id + 1, label: typeObj.value } : '',
        time_from: data?.pub_time_from ? parseTimePreservingHHmm(data.pub_time_from) : null,
        time_to: data?.pub_time_to ? parseTimePreservingHHmm(data.pub_time_to) : null,
        issue_on: data?.pub_issue_on ? {
          value: data.pub_issue_on,
          label: data.pub_issue_on.charAt(0).toUpperCase()
            + data.pub_issue_on.slice(1)
        } : '',
        character_limit: data?.pub_char_limit || '',
        disable_page_plan: !!data?.disable_page_plan || false,
        enable_fck_editor: !!data?.enable_fck_editor || false,
        website_url: data?.website_url || '',
        website_preview_url: data?.website_preview_url || '',
        reference: data?.pub_reference || '',
        preset_id: data?.pub_preset_id ?
          setPresetFormikValue(data?.pub_preset_id, documentSizePresetList) : '',
        vod_support: !!data?.pub_vod_support,
        enable_edition: !!data?.pub_enable_editions,
        npressxt_presets_id: data?.pub_npressxt_presets_id ?
          setNPressPresetFormikValue(data?.pub_npressxt_presets_id, nPressXTPresetList) : '',
        retouch_images: retouch_images
          ? retouch_images.map((macro) => ({ value: macro.sa_id, label: macro.sa_code }))
          : '',
        support_indesign_server: !!data?.pub_support_indesign_server,
        auto_assignment_generate: !!data?.pub_auto_assignment_generate,
        support_of_chinese_display: data?.properties?.support_of_chinese_display?.length > 0 ?
          setArrayFormikToBoolean(data?.properties?.support_of_chinese_display) : false,
        image_cms_data: data?.properties?.image_cms_data?.length > 0 ?
          setArrayFormikToBoolean(data?.properties?.image_cms_data) : false,
        hide_reserved_images_default_value: data?.properties?.hide_reserved_images_default_value?.length > 0 ?
          setArrayFormikToBoolean(data?.properties?.hide_reserved_images_default_value) : false,
        image_alt_data: data?.properties?.image_alt_data?.length > 0 ?
          setArrayFormikToBoolean(data?.properties?.image_alt_data) : false,
        edition_ids: data?.properties?.pub_editions?.length > 0 ?
          setEditionFormikValue(data?.properties?.pub_editions, editionList) : [],
        show_folding_line: data?.properties?.show_folding_line?.length > 0 ?
          setArrayFormikToBoolean(data?.properties?.show_folding_line) : false,
        pub_npressxt_presets_id: data?.properties?.npressxt_presets_id?.length > 0 ?
          setArrayFormikToBoolean(data?.properties?.npressxt_presets_id) : false,
        update_article_issue_date: data?.properties?.update_article_issue_date?.length > 0 ?
          setArrayFormikToBoolean(data?.properties?.update_article_issue_date) : false,
        sms_url: data?.properties?.sms_url,
        sms_username: data?.properties?.sms_username,
        sms_password: data?.properties?.sms_password,
        sms_coding: data?.properties?.sms_coding,
        sms_sc: data?.properties?.sms_sc,
        default_template_story: data?.properties?.default_selected_template || '',
        template_publication_articles: data?.properties?.template_story_ids || [],
        twitter_consumer_key: data?.properties?.twitter_consumer_key,
        twitter_consumer_password: data?.properties?.twitter_consumer_password,
        twitter_application_token: data?.properties?.twitter_application_token,
        twitter_auth_token_secret: data?.properties?.twitter_auth_token_secret,
        intermediate_page: !!data?.properties?.pub_intermediate_page,
        section_language: sectionLanguage,
        facebook_app_id: data?.properties?.facebook_app_id,
        facebook_app_secret: data?.properties?.facebook_app_secret,
        facebook_access_token: data?.properties?.facebook_access_token,
        facebook_page_id: data?.properties?.facebook_page_id,
        social: data?.properties?.enabled_social || [],
        image_crop_sizes: data?.properties?.image_crop_sizes,
        columns_per_page: data?.properties?.columns_per_page ?
          data?.properties?.columns_per_page[0] : '',
        enabled_social_field: data?.properties?.social_field,
        component_editor: data?.properties?.component_editor,
        menu_link: data?.properties?.menu_link,
        push_notification_title: data?.properties?.push_notification_title,
        email_notification_from_name: data?.properties?.email_notification_from_name,
        email_notification_from_email: data?.properties?.email_notification_from_email,
        image: data?.image || null,
        watermark: data?.watermark || null,
        macros_preset_ids: macrosPresetOption
          ? macrosPresetOption.map((macro) => ({ value: macro.mp_id, label: macro.mp_name }))
          : [],
        status: data?.statuses?.map((status) =>
          ({ value: status.STA_ID, label: status.STA_NAME })) || [],
        ai_stylebook_id: data?.ai_stylebook ?
          aiStylebooksList?.find(item => item.id === data?.ai_stylebook?.id) : '',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    data,
    channelsType,
    language,
    macrosList,
    macrosPresetList,
    reTouchImages,
    nPressXTPresetList,
    editionList,
    documentSizePresetList,
    aiStylebooksList,
  ]);

  return {
    formik,
    items,
    setItems,
    moveItem,
    handleDelete,
    handleFileChange,
  };
}; 