export const columns = [
  {
    label: 'Section',
    key: 'section',
    type: 'text',
    render: (value) => value?.section || 'N/A',
  },
  {
    label: 'Sub Section',
    key: 'subsection',
    type: 'text',
    render: (value) => value?.subsection || 'N/A',
  },
  {
    label: 'Child Subsection',
    key: 'childSubsection',
    type: 'text',
    render: (value) => value?.childSubsection,
  },
];

export const columnsSeo = [
  {
    label: 'SEO Tags Module Name',
    key: 'seoTagsModuleName',
    type: 'text',
    render: (value) => value?.seoTagsModuleName || 'N/A',
  },
  {
    label: 'SEO Tags Module Normalized Name',
    key: 'seoTagsModuleNormalizedName',
    type: 'text',
    render: (value) => value?.seoTagsModuleNormalizedName || 'N/A',
  },
  {
    label: 'SEO Tags Module Number of Occurrences',
    key: 'seoTagsModuleNumberOfOccurrences',
    type: 'text',
    render: (value) => value?.seoTagsModuleNumberOfOccurrences,
  },
  {
    label: 'SEO Tags Module Website Tag',
    key: 'seoTagsModuleWebsiteTag',
    type: 'text',
    render: (value) => value?.seoTagsModuleWebsiteTag,
  },
];

export const data = [
  {
    section: 'Section 1',
    subsection: 'Subsection 1',
    childSubsection: 'Child Subsection 1',
  },
  {
    section: 'Section 2',
    subsection: 'Subsection 2',
    childSubsection: 'Child Subsection 2',
  },
  {
    section: 'Section 3',
    subsection: 'Subsection 3',
    childSubsection: 'Child Subsection 3',
  },
];

export const dataSeo = [
    {
        id: 1,
        seoTagsModuleName: 'Section 1',
        seoTagsModuleNormalizedName: 'Subsection 1',
        seoTagsModuleNumberOfOccurrences: 'Child Subsection 1',
        seoTagsModuleWebsiteTag: 'Child Subsection 1',
    },
    {
        id: 2,
        seoTagsModuleName: 'Section 2',
        seoTagsModuleNormalizedName: 'Subsection 2',
        seoTagsModuleNumberOfOccurrences: 'Child Subsection 2',
        seoTagsModuleWebsiteTag: 'Child Subsection 2',
    },
    {
        id: 3,
        seoTagsModuleName: 'Section 3',
        seoTagsModuleNormalizedName: 'Subsection 3',
        seoTagsModuleNumberOfOccurrences: 'Child Subsection 3',
        seoTagsModuleWebsiteTag: 'Child Subsection 3',
    }
]