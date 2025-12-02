import { Box, CircularProgress } from "@mui/material";
import { Formik, Form } from 'formik';
import PropTypes from "prop-types";
import { Suspense } from 'react';
import { toast } from "sonner";
import { endPoints } from "../../../../api/endpoints";
import { postApiCallSafe } from "../../../../api/methods";
import { CustomButton } from "../../../ui";
import { actionComponents, getDurationMultiplier } from './actionComponents';
import { getInitialValues } from "./initialValues";
import { getValidationSchema } from "./validationSchema";

const ConditionalFormFields = ({
  selectedAction,
  fetchData,
  handleClose,
  // parentFormValues, 
  // setParentFieldValue 
}) => {
  /**
   * Renders the proper rule component.
   * Wrapped in Suspense to handle loading states for dynamically loaded components
   */
  const renderConditionalFields = (formik) => {
    const ActionComponent = actionComponents[selectedAction];

    if (!ActionComponent) {
      return null;
    }

    return (
      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="100px">
            <CircularProgress size={24} />
          </Box>
        }
      >
        <ActionComponent
          actionConfig={formik.values.ruleConfig}
          updateActionConfig={(field, value) => {
            formik.setFieldValue(`ruleConfig.${field}`, value);
          }}
          errors={formik.errors.ruleConfig}
          touched={formik.touched.ruleConfig}
        />
      </Suspense>
    );
  };

  /**
   * Transforms form data to the format expected by the API
   */
  const transformRuleConfigOneLiner = (data) => ({
    action_name: data.action.toLowerCase(),
    properties: Object.fromEntries(
      Object.entries(data.ruleConfig).map(([key, value]) => [
        key,
        Array.isArray(value)
          ? value.map(item => item.value)
          : ['end_time', 'start_time', 'run_at'].includes(key)
            ? value.target.value
            : value?.value || value
      ])
    )
  });

  const handleSave = async (values, { setSubmitting, resetForm }) => {
    setSubmitting(true);

    const data = transformRuleConfigOneLiner(values);
    data.process_number = data.properties.process_number;
    data.run_always = data.properties.run_always ? data.properties.run_always : false;
    data.run_every_minutes = data.properties.run_every_minutes
      ? data.properties?.durationRunEvery
        ? data.properties.run_every_minutes * getDurationMultiplier(data.properties.durationRunEvery)
        : data.properties.run_every_minutes
      : 0;
    data.run_at = data.properties.run_at ? data.properties.run_at : '00:00';
    const response = await postApiCallSafe(endPoints.admin.addMaintenanceManagement, data);

    if (!response.success) {
      console.error('Error saving maintenance management action:');
      toast.error('An error occurred while saving the action');
      setSubmitting(false);
      return;
    }
    // Refresh the parent component's data
    fetchData();
    toast.success('Maintenance Management action added successfully!');
    resetForm();
    handleClose();
    setSubmitting(false);
};

if (!selectedAction) {
  return null;
}

return (
  <Formik
    initialValues={getInitialValues(selectedAction)}
    validationSchema={getValidationSchema(selectedAction)}
    onSubmit={handleSave}
    enableReinitialize
    key={selectedAction} // Force re-render when action changes
  >
    {(formik) => (
      <Form>
        {/* Dynamic rule configuration fields with lazy loading */}
        {renderConditionalFields(formik)}

        {/* Form actions */}
        <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            type="submit"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Save"
            )}
          </CustomButton>
        </Box>
      </Form>
    )}
  </Formik>
);
};

ConditionalFormFields.propTypes = {
  selectedAction: PropTypes.string,
  fetchData: PropTypes.func,
  parentFormValues: PropTypes.object,
  setParentFieldValue: PropTypes.func,
  handleClose: PropTypes.func,
};

export default ConditionalFormFields;