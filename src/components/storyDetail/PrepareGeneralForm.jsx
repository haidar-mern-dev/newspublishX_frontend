import { Box, CircularProgress, Typography } from '@mui/material';
import { Plus } from 'lucide-react';
import PropTypes from "prop-types";
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { generalPrepareStoryForm } from '../../api/stories';
import palette from '../../theme/palette';
import PrepareStoryDynamicForm from '../dynamicForm/PrepareStoryDyanmicForm';
import { CustomIconButton } from '../ui';
import AddMore from './generalFormModals/AddMore';

const PrepareGeneralForm = ({
  styles,
  formik,
  loading,
  dropdownData,
  subSection,
  storyPublishEligibility,
  onFormDataChange,
  onValidationChange,
  editorData,
  setChannelId
}) => {
  const [formFields, setFormFields] = useState([]);
  const [formLoading, setFormLoading] = useState(true);
  const { story_id } = useSelector((state) => state.common.activeIds);
  const [showModal, setShowModal] = useState(false);
  useEffect(() => {
    const fetchFormFields = async () => {
      try {
        setFormLoading(true);
        const response = await generalPrepareStoryForm({ story_id: story_id });
        if (response?.success) {
          setFormFields(response?.data?.sections[0]?.fields);
          setChannelId(response?.data?.sections[0]?.fields.find(field => {
            
            if (field.name === 'channel_id') {
              return field.value;
            }

          }));
        } else {
          console.error('Invalid response structure:', response);
        }
      } catch (error) {
        console.error('Failed to fetch general form fields:', error);
      } finally {
        setFormLoading(false);
      }
    };

    fetchFormFields();
  }, [story_id]);

  if (formLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="300px"
      >
        <CircularProgress />
      </Box>
    );
  }
  return (
    <>
      <PrepareStoryDynamicForm
        styles={styles}
        data={formFields}
        onSubmit={(fields) => {
          console.log(fields, "123");

        }}
        onFormDataChange={onFormDataChange}
        onValidationChange={onValidationChange}
        editorData={editorData}
        formFields={formFields}
      />
      {storyPublishEligibility.show_multi_sections_management &&
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            mt: -6,
            cursor: 'pointer',
          }}
          onClick={() => setShowModal(true)}

        >
          <Typography
            variant="body2"
            fontWeight={600}
            sx={{
              color: palette.primary[700],
              display: 'flex',
            }}
          >
            Add More
          </Typography>
          <CustomIconButton>
            <Plus />
          </CustomIconButton>
        </Box>
      }
      {
        showModal &&
        <AddMore
          isModalOpen={showModal}
          setIsModalOpen={setShowModal}
          story_id={story_id}
          onSave={() => {
            setShowModal(false);
          }}
        />
      }
    </>
    // <Box className={styles.formBody}>
    //   <UiComponents.CustomInput
    //     name="articleName"
    //     value={formik.values.articleName}
    //     error={Boolean(formik.errors.articleName)}
    //     helperText={formik.errors.articleName}
    //     label="Article Name"
    //     size="large"
    //     required={true}
    //     onChange={formik.handleChange}
    //   />
    //   <UiComponents.CustomSelect
    //     label="Publication"
    //     name="publication"
    //     value={formik.values.publication}
    //     onChange={formik.handleChange}
    //     size="large"
    //     error={Boolean(formik.errors.publication)}
    //     required={true}
    //     loading={loading}
    //     options={dropdownData?.channels?.map((item) => ({
    //       value: item.PUB_ID,
    //       label: item.PUB_NAME,
    //     }))}
    //   />
    //   <UiComponents.CustomSelect
    //     label="Section"
    //     name="section"
    //     value={formik.values.section}
    //     size="large"
    //     options={dropdownData?.sections?.map((item) => ({
    //       value: item.SEC_ID,
    //       label: item.SEC_NAME,
    //     }))}
    //     onChange={(event) => {
    //       formik.handleChange(event);
    //       setSection(event.target.value);
    //     }}
    //     loading={loading}
    //   />
    //   <UiComponents.CustomSelect
    //     label="Subsection"
    //     name="subsection"
    //     value={formik.values.subsection}
    //     size="large"
    //     disabled={subSection.length === 0}
    //     options={subSection}
    //     onChange={formik.handleChange}
    //   />
    //   <UiComponents.CustomDatePicker
    //     label="Issue Date"
    //     name="issueData"
    //     value={formik.values.issueData}
    //     placeholder="Select Date"
    //     size="large"
    //     onChange={formik.handleChange}
    //   />
    //   <UiComponents.CustomSelect
    //     label="Status"
    //     name="status"
    //     value={formik.values.status}
    //     size="large"
    //     options={dropdownData?.statuses?.map((item) => ({
    //       value: item.STA_ID,
    //       label: item.STA_NAME,
    //     }))}
    //     onChange={formik.handleChange}
    //     loading={loading}
    //   />
    //   <UiComponents.CustomSelect
    //     label="Assigned To"
    //     name="assignedTo"
    //     value={formik.values.assignedTo}
    //     size="large"
    //     options={dropdownData?.authors?.map((item) => ({
    //       value: item.a_id,
    //       label: item.name,
    //     }))}
    //     onChange={formik.handleChange}
    //     loading={loading}
    //   />
    //   <UiComponents.CustomSelect
    //     label="Articles Flags"
    //     name="articlesFlags"
    //     value={formik.values.articlesFlags}
    //     size="large"
    //     options={dropdownData?.storyFlag?.map((item) => ({
    //       value: item.af_id,
    //       label: item.af_value,
    //     }))}
    //     onChange={formik.handleChange}
    //   />
    //   <Box sx={{ gridColumn: 'span 2' }}>
    //     <UiComponents.CustomSelect
    //       name="storyType"
    //       value={formik.values.storyType}
    //       onChange={formik.handleChange}
    //       options={dropdownData?.storyTypes?.map((item) => ({
    //         value: item.ct_id,
    //         label: item.ct_name,
    //       }))}
    //       label="Story Type"
    //       size="large"
    //       disabled={true}
    //     />
    //   </Box>
    // </Box>
  );
};

PrepareGeneralForm.propTypes = {
  formik: PropTypes.any,
  dropdownData: PropTypes.object,
  styles: PropTypes.object,
  loading: PropTypes.bool,
  setSection: PropTypes.any,
  subSection: PropTypes.any,
  storyPublishEligibility: PropTypes.object,
  onFormDataChange: PropTypes.func,
  onValidationChange: PropTypes.func,
  editorData: PropTypes.object,
  setChannelId: PropTypes.func,
};

export default PrepareGeneralForm;
