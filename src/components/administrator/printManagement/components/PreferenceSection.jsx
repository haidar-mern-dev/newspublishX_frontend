import { Grid, Card, Box } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomCheckbox, CustomInput, CustomSelect, CustomTextarea } from '../../../ui';
import style from '../style.module.scss';

const PreferenceSection = ({ section, formData, onFormDataChange }) => {
  const handleFieldChange = (fieldName, value) => {
    onFormDataChange(fieldName, value);
  };

  const renderField = (field) => {
    const fieldValue = formData[field.name] || false;
    const inputValue = formData[field.inputName] || formData[field.selectName] || formData[field.textareaName] || '';

    switch (field.type) {
      case 'checkbox':
        return (
          <Grid item xs={6} key={field.name}>
            <CustomCheckbox
              label={field.label}
              name={field.name}
              checked={fieldValue}
              onChange={(e) => handleFieldChange(field.name, e.target.checked)}
            />
          </Grid>
        );

      case 'checkbox_with_input':
        return (
          <Grid item xs={6} key={field.name}>
            <Box sx={{ display: 'flex' }}>
              <Box sx={{ minWidth: '100px' }}>
                <CustomCheckbox
                  label={field.label}
                  name={field.name}
                  checked={fieldValue}
                  onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                />
              </Box>
              <CustomInput
                name={field.inputName}
                value={inputValue}
                onChange={(e) => handleFieldChange(field.inputName, e.target.value)}
                sx={{ maxWidth: '200px', marginLeft: '6px' }}
              />
            </Box>
          </Grid>
        );

      case 'checkbox_with_select':
        return (
          <Grid item xs={6} key={field.name}>
            <Box sx={{ display: 'flex' }}>
              <Box sx={{ minWidth: '200px' }}>
                <CustomCheckbox
                  label={field.label}
                  name={field.name}
                  checked={fieldValue}
                  onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                />
              </Box>
              <CustomSelect
                name={field.selectName}
                options={field.selectOptions}
                value={inputValue}
                onChange={(selectedOption) => handleFieldChange(field.selectName, selectedOption)}
                sx={{ maxWidth: '200px', marginLeft: '6px' }}
                placeholder=""
              />
            </Box>
          </Grid>
        );

      case 'checkbox_with_input_and_suffix':
        return (
          <Grid item xs={6} key={field.name}>
            <Box sx={{ display: 'flex' }}>
              <Box sx={{ minWidth: '220px' }}>
                <CustomCheckbox
                  label={field.label}
                  name={field.name}
                  checked={fieldValue}
                  onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                />
              </Box>
              <Box sx={{ display: 'flex', width: '250px' }}>
                <CustomInput
                  name={field.inputName}
                  value={inputValue}
                  onChange={(e) => handleFieldChange(field.inputName, e.target.value)}
                  sx={{ maxWidth: '200px' }}
                  label=""
                />
                <span style={{ marginTop: '5px', marginLeft: '4px' }}>
                  {field.suffix}
                </span>
              </Box>
            </Box>
          </Grid>
        );

      case 'checkbox_with_textarea':
        return (
          <Grid item xs={6} key={field.name}>
            <Box sx={{ display: 'flex' }}>
              <Box sx={{ minWidth: '220px' }}>
                <CustomCheckbox
                  label={field.label}
                  name={field.name}
                  checked={fieldValue}
                  onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                />
              </Box>
              <Box sx={{ display: 'flex', width: '250px' }}>
                <CustomTextarea
                  name={field.textareaName}
                  value={inputValue}
                  onChange={(e) => handleFieldChange(field.textareaName, e.target.value)}
                  placeholder="text area"
                  label=""
                />
              </Box>
            </Box>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Card sx={{ padding: '5px' }}>
      <span className={style.subPoints} id={section.id}>
        {section.title}
      </span>
      <Grid container spacing={8} sx={{ marginBottom: '16px' }}>
        {section.fields.map(renderField)}
      </Grid>
    </Card>
  );
};

PreferenceSection.propTypes = {
  section: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    fields: PropTypes.array.isRequired,
  }).isRequired,
  formData: PropTypes.object.isRequired,
  onFormDataChange: PropTypes.func.isRequired,
};

export default PreferenceSection; 