/**
 * Transforms API response data into dropdown options format
 * @param {Array} data - Array of objects from API
 * @param {string} valueKey - Key to use as value
 * @param {string} labelKey - Key to use as label
 * @returns {Array} Array of objects with value and label properties
 */
export const transformToDropdownOptions = (data, valueKey, labelKey) => {
  if (!Array.isArray(data)) return [];
  
  return data.map((item) => ({
    value: item[valueKey],
    label: item[labelKey],
  }));
};

/**
 * Transforms categories data to dropdown format
 * @param {Array} categories - Categories data from API
 * @returns {Array} Transformed categories for dropdown
 */
export const transformCategoriesToDropdown = (categories) => {
  return transformToDropdownOptions(categories, 'ac_id', 'ac_name');
};

/**
 * Transforms clients data to dropdown format
 * @param {Array} clients - Clients data from API
 * @returns {Array} Transformed clients for dropdown
 */
export const transformClientsToDropdown = (clients) => {
  return transformToDropdownOptions(clients, 'c_id', 'c_company_name');
};

/**
 * Transforms publications data to dropdown format
 * @param {Array} publications - Publications data from API
 * @returns {Array} Transformed publications for dropdown
 */
export const transformPublicationsToDropdown = (publications) => {
  return transformToDropdownOptions(publications, 'PUB_ID', 'PUB_NAME');
};

/**
 * Transforms pages data to dropdown format
 * @param {Array} pages - Pages data from API
 * @returns {Array} Transformed pages for dropdown
 */
export const transformPagesToDropdown = (pages) => {
  return transformToDropdownOptions(pages, 'value', 'title');
};

/**
 * Transforms users data to dropdown format
 * @param {Array} users - Users data from API
 * @returns {Array} Transformed users for dropdown
 */
export const transformUsersToDropdown = (users) => {
  return transformToDropdownOptions(users, 'USERID', 'name');
};

/**
 * Transforms roles data to dropdown format
 * @param {Array} roles - Roles data from API
 * @returns {Array} Transformed roles for dropdown
 */
export const transformRolesToDropdown = (roles) => {
  return transformToDropdownOptions(roles, 'RoleID', 'Name');
};

/**
 * Transforms channels data to dropdown format
 * @param {Array} channels - Channels data from API
 * @returns {Array} Transformed channels for dropdown
 */
export const transformChannelsToDropdown = (channels) => {
  return transformToDropdownOptions(channels, 'PUB_ID', 'PUB_NAME');
};

/**
 * Transforms sections data to dropdown format
 * @param {Array} sections - Sections data from API
 * @returns {Array} Transformed sections for dropdown
 */
export const transformSectionsToDropdown = (sections) => {
  return transformToDropdownOptions(sections, 'SEC_ID', 'SEC_NAME');
}; 