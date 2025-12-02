import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Button,
  FormControl,
  InputLabel,
  TextField,
  FormHelperText,
  Link,
  FormControlLabel,
  FormLabel,
  Grid,
  Typography,
  Box,
} from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import dayjs from 'dayjs';
import { ChevronDown } from 'lucide-react';
import PropTypes from 'prop-types';
import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import ProgressElement from 'components/common/ProgressElement';
import theme from 'theme';
import {
  CustomRadio,
  CustomTimePicker,
  CustomToggle,
  CustomCheckbox,
  CustomDatePicker,
  CustomInput,
  CustomIconButton,
} from '../ui';
import CustomButton from './Button';
import ColorPicker from './ColorPicker';

const FileUpload = ({ label, name, value, onChange }) => {
  const onDrop = useCallback(
    (acceptedFiles) => {
      onChange({ target: { name, value: acceptedFiles[0], type: 'file' } });
    },
    [onChange, name]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <>
      <InputLabel
        sx={{
          transform: 'none',
          position: 'initial',
          marginBottom: theme.spacing(2),
        }}
        disableAnimation
        htmlFor={name}
      >
        {label}
      </InputLabel>
      <div
        {...getRootProps()}
        style={{
          border: '2px dashed #cccccc',
          borderRadius: '4px',
          padding: '20px',
          textAlign: 'center',
          cursor: 'pointer',
        }}
      >
        <input {...getInputProps()} />
        {isDragActive ? (
          <p>Drop the files here ...</p>
        ) : (
          <p>Drag 'n' drop some files here, or click to select files</p>
        )}
      </div>
      {value && <p>Selected file: {value.name}</p>}
    </>
  );
};

const Repeater = ({
  fields,
  onAdd,
  onRemove,
  fieldValues,
  handleRepeaterChange,
}) => {
  return (
    <Box>
      {fields.map((_, index) => (
        <Box key={index} mb={2}>
          {/* Render each set of fields and provide a remove button */}
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={10}>
              {/* Render each field in the row */}
              <Grid container spacing={2}>
                {fieldValues[index]?.fields.map((field, index) => (
                  <Grid item xs={field.mobileGridSize || field.gridSize || 12} key={index}>
                    <CustomInput
                      key={field.name}
                      label={field.label}
                      variant="outlined"
                      fullWidth
                      name={`${field.name}__${index}`} // Unique name for each row's field
                      value={fieldValues[index].value}
                      onChange={(event) =>
                        handleRepeaterChange(event, index, field.name)
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
            <Grid item xs={2}>
              <CustomIconButton
                onClick={() => onRemove(index)}
                aria-label="remove"
              >
                <RemoveIcon sx={{fontSize: '16px !important'}} />
              </CustomIconButton>
            </Grid>
          </Grid>
        </Box>
      ))}
      <Box textAlign="center" mt={2}>
        <CustomIconButton onClick={onAdd} aria-label="add">
          <AddIcon  sx={{fontSize: '16px !important'}}/>
        </CustomIconButton>
      </Box>
    </Box>
  );
};

const FieldRenderer = ({ field, error, onChange }) => {
  const value = formValues[field.name] || field.value || '';
  const fieldOptions = field.inputProps?.options || options[field.name] || [];

  const handleOpenModal = (modalName, elemArray) => {
    onOpenModal(modalName, elemArray);
  };

  if (fieldLoading[field.name]) {
    return (
      <Grid
        item
        xs={field.mobileGridSize || field.gridSize || 12}
        key={field.name}
      >
        <ProgressElement message={`Loading ${field.label}...`} />
      </Grid>
    );
  }

  if (field.visibility_condition) {
    const { field: conditionField, value: conditionValue } =
      field.visibility_condition;
    if (formValues[conditionField] !== conditionValue) {
      return null; // Don't render the field if condition doesn't match
    }
  }

  // Common FormControl component
  const formControlCommon = (children) => (
    <Grid
      item
      xs={field.mobileGridSize || field.gridSize || 12}
      key={field.name}
    >
      <FormControl
        className={`inputMain dynamicFormInput_${field.type} ${
          field.inputProps?.additionalFieldClass
            ? field.inputProps?.additionalFieldClass
            : ''
        }`}
        fullWidth
        sx={{ marginBottom: theme.spacing(10), marginTop: 0 }}
      >
        {children}
      </FormControl>
    </Grid>
  );

  const handleRepeaterChange = (event, index, fieldName) => {
    const { value } = event.target;
    const repeaterName = fieldName.split('__')[0]; // Extract the repeater name from the field's unique name

    setRepeaters((prevRepeaters) => {
      const updatedRepeater = [...(prevRepeaters[repeaterName] || [])];
      const updatedRow = { ...updatedRepeater[index], [fieldName]: value };

      updatedRepeater[index] = updatedRow;

      // Update both the repeater state and the form state
      setFormValues((prevValues) => ({
        ...prevValues,
        [repeaterName]: updatedRepeater,
      }));

      return {
        ...prevRepeaters,
        [repeaterName]: updatedRepeater,
      };
    });
  };

  // Function to add new rows in the repeater
  const handleAddRepeaterField = (repeaterName, repeaterFields) => {
    setRepeaters((prevRepeaters) => ({
      ...prevRepeaters,
      [repeaterName]: [
        ...(prevRepeaters[repeaterName] || []),
        { fields: repeaterFields.map((field) => ({ ...field, value: '' })) },
      ],
    }));
  };

  // Function to remove a row from the repeater
  const handleRemoveRepeaterField = (repeaterName, index) => {
    setRepeaters((prevRepeaters) => ({
      ...prevRepeaters,
      [repeaterName]: prevRepeaters[repeaterName].filter((_, i) => i !== index),
    }));
  };

  const renderRepeaterField = (field) => (
    <Repeater
      fields={repeaters[field.name] || []}
      onAdd={() => handleAddRepeaterField(field.name, field.fields)} // Pass the fields for each repeater row
      onRemove={(index) => handleRemoveRepeaterField(field.name, index)}
      fieldValues={repeaters[field.name] || []} // Pass the values for the repeater rows
      handleRepeaterChange={handleRepeaterChange}
    />
  );

  switch (field.type) {
    case 'text':
    case 'password':
    case 'number':
    case 'textarea':
      return formControlCommon(
        <>
          <InputLabel
            sx={{
              transform: 'none',
              position: 'initial',
              marginBottom: theme.spacing(2),
            }}
            disableAnimation
            htmlFor={field.name}
          >
            {field.label}
          </InputLabel>
          <CustomInput
            {...field.InputLabelProps}
            type={field.type === 'textarea' ? 'text' : field.type}
            multiline={field.type === 'textarea'}
            rows={field.type === 'textarea' ? 3 : undefined}
            variant={field.variant}
            name={field.name}
            margin={field.margin}
            fullWidth={field.fullWidth}
            value={value}
            onChange={onChange}
            sx={{ margin: 0 }}
            placeholder={field.placeholder}
            required={field.required}
          />
          <FormHelperText>
            {field.helperText}{' '}
            {field.helperTextLink?.href ? (
              <Link href={field.helperTextLink.href} variant="body2">
                {field.helperTextLink.text}
              </Link>
            ) : (
              ''
            )}
          </FormHelperText>
        </>
      );
    case 'checkbox':
      return formControlCommon(
        <FormControlLabel
          control={
            <CustomCheckbox
              checked={value}
              onChange={onChange}
              name={field.name}
            />
          }
          label={field.label}
          key={field.name}
        />
      );
    case 'select':
    case 'multi_select':
      return formControlCommon(
        <>
          <InputLabel
            sx={{
              transform: 'none',
              position: 'initial',
              marginBottom: theme.spacing(2),
            }}
            disableAnimation
            htmlFor={field.name}
          >
            {field.label}
          </InputLabel>
          <CustomSelect
            label={field.label}
            value={value}
            onChange={onChange}
            IconComponent={ChevronDown}
            options={fieldOptions.map((option) => ({
              value: option.value,
              label: option.label,
            }))}
            placeholder="Select"
            labelId={`${field.name}-label`}
            selectId={field.name}
            name={field.name}
            isMultiple={
              field.inputProps?.multiple ||
              field.type === 'multi_select' ||
              false
            }
          />
        </>
      );
    case 'radio':
      return formControlCommon(
        <FormControl
          component="fieldset"
          sx={{ marginBottom: 2, marginTop: 0, position: 'initial' }}
        >
          <FormLabel component="legend">{field.label}</FormLabel>
          <CustomRadio
            row
            aria-label={field.name}
            name={field.name}
            value={value}
            onChange={onChange}
            options={fieldOptions.map((option) => ({
              value: option.value,
              label: option.label,
            }))}
          />
        </FormControl>
      );
    case 'checkboxList':
      return formControlCommon(
        <FormControl
          component="fieldset"
          sx={{ marginBottom: 2, marginTop: 0, position: 'initial' }}
        >
          <FormLabel component="legend">{field.label}</FormLabel>
          <Box className="sectionSelector">
            <Box className="sectionSelectorContent">
              {fieldOptions.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  control={<CustomCheckbox />}
                  label={option.label}
                  onChange={onChange}
                  name={field.name}
                />
              ))}
            </Box>
          </Box>
        </FormControl>
      );
    case 'date':
      return formControlCommon(
        <>
          <InputLabel
            sx={{
              transform: 'none',
              position: 'initial',
              marginBottom: theme.spacing(2),
            }}
            disableAnimation
            htmlFor={field.name}
          >
            {field.label}
          </InputLabel>
          <CustomDatePicker
            label={field.label}
            value={dayjs(value).isValid() ? dayjs(value) : null}
            onChange={(date) =>
              onChange({ target: { name: field.name, value: date } })
            }
          />
        </>
      );
    case 'time':
      return formControlCommon(
        <>
          <InputLabel
            sx={{
              transform: 'none',
              position: 'initial',
              marginBottom: theme.spacing(2),
            }}
            disableAnimation
            htmlFor={field.name}
          >
            {field.label}
          </InputLabel>
          <CustomTimePicker
            label={field.label}
            value={
              dayjs(value, 'HH:mm').isValid() ? dayjs(value, 'HH:mm') : null
            }
            onChange={(time) =>
              onChange({ target: { name: field.name, value: time } })
            }
          />
        </>
      );
    case 'switch':
      return formControlCommon(
        <FormControlLabel
          control={
            <CustomToggle
              checked={value}
              id={field.name}
              onChange={onChange}
              label=""
              name={field.name}
            />
          }
          label={field.label}
        />
      );
    case 'color':
      return formControlCommon(
        <ColorPicker
          label={field.label}
          name={field.name}
          value={value}
          onChange={onChange}
        />
      );
    case 'file':
      return formControlCommon(
        <>
          <InputLabel
            sx={{
              transform: 'none',
              position: 'initial',
              marginBottom: theme.spacing(2),
            }}
            disableAnimation
            htmlFor={field.name}
          >
            {field.label}
          </InputLabel>
          <CustomInput
            key={field.key}
            type="file"
            fullWidth
            margin="normal"
            onChange={onChange}
            name={field.name}
          />
        </>
      );
    case 'custom':
      switch (field.customType) {
        case 'relatedItems':
          return formControlCommon(
            <>
              <Typography
                variant="h6"
                sx={{
                  marginBottom: theme.spacing(2),
                  marginTop: theme.spacing(4),
                }}
              >
                {field.label}
              </Typography>
              {Array.isArray(value) &&
                value.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      marginBottom: theme.spacing(2),
                      padding: theme.spacing(2),
                      border: '1px solid #ccc',
                      borderRadius: '4px',
                    }}
                  >
                    <Typography variant="body1">{item}</Typography>
                  </Box>
                ))}
            </>
          );
        case 'related_articles':
          return formControlCommon(
            <>
              <Box
                display={'flex'}
                alignItems={'center'}
                className={`formSectionTitle ${
                  field.inputProps?.titleClass
                    ? field.inputProps?.titleClass
                    : ''
                }`}
              >
                <Box flexGrow={1}>
                  <Typography
                    variant="h6"
                    sx={{
                      marginBottom: theme.spacing(2),
                      marginTop: theme.spacing(4),
                    }}
                  >
                    {field.label}
                  </Typography>
                </Box>
                <Box>
                  <CustomButton
                    onClick={() => handleOpenModal('related_articles', value)}
                    variant="text"
                  >
                    Link Articles
                  </CustomButton>
                </Box>
              </Box>
              {Array.isArray(value) &&
                value.map((article, index) => (
                  <Box className="articleItem" key={index}>
                    <Typography variant="body1">{article.name}</Typography>
                    <Typography variant="body2">{article.date}</Typography>
                  </Box>
                ))}
            </>
          );
        case 'polls':
          return formControlCommon(
            <>
              <Box
                display={'flex'}
                alignItems={'center'}
                className={`formSectionTitle ${
                  field.inputProps?.titleClass
                    ? field.inputProps?.titleClass
                    : ''
                }`}
              >
                <Box flexGrow={1}>
                  <Typography
                    variant="h6"
                    sx={{
                      marginBottom: theme.spacing(2),
                      marginTop: theme.spacing(4),
                    }}
                  >
                    {field.label}
                  </Typography>
                </Box>
                <Box>
                  <CustomButton
                    onClick={() => handleOpenModal('polls', value)}
                    variant="text"
                  >
                    Link Polls
                  </CustomButton>
                </Box>
              </Box>
              {Array.isArray(value) &&
                value.map((article, index) => (
                  <Box className="articleItem" key={index}>
                    <Typography variant="body1">
                      {article.name}
                    </Typography>
                    <Typography variant="body2">
                      {article.date}
                    </Typography>
                  </Box>
                ))}
              <Button
                variant="outlined"
                onClick={() => {
                  /* handle adding a new related article */
                }}
              >
                + Link Articles
              </Button>
            </>
          );
        case 'media':
          return formControlCommon(
            <>
              <Box
                display={'flex'}
                alignItems={'center'}
                className={`formSectionTitle ${
                  field.inputProps?.titleClass
                    ? field.inputProps?.titleClass
                    : ''
                }`}
              >
                <Box flexGrow={1}>
                  <Typography
                    variant="h6"
                    sx={{
                      marginBottom: theme.spacing(2),
                      marginTop: theme.spacing(4),
                    }}
                  >
                    {field.label}
                  </Typography>
                </Box>
                <Box>
                  <CustomButton variant="text">Link Articles</CustomButton>
                </Box>
              </Box>
              <Grid container spacing={2}>
                {Array.isArray(value) &&
                  value.map((media, index) => (
                    <Grid item key={index}>
                      <Box
                        sx={{
                          width: 100,
                          height: 100,
                          backgroundColor: '#ccc',
                        }}
                      >
                        <Typography variant="body2">{media.name}</Typography>
                      </Box>
                    </Grid>
                  ))}
              </Grid>
            </>
          );
        case 'fileUpload':
          return formControlCommon(
            <FileUpload
              label={field.label}
              name={field.name}
              value={field.value}
              onChange={onChange}
            />
          );

        default:
          return null;
      }
    case 'autocomplete':
      return formControlCommon(
        <>
          <InputLabel
            sx={{
              transform: 'none',
              position: 'initial',
              marginBottom: theme.spacing(2),
            }}
            disableAnimation
            htmlFor={field.name}
          >
            {field.label}
          </InputLabel>
          <Autocomplete
            multiple
            id="size-small-outlined-multi"
            size="small"
            limitTags={2}
            options={fieldOptions}
            getOptionLabel={(option) => option.label}
            defaultValue={fieldOptions.filter(
              (option) => option.label === value
            )}
            renderInput={(params) => (
              <TextField {...params} placeholder={`+${field.name}`} />
            )}
            onChange={(event, newValue) => {
              handleFieldChange({
                target: {
                  name: field.name,
                  value: newValue.map((item) => item.label),
                },
              });
            }}
          />
          <FormHelperText>
            {field.helperText}{' '}
            {field.helperTextLink?.href ? (
              <Link href={field.helperTextLink.href} variant="body2">
                {field.helperTextLink.text}
              </Link>
            ) : (
              ''
            )}
          </FormHelperText>
        </>
      );
    case 'section':
      return formControlCommon(
        <Grid item xs={12} key={field.name}>
          <Typography
            variant="h6"
            className={`formSectionTitle ${
              field.inputProps?.titleClass ? field.inputProps?.titleClass : ''
            }`}
            sx={{ marginBottom: theme.spacing(2), marginTop: theme.spacing(4) }}
          >
            {field.label}
          </Typography>
          <Grid container columnSpacing={6}>
            {field.fields.map(() => (
              <FieldRenderer field={field} onChange={onChange} />
            ))}
          </Grid>
        </Grid>
      );
    case 'empty':
      return formControlCommon();
    case 'repeater':
      return formControlCommon(
        <>
          <InputLabel
            sx={{
              transform: 'none',
              position: 'initial',
              marginBottom: theme.spacing(2),
            }}
            disableAnimation
            htmlFor={field.name}
          >
            {field.label}
          </InputLabel>
          {renderRepeaterField(field)}
        </>
      );
    // return renderRepeaterField(field);
    default:
      return null;
  }
};

FieldRenderer.propTypes = {
  field: PropTypes.object.isRequired,
  error: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};

export default FieldRenderer;
