import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  InputLabel,
  Link,
  TextField,
  Typography,
  Tabs,
  Tab,
} from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import dayjs from 'dayjs';
import { ChevronDown } from 'lucide-react';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import ProgressElement from 'components/common/ProgressElement';
import theme from 'theme';
import api from 'utils/api';
import { CustomCheckbox, CustomIconButton, CustomSelect, CustomDatePicker,
  CustomRadio,
  CustomTimePicker,
  CustomToggle,
  CustomInput, } from '../ui';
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
                  <Grid
                    item
                    xs={field.mobileGridSize || field.gridSize || 12}
                    key={index}
                  >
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
                <RemoveIcon />
              </CustomIconButton>
            </Grid>
          </Grid>
        </Box>
      ))}
      <Box textAlign="center" mt={2}>
        <CustomIconButton onClick={onAdd} aria-label="add">
          <AddIcon />
        </CustomIconButton>
      </Box>
    </Box>
  );
};

const DynamicForm = ({
  formFields,
  handleChange,
  initialValues,
  onSave,
  onOpenModal,
  onCancel,
  hideBottomButtons = false,
}) => {
  const [formValues, setFormValues] = useState({});
  const [options, setOptions] = useState({});
  const [copiedFormFields, setCopiedFormFields] = useState({ ...formFields });
  const [repeaters, setRepeaters] = useState({});
  const [fieldsSet, setFieldsSet] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fieldLoading, setFieldLoading] = useState({});

  useEffect(() => {}, [repeaters]);

  const spreadFields = (fields) => {
    let newFieldsValues = {};
    let newFields = [];

    if (fields?.sections?.length > 0) {
      fields.sections.forEach((section) => {
        spreadFields(section);
      });
    }
    if (fields?.fields?.length > 0) {
      fields.fields.forEach((field) => {
        if (field?.fields?.length > 0) {
          spreadFields(field);
        } else if (field) {
          if (field.type !== 'empty') {
            newFields.push(field);
          }
          if (field.value) {
            newFieldsValues[field.name] =
              initialValues && initialValues[field.name]
                ? initialValues[field.name]
                : field.value;
          }
          // newFields.push({[field.id]: field.value});
        }
      });
    }
    setFormValues((prev) => ({ ...prev, ...newFieldsValues }));
    setFieldsSet((prev) => [...prev, ...newFields]);
  };

  useEffect(() => {
    if (!formFields || Object.keys(formFields).length === 0) {
      console.warn('formFields is undefined or empty');
      return;
    }
    setCopiedFormFields({ ...formFields });
    if (initialValues) {
      setFormValues(initialValues);
    }
    formFields?.sections?.forEach((section) => {
      spreadFields(section);
    });
    if (Object.keys(formFields).length) {
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, [formFields]);

  useEffect(() => {
    if (
      !copiedFormFields ||
      !copiedFormFields.sections ||
      copiedFormFields.sections.length === 0
    ) {
      console.warn('No sections available in copiedFormFields');
      return;
    }
    copiedFormFields?.sections?.forEach((section) => {
      section.fields.forEach((field) => {
        if (field.inputProps?.is_dynamic && !field.inputProps?.depends_on) {
          fetchOptions(field.name, field.inputProps.api_url);
        }
      });
    });
  }, []);

  const fetchOptions = async (fieldName, apiUrl, dependsOn) => {
    try {
      setFieldLoading((prev) => ({ ...prev, [fieldName]: true }));
      let requestOptions = {
        method: 'GET',
      };
      if (dependsOn) {
        if (dependsOn.name === 'channel_id') {
          requestOptions.data = {
            [dependsOn.name]: [dependsOn.value],
          };
        } else {
          requestOptions.data = {
            [dependsOn.name]: dependsOn.value,
          };
        }
      }
      let response;
      if (
        requestOptions?.data?.channel_id &&
        requestOptions?.data?.channel_id[0]
      ) {
        response = await api.helpers.getServerApi(apiUrl, {
          data: { channel_id: [requestOptions?.data?.channel_id[0].value] },
          method: 'GET',
        });
      } else if (requestOptions?.data?.section_id) {
        response = await api.helpers.getServerApi(apiUrl, {
          data: { section_id: requestOptions?.data?.section_id.value },
          method: 'GET',
        });
      } else {
        response = await api.helpers.getServerApi(apiUrl, requestOptions);
      }
      setOptions((prevOptions) => ({
        ...prevOptions,
        [fieldName]: response.data,
      }));
      setCopiedFormFields((prevState) => {
        const newSections = prevState.sections.map((section) => {
          const newFields = section.fields.map((f) => {
            if (f.name === fieldName) {
              f.inputProps.options = response.data.data.map((option) => ({
                value: option[f.inputProps.option_value],
                label: option[f.inputProps.option_label],
              }));
              f.inputProps.fetched = true;
            }
            return f;
          });
          return { ...section, fields: newFields };
        });
        return { ...prevState, sections: newSections };
      });
    } catch (error) {
      console.error(`Error fetching options for ${fieldName}:`, error);
    } finally {
      setFieldLoading((prev) => ({ ...prev, [fieldName]: false })); // End loading
    }
  };

  const handleFieldChange = (event) => {
    const { name, value, checked, type, files } = event.target;
    const fieldLayout = fieldsSet.find((field) => field.name === name);
    // return;
    if (Array.isArray(fieldLayout.value)) {
      if (fieldLayout.type === 'select') {
        if (fieldLayout.inputProps.multiple) {
          if (formValues[name].includes(value)) {
            const updatedValues = formValues[name].filter(
              (item) => item !== value
            );
            setFormValues({
              ...formValues,
              [name]: updatedValues,
            });
          } else {
            setFormValues({
              ...formValues,
              [name]: [...formValues[name], ...value],
            });
          }
        } else {
          setFormValues({
            ...formValues,
            [name]: value,
          });
        }
      } else {
        const updatedValues = checked
          ? [...formValues[name], value] // Add value if checked
          : formValues[name].filter((item) => item !== value); // Remove value if unchecked
        setFormValues({
          ...formValues,
          [name]: updatedValues,
        });
      }
    } else {
      setFormValues({
        ...formValues,
        [name]: type === 'checkbox' || type === 'switch' ? checked : value,
      });
    }
    handleChange(event);

    // Fetch dependent field options if necessary
    copiedFormFields?.sections?.forEach((section) => {
      section.fields.forEach((field) => {
        if (field.inputProps?.depends_on === name) {
          fetchOptions(field.name, field.inputProps.api_url, { name, value });
        }
      });
    });
  };

  const handleSaveClick = () => {
    onSave(formValues);
  };

  const resetForm = () => {
    setFormValues({});
  };

  const renderField = (field) => {
    const value = formValues[field.name] || field.value || '';
    const fieldOptions = field.inputProps?.options || options[field.name] || [];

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
        [repeaterName]: prevRepeaters[repeaterName].filter(
          (_, i) => i !== index
        ),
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
              onChange={handleFieldChange}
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
                onChange={handleFieldChange}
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
              onChange={handleFieldChange}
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
              onChange={handleFieldChange}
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
                    onChange={handleFieldChange}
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
                handleFieldChange({
                  target: { name: field.name, value: date },
                })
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
                handleFieldChange({
                  target: { name: field.name, value: time },
                })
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
                label=""
                onChange={handleFieldChange}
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
            onChange={handleFieldChange}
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
              onChange={handleFieldChange}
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
                      <Typography variant="body1">{article.name}</Typography>
                      <Typography variant="body2">{article.date}</Typography>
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
                    <CustomButton variant="text">Link Media</CustomButton>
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
                onChange={handleFieldChange}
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
              sx={{
                marginBottom: theme.spacing(2),
                marginTop: theme.spacing(4),
              }}
            >
              {field.label}
            </Typography>
            <Grid container columnSpacing={6}>
              {field.fields.map(renderField)}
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
      case 'tabs':
        return formControlCommon(
          <>
            <Tabs
              value={value}
              onChange={(e, newValue) =>
                handleFieldChange({
                  target: { name: field.name, value: newValue },
                })
              }
              aria-label={field.label}
              variant="fullWidth"
              textColor="primary"
              indicatorColor="primary"
            >
              {fieldOptions.map((option) => (
                <Tab
                  key={option.value}
                  value={option.value}
                  label={option.label}
                />
              ))}
            </Tabs>
          </>
        );
      // return renderRepeaterField(field);
      default:
        return null;
    }
  };

  const handleCancel = () => {
    onCancel();
  };

  const actions = {
    handleSaveClick,
    resetForm,
    handleCancel,
  };

  // Dynamically handle button actions
  const handleActionClick = (functionName) => {
    if (actions[functionName]) {
      actions[functionName](); // Trigger the function
    } else {
      console.warn(`Function ${functionName} not found!`);
    }
  };

  const renderAction = (action) => (
    <Box key={action.id} sx={action.style ? action.style : ''}>
      <CustomButton
        variant={action.variant}
        color={action.color}
        size={action.size}
        fullWidth
        onClick={() => handleActionClick(action.function_name)}
        sx={action.style ? action.style : ''}
      >
        {action.label}
      </CustomButton>
    </Box>
  );

  const renderSection = (section, level) => (
    <>
      <Grid
        item
        xs={12}
        key={section.id}
        id={section.id}
        className={level === 'top' ? 'topLevelSection' : ''}
      >
        <Box
          className={`initialSection ${
            section.inputProps?.mainSectionClass
              ? section.inputProps?.mainSectionClass
              : ''
          }`}
        >
          {section.title && (
            <Typography
              variant="h6"
              className={`formSectionTitle ${
                section.inputProps?.titleClass
                  ? section.inputProps?.titleClass
                  : ''
              }`}
              sx={{
                marginBottom: theme.spacing(2),
                marginTop: theme.spacing(4),
              }}
            >
              {section.title}
            </Typography>
          )}
          <Grid container columnSpacing={6}>
            {section.fields.map((field) => renderField(field))}
          </Grid>

          {/* Recursively render nested sections */}
          {section.sections && section.sections.length > 0 && (
            <Grid container columnSpacing={6} mt={2}>
              {section.sections.map(renderSection)}
            </Grid>
          )}
        </Box>
      </Grid>
    </>
  );

  const groupedActions = formFields?.actions?.reduce((acc, action) => {
    const groupKey = action.group || 'default'; // Group by 'group' key, fallback to 'default'
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }
    acc[groupKey].push(action);
    return acc;
  }, {});

  const renderGroupedActions = () => {
    return Object.keys(groupedActions).map((groupKey) => (
      <Box key={groupKey} className={`actionGroup ${groupKey}`}>
        {groupedActions[groupKey].map(renderAction)}
      </Box>
    ));
  };

  if (loading) {
    return <ProgressElement />;
  }

  return (
    <>
      <Grid container columnSpacing={6}>
        {copiedFormFields?.sections?.map((section) =>
          renderSection(section, 'top')
        )}
        <Grid item xs={12}>
          {(!copiedFormFields.actions ||
            copiedFormFields?.actions?.length === 0) &&
          !hideBottomButtons ? (
            <Grid item xs={12}>
              <CustomButton
                variant="contained"
                color="primary"
                fullWidth
                sx={{
                  marginBottom: theme.spacing(10),
                  marginTop: theme.spacing(0),
                }}
                onClick={handleSaveClick}
              >
                Save
              </CustomButton>
            </Grid>
          ) : (
            <Box className="formActions">{renderGroupedActions()}</Box>
          )}
        </Grid>
      </Grid>
    </>
  );
};

DynamicForm.propTypes = {
  formFields: PropTypes.object.isRequired,
  onCancel: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  hideBottomButtons: PropTypes.bool,
  handleChange: PropTypes.func,
  initialValues: PropTypes.object,
  onOpenModal: PropTypes.func,
};

export default DynamicForm;
