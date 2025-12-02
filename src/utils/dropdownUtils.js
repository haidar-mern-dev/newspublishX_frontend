// Cache to store dropdown data
const dropdownDataCache = {};

// Utility function to fetch dropdown data, using cache to avoid redundant calls
export const fetchDropdownData = async (
  key,
  apiFunction,
  params = {},
  forceRefresh = false
) => {
  // If data exists in cache, return it, unless we force a refresh
  if (!forceRefresh && dropdownDataCache[key]) {
    return dropdownDataCache[key];
  }

  try {
    // Call the appropriate API function (e.g., getElementTypes, getCommons)
    const response = await apiFunction(params); // Pass params here

    if (response.success) {
      // Cache the data for future use
      dropdownDataCache[key] = response.data;
      return response.data;
    } else {
      throw new Error(response.message || `Failed to fetch ${key}`);
    }
  } catch (error) {
    console.error(`Error fetching ${key}:`, error);
    return [];
  }
};

// Function to manually clear cached data for a specific dropdown
export const clearDropdownCache = (key) => {
  delete dropdownDataCache[key];
};

export const sortByOPtions = [
  { value: 'ISSUE_DATA', label: 'Issue Date' },
  { value: 'STORY_NAME', label: 'Story Name' },
  { value: 'SECTION', label: 'Section' },
];
export const searchInOPtions = [
  { value: 'ALL', label: 'All' },
  { value: 'HEADLINE', label: 'Headline' },
  { value: 'SUBTITLE', label: 'Subtitle' },
  { value: 'BYLINE', label: 'Byline' },
  { value: 'BODY', label: 'Body' },
];
export const titleRadioOptions = [
  { label: 'The Name', value: 1 },
  { label: 'The Article Section', value: 2 },
  { label: 'Empty Title', value: 3 },
];
