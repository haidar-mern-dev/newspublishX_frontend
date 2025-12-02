import { Box } from '@mui/material';
import { Formik, Form } from 'formik';
import PropTypes from 'prop-types';
import { useEffect, useMemo, useState } from 'react';
import { getApiCallSafe } from '../../api/methods';
import { useAIAssistant } from '../../hooks/useAIAssistant';
import CustomCheckBoxField from './dyanmicFormComponents/CustomCheckBoxField';
import CustomDateFiled from './dyanmicFormComponents/CustomDateFiled';
import CustomRadioField from './dyanmicFormComponents/CustomRadioField';
import CustomTextAreaField from './dyanmicFormComponents/CustomTextAreaField';
import {
  CustomInputField,
  CustomSelectField,
  CustomColorField,
  CustomUploadFileField,
  CustomDateTimePickerField,
} from './dyanmicFormComponents/index';

const PrepareStoryDynamicForm = ({ 
  data, 
  onSubmit, 
  onFormDataChange, 
  onValidationChange, 
  editorData, 
  formFields: externalFormFields,
  channelId
   }) => {
  const [formFields, setFormFields] = useState([]);
  const { callAIAssistant } = useAIAssistant();

  const initialValues = useMemo(() => {
    return data.reduce((acc, field) => {
      acc[field.name] = field.value !== undefined ? field.value : '';
      return acc;
    }, {});
  }, [data]);

  console.log(channelId?.value?.value, "channelId `223");

  const handleAIAssist = async (fieldId, setFieldValue, fieldName) => {
    
    let paragraphText = '';
    
    // Check if editorData exists and has blocks
    if (editorData && editorData.blocks && Array.isArray(editorData.blocks)) {
      
      const paragraphBlocks = editorData.blocks.filter(block => block.type === 'paragraph');
      
      
      paragraphText = paragraphBlocks
        .map(block => block.data?.text || '')
        .filter(text => text.trim() !== '') 
        .join('\n\n');
        console.log('Extracted paragraph text length:', paragraphText.length);
    } else if (editorData?.story_ceditor?.blocks && Array.isArray(editorData.story_ceditor.blocks)) {
      
      const paragraphBlocks = editorData.story_ceditor.blocks.filter(block => block.type === 'paragraph');
      paragraphText = paragraphBlocks
        .map(block => block.data?.text || '')
        .filter(text => text.trim() !== '') 
        .join('\n\n');
     
    }
    
    if (!paragraphText) {
      console.warn('⚠️ No paragraph content found in editor - using fallback text for testing');
      paragraphText = 'Test content from AI assistant';
    }
    
    const aiSuggestion = await callAIAssistant(fieldId, paragraphText, channelId?.value?.value);
    if (aiSuggestion) {
      setFieldValue(fieldName, aiSuggestion);
    } else {
      console.log('❌ No AI suggestion received from API');
    }
  };

  // Handle triggers when a field value changes
  const handleTriggers = async (field, newValue, setFieldValue) => {
    if (!field.triggers || field.triggers.length === 0) return;

    for (const trigger of field.triggers) {
      try {
        // Extract the value to send as parameter
        let paramValue;
        if (trigger.parameter_is_array) {
          // If the field value is already an array
          if (Array.isArray(newValue)) {
            paramValue = newValue.map(v => v?.value ?? v);
          } else if (newValue?.value !== undefined) {
            paramValue = [newValue.value];
          } else {
            paramValue = [newValue];
          }
        } else {
          // Single value
          if (newValue?.value !== undefined) {
            paramValue = newValue.value;
          } else {
            paramValue = newValue;
          }
        }

        const payload = {
          [trigger.parameter_name]: paramValue,
        };
        const secureEndpoint = trigger.endpoint.replace(/^http:/, 'https:');
        const response = await getApiCallSafe(secureEndpoint, payload);

        if (response.success && response.data) {
          // Update the target field's options
          setFormFields((prevFields) => {
            console.log(response.data, prevFields, "123");
            return prevFields.map((f) => {
              console.log(f, trigger.key, "123");
              if (f.name === trigger.key) {
                const transformedOptions = response.data?.map((item) => {
                  const valueKey = f.inputProps?.option_value;
                  const labelKey = f.inputProps?.option_label;
                  
                  return {
                    value: valueKey ? item[valueKey] : item.value ?? item.id ?? item.ID,
                    label: labelKey ? item[labelKey] : item.label ?? item.name ?? item.NAME,
                  };
                }) || [];

                return {
                  ...f,
                  options: transformedOptions,
                };
              }
              return f;
            });
          });

          // Clear the dependent field's value
          setFieldValue(trigger.key, '');
        }
      } catch (error) {
        console.error('Error handling trigger:', error);
      }
    }
  };

  const renderField = (field, setFieldValue, values) => {
    const onAIAssist = (fieldId, fieldValue) => {
      console.log("=== Button Clicked ===");
      console.log("fieldId:", fieldId);
      console.log("fieldValue:", fieldValue);
      console.log("field.name:", field.name);
      handleAIAssist(fieldId, setFieldValue, field.name, values);
    };

    const onFieldChange = (newValue) => {
      handleTriggers(field, newValue, setFieldValue);
    };

    switch (field.type) {
      case 'text':
        return <CustomInputField data={field} onAIAssist={onAIAssist} />;
      case 'select':
        return <CustomSelectField data={field} onFieldChange={onFieldChange} />;
      case 'color':
        return <CustomColorField data={field} />;
      case 'file':
        return <CustomUploadFileField data={field} />;
      case 'textarea':
        return <CustomTextAreaField data={field} onAIAssist={onAIAssist} />;
      case 'checkbox':
        return <CustomCheckBoxField data={field} />;
      case 'radio':
        return <CustomRadioField data={field} />;
      case 'separator':
        return <>separator</>;
      case 'date':
        return <CustomDateFiled data={field} />;
      case 'datetime':
        return <CustomDateTimePickerField data={field} />;
      default:
        return null;
    }
  };

  // Validate if all required fields are filled
  const validateRequiredFields = (values, fields) => {
    const checkFields = (fieldsToCheck) => {
      for (const field of fieldsToCheck) {
        // Check if field is required
        
        if (field.required) {
          console.log(field, "field");
          const value = values[field.name];
          console.log(value, "value");
          
          if (value === null || value === undefined || value === '' || 
              (Array.isArray(value) && value.length === 0)) {
            console.log("value false 1");
            return false;
          }

          if (typeof value === 'object' && 'value' in value && !value.value) {
            console.log("value false 2");
            return false;
          }
          if(value === undefined || value === null || value === '') {
            console.log("value false last");
            return false;
          }
        }
        // Recursively check nested fields
        if (field.children && field.children.length > 0) {
          if (!checkFields(field.children)) {
            return false;
          }
        }
      }
      return true;
    };

    return checkFields(fields);
  };

  const updateFormFields = (values, fields) => {
    const processFields = (fields) => {
      return fields.map((field) => {
        // Clone the field to avoid direct mutations
        const updatedField = { ...field };

        // If the field has additional fields and a selected value, extract additionalFields based on selected value
        if (field.isAdditionalFields && field.additionalFields) {
          const selectedValue = values[field.name]; // Extract selected value from form values
          if (selectedValue && field.additionalFields[selectedValue]) {
            updatedField.children = processFields(
              field.additionalFields[selectedValue],
              values
            );
          }
        }

        return updatedField;
      });
    };

    const _fields = processFields(fields);
    setFormFields(_fields);
  };
  useEffect(() => {
    updateFormFields(initialValues, data);
  }, [data, initialValues]);

  const renderFormFields = (fields, setFieldValue, values) => {
    return fields.map((field) => (
      <Box
        key={field.id}
        sx={{
          gridColumn: `span ${field.gridSize || 12}`,
          minWidth: '200px',
        }}
      >
        {renderField(field, setFieldValue, values)}

        {/* Recursively render nested fields if available */}
        {field.children && field.children.length > 0 && (
          <Box>{renderFormFields(field.children, setFieldValue, values)}</Box>
        )}
      </Box>
    ));
  };

  // validateRequiredFields(initialValues, formFields);

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values) => {
        onSubmit(values);
      }}
    >
      {({ values, setFieldValue }) => {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        useEffect(() => {
          updateFormFields(values, data);
        }, [values]);

        // eslint-disable-next-line react-hooks/rules-of-hooks
        useEffect(() => {
          if (onFormDataChange) {
            onFormDataChange(values);
          }
        }, [values]);

        // eslint-disable-next-line react-hooks/rules-of-hooks
        useEffect(() => {
          if (onValidationChange) {
            console.log(values, "values");
            console.log(formFields, "formFields");
            const isValid = validateRequiredFields(values, formFields);
            console.log(isValid, "isValid");
            onValidationChange(isValid);
          }
        }, [values, formFields]);

        return (
          <Form>
            <Box>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(12, 1fr)',
                  gap: 2,
                  width: '100%',
                  maxWidth: '1200px',
                  margin: '0 auto',
                }}
              >
                {renderFormFields(formFields, setFieldValue, values)}
              </Box>
            </Box>
          </Form>
        );
      }}
    </Formik>
  );
};

PrepareStoryDynamicForm.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      label: PropTypes.string,
      value: PropTypes.any,
      type: PropTypes.string.isRequired,
      gridSize: PropTypes.number,
      variant: PropTypes.string,
      margin: PropTypes.string,
      fullWidth: PropTypes.bool,
      size: PropTypes.string,
      ac_ai_assistant: PropTypes.bool,
      required: PropTypes.bool,
      disabled: PropTypes.bool,
      helperText: PropTypes.string,
      direction: PropTypes.string,
      additionalFields: PropTypes.array,
      placeholder: PropTypes.string,
    })
  ).isRequired,
  onSubmit: PropTypes.func.isRequired,
  onFormDataChange: PropTypes.func,
  onValidationChange: PropTypes.func,
  editorData: PropTypes.object,
  formFields: PropTypes.array,
  channelId: PropTypes.object,
};

export default PrepareStoryDynamicForm;
