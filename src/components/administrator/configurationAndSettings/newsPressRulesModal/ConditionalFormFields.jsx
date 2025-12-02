import { Box, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../../../api/endpoints';
import { postApiCallSafe } from '../../../../api/methods';
import { CustomButton } from '../../../ui';
import { ruleComponents } from './ruleComponents';

const ConditionalFormFields = ({ selectedRule, fetchData, handleClose }) => {
  // Form state - stores the selected rule and its configuration parameters
  const [formValues, setFormValues] = useState({
    newsPressRules: '',
    ruleConfig: {},
  });

  const [isSaving, setIsSaving] = useState(false);

  /**
   * Handles rule selection change by resetting form values
   * Called when selectedRule prop changes
   */
  const handleRuleChange = useCallback(() => {
    setFormValues({
      newsPressRules: selectedRule,
      ruleConfig: {},
    });
  }, [selectedRule]);

  const updateRuleConfig = (field, value) => {
    setFormValues({
      ...formValues,
      ruleConfig: {
        ...formValues.ruleConfig,
        [field]: value,
      },
    });
  };

  // Reset form when selectedRule changes
  useEffect(() => {
    handleRuleChange();
  }, [selectedRule, handleRuleChange]);

  /**
   * Renders the proper rule component.
   * Wrapped in Suspense to handle loading states for dynamically loaded components
   */
  const renderConditionalFields = () => {
    const RuleComponent = ruleComponents[selectedRule];

    if (!RuleComponent) {
      return null;
    }

    return (
      <Suspense
        fallback={
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="100px"
          >
            <CircularProgress size={24} />
          </Box>
        }
      >
        <RuleComponent
          ruleConfig={formValues.ruleConfig}
          updateRuleConfig={updateRuleConfig}
        />
      </Suspense>
    );
  };

  /**
   * Transforms form data to the format expected by the API
   * Handles different data types and extracts values from objects
   */
  const transformRuleConfigOneLiner = (data) => ({
    names: data.newsPressRules.toLowerCase(),
    parameters: Object.fromEntries(
      Object.entries(data.ruleConfig).map(([key, value]) => [
        key,
        Array.isArray(value)
          ? value.map((item) => item.value)
          : value && typeof value === 'object' && value.value !== undefined
          ? String(value.value)
          : value,
      ])
    ),
  });

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const data = transformRuleConfigOneLiner(formValues);
      const response = await postApiCallSafe(
        endPoints.admin.addNewsPressRules,
        data
      );

      if (!response.success) {
        toast.error('Failed to add news press rules!');
        return;
      }

      // Refresh the parent component's data
      fetchData();
      toast.success('News press rules added successfully!');

    } catch (error) {
      console.error('Error saving news press rule:', error);
      toast.error('An error occurred while saving the rule');
    } finally {
      setIsSaving(false);
      handleClose();
    }
  };

  return (
    <form>
      {/* Dynamic rule configuration fields with lazy loading */}
      {renderConditionalFields()}

      {/* Form actions */}
      <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
        <CustomButton
          variant="contained"
          color="primary"
          size="medium"
          type="submit"
          disabled={isSaving}
          onClick={(e) => handleSave(e)}
        >
          {isSaving ? <CircularProgress size={24} color="inherit" /> : 'Save'}
        </CustomButton>
      </Box>
    </form>
  );
};

ConditionalFormFields.propTypes = {
  selectedRule: PropTypes.string.isRequired,
  fetchData: PropTypes.func.isRequired,
};

export default ConditionalFormFields;
