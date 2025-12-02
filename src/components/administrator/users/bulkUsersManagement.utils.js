import { toast } from 'sonner';
import { endPoints } from '../../../api/endpoints';
import { postApiCall } from '../../../api/methods';
import { FIELD_MAPPINGS, BOOLEAN_FIELDS } from './bulkUsersManagement.constants';

/**
 * Build the chosen fields array based on enabled checkboxes
 * @param {Object} values - Form values from Formik
 * @returns {Array} - Array of chosen field names
 */
export const buildChosenFields = (values) => {
  const chosenFields = [];

  // Add fields based on enabled checkboxes
  Object.entries(FIELD_MAPPINGS).forEach(([enabledField, actualField]) => {
    if (values[enabledField]) {
      chosenFields.push(actualField);
    }
  });

  // Add boolean fields that are checked
  BOOLEAN_FIELDS.forEach((field) => {
    if (values[field]) {
      chosenFields.push(field);
    }
  });

  return chosenFields;
};

/**
 * Build the parameters object for bulk user management API call
 * @param {Object} values - Form values from Formik
 * @param {Array} chosenFields - Array of chosen field names
 * @returns {Object} - Parameters object for API call
 */
export const buildApiParams = (values, chosenFields) => {
  const params = {
    user_ids:
      values.user_ids?.length > 0
        ? values.user_ids.map((user) => user.value)
        : [],
    roles:
      values.roles?.length > 0 ? values.roles.map((role) => role.value) : [],
    chosen_fields: chosenFields,
  };

  // Only add fields that are in chosen_fields
  chosenFields.forEach((field) => {
    if (values[field] !== undefined) {
      // if it's an object with value/label, pick value
      if (
        values[field] &&
        typeof values[field] === 'object' &&
        'value' in values[field]
      ) {
        params[field] = values[field].value;
      } else {
        params[field] = values[field];
      }
    }
  });

  return params;
};

/**
 * Handle form submission for bulk user management
 * @param {Object} values - Form values from Formik
 * @param {Object} actions - Formik actions
 */
export const handleBulkUserSubmit = async (values, { setSubmitting }) => {
  setSubmitting(true);
  console.log('values', values);

  try {
    // Build the chosen_fields array based on enabled checkboxes
    const chosenFields = buildChosenFields(values);

    // Build params dynamically - only include fields that are in chosen_fields
    const params = buildApiParams(values, chosenFields);

    console.log('Bulk Update Params:', params);

    await postApiCall(endPoints.admin.bulkUserManagement, params);

    toast.success('Bulk user management completed successfully');
  } catch (error) {
    toast.error(error?.response?.data?.message || 'Bulk update failed');
  } finally {
    setSubmitting(false);
  }
};

/**
 * Handle review button click - validates form and displays errors
 * @param {Object} formik - Formik instance
 */
export const handleReviewClick = async (formik) => {
  const errors = await formik.validateForm();

  if (errors && typeof errors === 'string') {
    console.log('errors 123123', errors);
    toast.error(errors);
  } else if (Object.keys(errors).length > 0) {
    if (Object.keys(errors).length === 1 && errors?.atLeastOneField) {
      toast.error(errors.atLeastOneField);
    }
  }

  formik.handleSubmit();
};

