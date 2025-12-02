import {
  Button,
  Grid,
  Box,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { CustomSelect, CustomInput } from '../../components/ui';

// Define initial empty structures for sections and fields
const initialSection = { id: '', title: '', fields: [], sections: [] }; // Sections will be nested here
const initialField = {
  id: '',
  type: 'text',
  name: '',
  label: '',
  variant: 'outlined',
  fullWidth: true,
  gridSize: 12,
  required: false,
  inputProps: {
    options: [],
  },
};

const initialOption = { label: '', value: '' };

const fieldTypes = [
  'text',
  'select',
  'radio',
  'color',
  'checkbox',
  'date',
  'custom',
  'file',
  'autocomplete',
  'section',
  'number',
];

const FormBuilder = () => {
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState(initialSection);
  const [currentField, setCurrentField] = useState(initialField);
  const [currentAction, setCurrentAction] = useState({
    id: '',
    type: 'submit',
    label: '',
    function_name: '',
    variant: 'contained',
    color: 'primary',
    gridSize: 12,
  });
  const [currentOption, setCurrentOption] = useState(initialOption);
  const [actions, setActions] = useState([]);
  const [editMode, setEditMode] = useState({ section: false, field: false });

  // Helper function to format IDs
  const formatId = (value) => value.toLowerCase().replace(/\s+/g, '_'); // Convert to lowercase and replace spaces with _

  // Add or update section
  const saveSection = (parentId = null) => {
    const sectionToAdd = { ...currentSection, sections: [], fields: [] };
    if (editMode.section) {
      setSections(updateSectionInTree(sections, sectionToAdd));
    } else {
      if (parentId) {
        setSections(addSubsectionToTree(sections, parentId, sectionToAdd));
      } else {
        setSections([...sections, sectionToAdd]); // Add to root
      }
    }
    setCurrentSection(initialSection);
    setEditMode({ ...editMode, section: false });
  };

  // Recursive helper to add a subsection
  const addSubsectionToTree = (tree, parentId, newSection) => {
    return tree.map((section) => {
      if (section.id === parentId) {
        return { ...section, sections: [...section.sections, newSection] };
      }
      return {
        ...section,
        sections: addSubsectionToTree(section.sections, parentId, newSection),
      };
    });
  };

  // Recursive helper to update a section in the tree
  const updateSectionInTree = (tree, updatedSection) => {
    return tree.map((section) => {
      if (section.id === updatedSection.id) {
        return { ...updatedSection };
      }
      return {
        ...section,
        sections: updateSectionInTree(section.sections, updatedSection),
      };
    });
  };

  // Add or update field
  const saveField = () => {
    setSections(addFieldToSection(sections, currentSection.id, currentField));
    setCurrentField(initialField);
    setEditMode({ ...editMode, field: false });
  };

  // Recursive helper to add a field to a section
  const addFieldToSection = (tree, sectionId, newField) => {
    return tree.map((section) => {
      if (section.id === sectionId) {
        return { ...section, fields: [...section.fields, newField] };
      }
      return {
        ...section,
        sections: addFieldToSection(section.sections, sectionId, newField),
      };
    });
  };

  // Add an action
  const addAction = () => {
    setActions([...actions, currentAction]);
    setCurrentAction({
      id: '',
      type: 'submit',
      label: '',
      function_name: '',
      variant: 'contained',
      color: 'primary',
      gridSize: 12,
    });
  };

  // Add an option for select, checkbox, or radio fields
  const addOption = () => {
    setCurrentField({
      ...currentField,
      inputProps: {
        ...currentField.inputProps,
        options: [...currentField.inputProps.options, currentOption],
      },
    });
    setCurrentOption(initialOption); // Reset the current option
  };

  // Remove an option by index
  const removeOption = (index) => {
    setCurrentField({
      ...currentField,
      inputProps: {
        ...currentField.inputProps,
        options: currentField.inputProps.options.filter(
          (_, idx) => idx !== index
        ),
      },
    });
  };

  // Update current section details
  const handleSectionChange = (field, value) => {
    setCurrentSection({ ...currentSection, [field]: value });
  };

  // Update current field details
  const handleFieldChange = (field, value) => {
    if (field === 'id') {
      setCurrentField({ ...currentField, [field]: value, name: value });
    } else {
      setCurrentField({ ...currentField, [field]: value });
    }
  };

  // Update action details
  const handleActionChange = (field, value) => {
    setCurrentAction({ ...currentAction, [field]: value });
  };

  // Update current option details
  const handleOptionChange = (field, value) => {
    setCurrentOption({ ...currentOption, [field]: value });
  };

  // Validate fields before generating JSON
  const validateField = (field) => {
    if (!field.id || !field.name || !field.type || !field.label) return false;
    if (
      (field.type === 'select' ||
        field.type === 'checkbox' ||
        field.type === 'radio') &&
      (!field.inputProps.options || field.inputProps.options.length === 0)
    )
      return false;
    return true;
  };

  // Generate the final JSON structure
  const generateJSON = () => {
    const validSections = sections.map((section) => ({
      ...section,
      fields: section.fields.filter(validateField),
    }));

    const json = {
      sections: validSections,
      actions,
    };
  };

  return (
    <Box p={2}>
      <Typography variant="h5" mb={2}>
        Form Builder
      </Typography>

      <Grid container spacing={2}>
        {/* Section Form */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6">
            {editMode.section ? 'Edit Section' : 'Add Section'}
          </Typography>
          <CustomInput
            label="Section ID"
            value={currentSection.id}
            onChange={(e) =>
              handleSectionChange('id', formatId(e.target.value))
            } // Apply formatId here
            fullWidth
            margin="normal"
          />

          <CustomInput
            label="Section Title"
            value={currentSection.title}
            onChange={(e) => handleSectionChange('title', e.target.value)}
            fullWidth
            margin="normal"
          />

          {/* Parent Section Dropdown */}
          <CustomSelect
            value={currentSection.parent || ''}
            onChange={(newValue) => handleSectionChange('parent', newValue)}
            placeholder="Select Parent Section (optional)"
            options={[
              ...sections.map((section) => ({
                value: section.id,
                label: section.title || section.id,
              })),
            ]}
          />

          <Button
            variant="contained"
            color="primary"
            onClick={() => saveSection(currentSection.parent)}
            fullWidth
          >
            {editMode.section ? 'Save Section' : 'Add Section'}
          </Button>
        </Grid>

        {/* Field Form */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6">
            {editMode.field ? 'Edit Field' : 'Add Field to Section'}
          </Typography>

          <CustomSelect
            value={currentSection.id || ''}
            onChange={(newValue) =>
              setCurrentSection(sections.find((sec) => sec.id === newValue))
            }
            placeholder="Select Section"
            options={sections.map((section) => ({
              value: section.id,
              label: section.title || section.id,
            }))}
          />

          <CustomInput
            label="Field ID"
            value={currentField.id}
            onChange={(e) => handleFieldChange('id', formatId(e.target.value))} // Apply formatId here
            fullWidth
            margin="normal"
          />

          <CustomInput
            label="Field Label"
            value={currentField.label}
            onChange={(e) => handleFieldChange('label', e.target.value)}
            fullWidth
            margin="normal"
          />

          <CustomSelect
            value={currentField.type}
            onChange={(newValue) => handleFieldChange('type', newValue)}
            placeholder="Select Field Type"
            options={fieldTypes.map((type) => ({
              value: type,
              label: type,
            }))}
          />
          {/* Optionally add options for select, radio, checkbox fields */}
          {(currentField.type === 'select' ||
            currentField.type === 'radio' ||
            currentField.type === 'checkbox') && (
            <>
              <Typography variant="h6" mt={2}>
                Add Options
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <CustomInput
                    label="Option Label"
                    value={currentOption.label}
                    onChange={(e) =>
                      handleOptionChange('label', e.target.value)
                    }
                    fullWidth
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomInput
                    label="Option Value"
                    value={currentOption.value}
                    onChange={(e) =>
                      handleOptionChange('value', e.target.value)
                    }
                    fullWidth
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={addOption}
                    fullWidth
                  >
                    Add Option
                  </Button>
                </Grid>
              </Grid>

              <Typography variant="h6" mt={2}>
                Current Options
              </Typography>
              {currentField.inputProps.options.length > 0 ? (
                currentField.inputProps.options.map((option, index) => (
                  <Box
                    key={index}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={1}
                  >
                    <Typography>{`${option.label} (${option.value})`}</Typography>
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={() => removeOption(index)}
                    >
                      Remove
                    </Button>
                  </Box>
                ))
              ) : (
                <Typography>No options added yet.</Typography>
              )}
            </>
          )}

          <CustomInput
            label="Grid Size"
            type="number"
            value={currentField.gridSize}
            onChange={(e) =>
              handleFieldChange('gridSize', parseInt(e.target.value))
            }
            fullWidth
            margin="normal"
          />

          <Button
            variant="contained"
            color="primary"
            onClick={saveField}
            fullWidth
          >
            {editMode.field ? 'Save Field' : 'Add Field to Section'}
          </Button>
        </Grid>

        {/* Action Form */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6">Add Action (Button)</Typography>

          <CustomInput
            label="Action ID"
            value={currentAction.id}
            onChange={(e) => handleActionChange('id', e.target.value)}
            fullWidth
            margin="normal"
          />

          <CustomInput
            label="Label"
            value={currentAction.label}
            onChange={(e) => handleActionChange('label', e.target.value)}
            fullWidth
            margin="normal"
          />

          <CustomSelect
            value={currentAction.type}
            onChange={(newValue) => handleActionChange('type', newValue)}
            placeholder="Select Action Type"
            options={[
              { value: 'submit', label: 'Submit' },
              { value: 'reset', label: 'Reset' },
            ]}
          />
          <CustomInput
            label="Function Name"
            value={currentAction.function_name}
            onChange={(e) =>
              handleActionChange('function_name', e.target.value)
            }
            fullWidth
            margin="normal"
          />

          <Button
            variant="contained"
            color="primary"
            onClick={addAction}
            fullWidth
          >
            Add Action
          </Button>
        </Grid>

        {/* Display Current Sections, Fields, and Actions */}
        <Grid item xs={12}>
          <Typography variant="h6">Generated Form Sections</Typography>
          <pre>{JSON.stringify(sections, null, 2)}</pre>{' '}
          {/* Shows the live preview of sections */}
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6">Generated Actions</Typography>
          <pre>{JSON.stringify(actions, null, 2)}</pre>{' '}
          {/* Shows the live preview of actions */}
        </Grid>

        {/* Generate JSON Button */}
        <Grid item xs={12}>
          <Button
            variant="contained"
            color="secondary"
            onClick={generateJSON}
            fullWidth
          >
            Generate JSON
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FormBuilder;
