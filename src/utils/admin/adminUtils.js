export const isValidHexColor = (color) => {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
};

export const formatDropdownOptions = (
  screenTypes,
  languages,
  newsFilters,
  channels,
  sections
) => ({
  screenTypes:
    screenTypes?.map((type) => ({
      value: type.id,
      label: type.value,
    })) || [],
  languages:
    languages?.map((lang) => ({
      value: lang.lm_id,
      label: lang.lm_lang_name,
    })) || [],
  newsFilters:
    newsFilters?.map((filter) => ({
      value: filter.id,
      label: filter.title,
    })) || [],
  channels:
    channels?.map((channel) => ({
      value: channel.PUB_ID,
      label: channel.PUB_NAME,
    })) || [],
  sections:
    sections?.map((section) => ({
      value: section.SEC_ID,
      label: section.SEC_NAME,
    })) || [],
});

export const formatScreenPayload = (formData) => ({
  type: formData?.screen_type?.value || formData?.screen_type,
  lang: formData?.language?.value || formData?.language,
  publication_ids: [formData?.channel_id?.value || formData?.channel_id],
  section_id: [formData?.section_id?.value || formData?.section_id],
  news_filter_id: formData?.news_filter_id?.value || '',
  refresh_rate: Number(formData?.refresh_rate),
  font_size: Number(formData?.font_size),
  display_latest_news: Boolean(formData?.display_latest_news),
  display_thumbnails: formData?.display_thumbnails,
  allowed_ip: formData?.allowed_ip,
  screen_url: formData?.screen_url,
  font_color: formData?.font_color,
  background_color: formData?.background_color,
  issue_date: formData?.issue_date,
  name: formData?.name,
});

export const initialScreenFormData = {
  screen_url: '',
  screen_type: '',
  name: '',
  language: '',
  allowed_ip: '',
  font_size: '',
  font_color: '',
  background_color: '',
  channel_id: '',
  section_id: '',
  refresh_rate: '',
  issue_date: new Date(),
  news_filter_id: '',
  display_latest_news: false,
};

export const formatEditFormData = (currentItem, formattedOptions) => ({
  screen_id: currentItem?.sc_id,
  name: currentItem?.sc_name || '',
  screen_type:
    formattedOptions.screenTypes.find(
      (type) => type.value === currentItem?.sc_type
    ) || '',
  language:
    formattedOptions.languages.find(
      (lang) => lang.value === currentItem?.properties?.lang?.lm_id
    ) || '',
  refresh_rate: currentItem?.properties?.refresh_rate?.toString() || '',
  font_size: currentItem?.properties?.font_size?.toString() || '',
  display_latest_news: currentItem?.properties?.display_latest_news ?? false,
  allowed_ip: currentItem?.properties?.allowed_ip || '',
  screen_url: currentItem?.properties?.logo || '',
  font_color: currentItem?.properties?.font_color || '',
  background_color: currentItem?.properties?.background_color || '',
  channel_id:
    formattedOptions.channels.find(
      (channel) =>
        channel.value === currentItem?.properties?.publication?.PUB_ID
    ) || '',
  section_id:
    formattedOptions.sections.find(
      (section) => section.value === currentItem?.properties?.section?.SEC_ID
    ) || '',
  issue_date: currentItem?.properties?.issue_date
    ? new Date(currentItem.properties.issue_date)
    : new Date(),
  news_filter_id:
    formattedOptions.newsFilters.find(
      (filter) => filter.value === currentItem?.properties?.news_filter_id
    ) || '',
});


export const formatMaintenanceList = (actionsList) => {
  return actionsList.map((action) => ({
    value: action.key,
    label: action.name,
  }));
};

// Company details utilities
export const formatCompanyDetailsFormState = (data = {}) => ({
  name: data.mc_name || '',
  address: data.mc_address || '',
  phone: data.mc_phone || '',
  website: data.mc_website || '',
  email: data.mc_email || '',
  comments: data.mc_comments || '',
  country: data.mc_country || '',
  mobile: data.mc_mobile || '',
  facebook: data.mc_facebook || '',
  twitter: data.mc_twitter || '',
  youtube: data.mc_youtube || '',
  linkedin: data.mc_linkedin || '',
});

export const buildCompanyDetailsPayload = (formState) => ({
  name: formState.name,
  address: formState.address,
  phone: formState.phone,
  website: formState.website,
  email: formState.email,
  comments: formState.comments,
  country_id: 1, // update this if needed
  mobile: formState.mobile,
  facebook: formState.facebook,
  twitter: formState.twitter,
  youtube: formState.youtube,
  linkedin: formState.linkedin,
  _method: 'put',
});