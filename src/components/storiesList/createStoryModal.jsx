import { Box, FormControl, FormHelperText, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import {
  getPublication,
  getSection,
  getSubSection,
  getStoryContentPages,
} from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import ReusableModal from '../common/ReusableModal';
import { CustomButton, CustomSelect } from '../ui';

const CreateStoryModal = ({
  onSubmit,
  onCancel,
  formValues,
  setFormValues,
  loading,
  handleClose,
  isStory = true,
}) => {
  const { handleApiError } = useError();
  const [publication, setPublication] = useState([]);
  const [selection, setSelection] = useState([]);
  const [subSection, setSubSection] = useState([]);
  const [contentType, setContentType] = useState([]);
  const [errors, setErrors] = useState({});
  const [visible, setVisible] = useState(true);

  const fetchPublication = async () => {
    const response = await getPublication(handleApiError);
    if (response?.success) {
      setPublication(
        response.data.map((pub) => ({
          label: pub.PUB_NAME,
          value: pub.PUB_ID,
          pub_type: pub?.pub_type_string,
        }))
      );
    }
  };

  const fetchSection = async (publicationId) => {
    const response = await getSection(
      {
        channel_id: [publicationId],
      },
      handleApiError
    );
    if (response?.success) {
      setSelection(
        response.data.map((sec) => ({
          label: sec.SEC_NAME,
          value: sec.SEC_ID,
        }))
      );
    }
  };

  const fetchSubSection = async (sectionId) => {
    const response = await getSubSection(
      {
        section_id: sectionId,
      },
      handleApiError
    );
    if (response?.success) {
      setSubSection(
        response.data.map((sub) => ({
          label: sub.subs_name,
          value: sub.subs_id,
        }))
      );
    }
  };

  const fetchContentType = async () => {
    const response = await getStoryContentPages({}, handleApiError);
    if (response?.success) {
      setContentType(
        response.data.map((pub) => ({
          label: pub.ct_name,
          value: pub.ct_id,
        }))
      );
    }
  };

  useEffect(() => {
    fetchPublication();
  }, []);


  const handlePublicationChange = () => {
    setSelection([]);
    setSubSection([]);
    setContentType([]);
  };


  useEffect(() => {
    if (formValues.channel_id?.pub_type === 'PRINT') {
      setVisible(false);
    } else {
      setVisible(true);
      fetchContentType();
    }
     if (formValues.channel_id) {
       fetchSection(formValues.channel_id.value);
     }
  }, [formValues.channel_id]);

  useEffect(() => {
    if (formValues.section_id) {
      fetchSubSection(formValues.section_id.value);
    }
  }, [formValues.section_id]);

  useEffect(() => {
    if (formValues.channel_id) {
      setFormValues((prev) => ({
        ...prev,
        section_id: '',
        subsection_id: '',
      }));
    }
  }, [formValues.channel_id]);

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'channel_id':
        error = !value ? 'Required' : '';
        break;
      case 'section_id':
        error = !value ? 'Required' : '';
        break;
      case 'content_type_id':
        error = !value ? 'Required' : '';
        break;
      default:
        break;
    }
    return error;
  };

  const validateForm = () => {
    const newErrors = {
      channel_id: validateField('channel_id', formValues.channel_id),
      ...(visible && { section_id: validateField('section_id', formValues.section_id) }),
      ...(visible && { content_type_id: validateField('content_type_id', formValues.content_type_id) }),
    };

    // Only keep errors that have values
    const filteredErrors = Object.fromEntries(
      Object.entries(newErrors).filter(([_, value]) => value !== '')
    );

    setErrors(filteredErrors);
    return Object.keys(filteredErrors).length === 0;
  };

  const handleBlur = (fieldName) => {
    const error = validateField(fieldName, formValues[fieldName]);
    setErrors((prev) => ({
      ...prev,
      [fieldName]: error,
    }));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    // Clear error when field gets a value
    if (value) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (event) => {
    const payload = {
      channel_id: formValues.channel_id.value,
       section_id: formValues.section_id?.value,
      ...(visible && { subsection_id: formValues.subsection_id?.value }),
      ...(visible && { content_type_id: formValues.content_type_id?.value }),
    };

  

    event.preventDefault();
    if (validateForm()) {
      onSubmit(payload);
    }
  };

  const handleCloseFunction = () => {
    handleClose();
    setErrors({});
    setFormValues({});
    onCancel();
  };

  return (
    <ReusableModal
      open={open}
      handleClose={handleCloseFunction}
      title="Create Article"
      size={{ maxWidth: '400px' }}
    >
      <Box className="formPad noPad noBg">
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxWidth: '400px',
            margin: 'auto',
          }}
        >
          <FormControl
            className={`inputMain dynamicFormInput_select noBottomMargin`}
          >
            <CustomSelect
              name="channel_id"
              label={'Publication'}
              id="channel_id"
              placeholder="Select Publication"
              onChange={(e) => {
                const { value } = e.target;
                setFormValues((prev) => ({
                  ...prev,
                  channel_id: value,
                  section_id: '',
                  subsection_id: '',
                }));
                handlePublicationChange();
                handleChange(e);
              }}
              required
              value={formValues.channel_id}
              options={publication}
              onBlur={() => handleBlur('channel_id')}
              error={!!errors.channel_id}
            />
            {errors.channel_id && (
              <FormHelperText error>{errors.channel_id}</FormHelperText>
            )}
          </FormControl>

          
          <FormControl
            className={`inputMain dynamicFormInput_select noBottomMargin`}
          >
            <CustomSelect
              name="section_id"
              disabled={!formValues.channel_id}
              label={'Section'}
              id="section_id"
              placeholder="Select Section"
              onChange={(e) => handleChange(e)}
              required
              value={formValues.section_id}
              options={selection}
              onBlur={() => handleBlur('section_id')}
              error={!!errors.section_id}
            />
            {errors.section_id && (
              <FormHelperText error>{errors.section_id}</FormHelperText>
            )}
          </FormControl>
          

          {visible && subSection.length > 0 && (
            <FormControl
              className={`inputMain dynamicFormInput_select noBottomMargin`}
            >
              <CustomSelect
                name="subsection_id"
                disabled={!formValues.section_id}
                label={'Sub Section'}
                id="subsection_id"
                placeholder="Select Sub Section"
                onChange={(e) => handleChange(e)}
                value={formValues.subsection_id}
                options={subSection}
              />
            </FormControl>
          )}

          {visible && contentType.length > 0 && (
            <FormControl
              className={`inputMain dynamicFormInput_select noBottomMargin`}
            >
              <CustomSelect
                name="content_type_id"
                label={'Content Type'}
                id="content_type_id"
                placeholder="Select Content Type"
                onChange={(e) => handleChange(e)}
                value={formValues.content_type_id}
                options={contentType}
              />
            </FormControl>
          )}
          {!isStory && (
            <Typography
              variant="caption"
              sx={{ alignSelf: 'center', color: 'red' }}
            >
              This will link to an Event
            </Typography>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: isStory ? '8px' : '0px',
            }}
          >
            <CustomButton
              variant="outlined"
              color="secondary"
              onClick={handleClose}
            >
              Close
            </CustomButton>
            <CustomButton
              variant="contained"
              color="primary"
              type="submit"
              loading={loading}
            >
              Create
            </CustomButton>
          </div>
        </form>
      </Box>
    </ReusableModal>
  );
};

CreateStoryModal.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  formValues: PropTypes.object.isRequired,
  setFormValues: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  isStory: PropTypes.bool,
};

export default CreateStoryModal;
