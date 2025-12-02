// Constants for content type form options
export const yesNoOptions = [
  { value: 1, label: "Yes" },
  { value: 0, label: "No" },
];

export const componentVisibilityOptions = [
  { value: "media", label: "Media" },
  { value: "polls", label: "Polls" },
  { value: "related_stories", label: "Related stories" },
];

export const editorTypeOptions = [
  { value: 'ckeditor', label: 'CKEditor' },
  { value: 'editorjs', label: 'Editor.js' },
  { value: 'none', label: 'None' },
];

// Default custom fields for new content types
export const defaultCustomFields = [
  { story_category_id: 1, enabled: false, mandatory: false },
  { story_category_id: 2, enabled: false, mandatory: false },
  { story_category_id: 3, enabled: false, mandatory: false },
  { story_category_id: 4, enabled: false, mandatory: false },
  { story_category_id: 5, enabled: false, mandatory: false },
];

// Helper function to map validation array to form fields
export const mapValidationsToFormFields = (validations = []) => {
  const vMap = validations.reduce((acc, v) => {
    if (v && v.type != null) acc[v.type] = v.value;
    return acc;
  }, {});

  return {
    required_images: vMap.required_images ?? '',
    required_web_stories: vMap.required_web_stories ?? '',
    required_videos: vMap.required_videos ?? '',
    require_related_articles: typeof vMap.require_related_articles !== 'undefined'
      ? { value: Number(vMap.require_related_articles), label: Number(vMap.require_related_articles) === 1 ? 'Yes' : 'No' }
      : '',
    require_title: typeof vMap.require_title !== 'undefined'
      ? { value: Number(vMap.require_title), label: Number(vMap.require_title) === 1 ? 'Yes' : 'No' }
      : '',
    require_body: typeof vMap.require_body !== 'undefined'
      ? { value: Number(vMap.require_body), label: Number(vMap.require_body) === 1 ? 'Yes' : 'No' }
      : '',
    require_subtitle: typeof vMap.require_subtitle !== 'undefined'
      ? { value: Number(vMap.require_subtitle), label: Number(vMap.require_subtitle) === 1 ? 'Yes' : 'No' }
      : '',
    require_byline: typeof vMap.require_byline !== 'undefined'
      ? { value: Number(vMap.require_byline), label: Number(vMap.require_byline) === 1 ? 'Yes' : 'No' }
      : '',
  };
};

// Helper function to map allowed publications to form format
export const mapAllowedPublicationsToForm = (allowedPublications = [], channels = []) => {
  if (!Array.isArray(allowedPublications)) return [];
  
  return allowedPublications.map((pub) => {
    if (pub && typeof pub === 'object' && ('PUB_ID' in pub)) {
      return { value: String(pub.PUB_ID), label: pub.PUB_NAME };
    }
    
    const channel = channels.find((ch) => String(ch.PUB_ID) === String(pub));
    return channel
      ? { value: String(channel.PUB_ID), label: channel.PUB_NAME }
      : { value: String(pub), label: String(pub) };
  });
};

// Helper function to map visible components to form format
export const mapVisibleComponentsToForm = (visibleComponents = []) => {
  if (!Array.isArray(visibleComponents)) return [];
  
  return visibleComponents.map((key) => 
    componentVisibilityOptions.find((opt) => opt.value === key) || { value: key, label: key }
  );
};

// Helper function to build submit payload
export const buildSubmitPayload = (values, customFields, isEdit, id) => {
  return {
    id: isEdit ? Number(id) : undefined,
    name: values.name,
    secondary_name: values.secondaryName,
    editor_type: values.editor_type?.value || values.editor_type || 'ckeditor',
    allowed_publications: Array.isArray(values.allowedPublications)
      ? values.allowedPublications.map((p) => String(p.value))
      : [],
    visible_components: Array.isArray(values.visible_components)
      ? values.visible_components.map((c) => c.value)
      : [],
    custom_fields: customFields,
    validations: [
      { type: 'require_title', value: Number(values.require_title?.value ?? 0) },
      { type: 'require_body', value: Number(values.require_body?.value ?? 0) },
      { type: 'require_byline', value: Number(values.require_byline?.value ?? 0) },
      { type: 'required_images', value: Number(values.required_images || 0) },
      { type: 'require_related_articles', value: Number(values.require_related_articles?.value ?? 0) },
    ],
  };
};
