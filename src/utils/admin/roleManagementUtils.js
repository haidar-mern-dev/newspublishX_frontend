/**
 * Updates or adds an action to the editedPrivileges structure
 * @param {Object} editedPrivileges - Current edited privileges state
 * @param {string} slug - The privilege category slug (e.g., 'articles_images_statuses')
 * @param {string} groupName - The group name within the slug
 * @param {Object} actionData - The action data to add/update
 * @returns {Object} Updated editedPrivileges object
 */
export const updateEditedPrivileges = (editedPrivileges, slug, groupName, actionData) => {
  const newEdited = { ...editedPrivileges };
  
  if (!newEdited[slug]) {
    newEdited[slug] = [];
  }
  
  // Find or create the group within the slug
  let group = newEdited[slug].find(g => g.group === groupName);
  if (!group) {
    group = { group: groupName, actions: [] };
    newEdited[slug].push(group);
  }
  
  // Find existing action or add new one
  let existingAction = group.actions.find(a => a.id === actionData.id);
  if (existingAction) {
    Object.assign(existingAction, actionData);
  } else {
    // Add new action
    group.actions.push(actionData);
  }
  
  return newEdited;
};

/**
 * Creates action data object from privilege data
 * @param {Object} privilegeAction - The action from privilegesData
 * @returns {Object} Action data object for API payload
 */
export const createActionData = (privilegeAction) => ({
  id: privilegeAction.id,
  code: privilegeAction.code,
  allowed: privilegeAction.allowed,
  inheritance: privilegeAction.inheritance
});

/**
 * Safely extracts numeric value from select component value
 * @param {*} value - Value from select component (could be object or primitive)
 * @returns {number} Numeric value
 */
export const extractNumericValue = (value) => {
  return typeof value === 'object' && value !== null ? value.value : value;
};
