export const CONTENT_TYPES = {
    TEMPLATES: 'templates',
    PAGE_LIBRARIES: 'page_libraries'
}

export const CONTENT_TYPE_LABELS = [
    {
        value: CONTENT_TYPES.TEMPLATES, 
        label: 'Templates'
    },
    {
        value: CONTENT_TYPES.PAGE_LIBRARIES,
        label: 'Page Libraries'
    }
]


/**
 * Normalizes template data to a common structure
 * @param {Object} item - Raw template data from API
 * @returns {Object} - Normalized template object
 */
const normalizeTemplateData = (item) => ({
  id: item?.qit_id,
  title: item?.qit_name,
  description: item?.qit_description,
  referenceNumber: item?.qit_reference_number,
  pages: item?.qit_page,
  numPages: item?.qit_num_pages,
  image: item?.qit_snippet || '', //Fallback image will be handled in the component
  publications: item?.publications || [],
  sections: item?.sections || [],
  templateTypes: item?.qit_template_types_id || [],
  type: CONTENT_TYPES.TEMPLATES
});

/**
 * Normalizes page library data to a common structure
 * @param {Object} item - Raw page library data from API
 * @returns {Object} - Normalized page library object
 */
const normalizePageLibraryData = (item) => ({
  id: item?.plb_id,
  title: item?.plb_name,
  description: item?.plb_description,
  referenceNumber: item?.plb_reference_number,
  pages: item?.plb_pages ? item?.plb_pages.join(',') : '',
  numPages: item?.plb_pages ? item?.plb_pages.length : 0,
  image: item?.plb_snippet || '', //Fallback image will be handled in the component
  publications: item?.publications || [],
  sections: item?.sections || [],
  templateTypes: [],
  type: CONTENT_TYPES.PAGE_LIBRARIES
});



export const normalizeData = (rawData, isTemplate = false) => {
  if (!rawData || !Array.isArray(rawData)) return [];
  
  return rawData.map((item) => 
    isTemplate ? normalizeTemplateData(item) : normalizePageLibraryData(item)
  );
};



//  Builds API payload from filters

export const buildApiPayload = (filters) => ({
  category: filters?.category?.value,
  channel_id: filters?.channel_id?.value,
  section_id: filters?.section_id?.value,
  page: filters?.page?.value,
  templateType: filters?.templateType?.value,
  referenceNo: filters?.referenceNo,
  description: filters?.description,
  name: filters?.name,
});



export const isTemplatesCategory = (filters) => 
  filters?.category?.value === CONTENT_TYPES.TEMPLATES;


export const getContentTypeLabel = (filters) => 
  isTemplatesCategory(filters) ? 'Templates' : 'Page Libraries';

export const getSingularContentTypeLabel = (filters) => 
  isTemplatesCategory(filters) ? 'Template' : 'Page Library';


export const formatTemplateFiltersForBadges = (filters) => {
  const formattedFilters = [];

  // Category filter (always show if not default)
  if (filters?.category && filters.category.value !== 'templates') {
    formattedFilters.push({
      key: filters.category.value,
      label: filters.category.label,
      type: 'category',
    });
  }

  // Channel filter
  if (filters?.channel_id) {
    formattedFilters.push({
      key: filters.channel_id.value,
      label: filters.channel_id.label,
      type: 'channel_id',
    });
  }

  // Section filter
  if (filters?.section_id) {
    formattedFilters.push({
      key: filters.section_id.value,
      label: filters.section_id.label,
      type: 'section_id',
    });
  }

  // Page filter
  if (filters?.page) {
    formattedFilters.push({
      key: filters.page.value,
      label: `Page: ${filters.page.label}`,
      type: 'page',
    });
  }

  // Template Type filter
  if (filters?.templateType) {
    formattedFilters.push({
      key: filters.templateType.value,
      label: filters.templateType.label,
      type: 'templateType',
    });
  }

  // Reference Number filter
  if (filters?.referenceNo && filters.referenceNo.trim() !== '') {
    formattedFilters.push({
      key: 'referenceNo',
      label: `Ref: ${filters.referenceNo}`,
      type: 'referenceNo',
    });
  }

  // Description filter
  if (filters?.description && filters.description.trim() !== '') {
    formattedFilters.push({
      key: 'description',
      label: `Desc: ${filters.description}`,
      type: 'description',
    });
  }

  // Name filter
  if (filters?.name && filters.name.trim() !== '') {
    formattedFilters.push({
      key: 'name',
      label: `Name: ${filters.name}`,
      type: 'name',
    });
  }

  return formattedFilters;
};

/**
 * Removes a specific filter from the filters object
 * @param {Object} filters - Current filters object
 * @param {string} filterType - Type of filter to remove
 * @returns {Object} - Updated filters object
 */
export const removeTemplateFilter = (filters, filterType) => {
  const updatedFilters = { ...filters };

  switch (filterType) {
    case 'category':
      updatedFilters.category = { label: 'Templates', value: 'templates' }; // Reset to default
      break;
    case 'channel_id':
      updatedFilters.channel_id = null;
      break;
    case 'section_id':
      updatedFilters.section_id = null;
      break;
    case 'page':
      updatedFilters.page = null;
      break;
    case 'templateType':
      updatedFilters.templateType = null;
      break;
    case 'referenceNo':
      updatedFilters.referenceNo = '';
      break;
    case 'description':
      updatedFilters.description = '';
      break;
    case 'name':
      updatedFilters.name = '';
      break;
    default:
      break;
  }

  return updatedFilters;
};
