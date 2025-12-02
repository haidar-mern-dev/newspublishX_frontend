import { Box, Stepper, Step, StepLabel } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import * as Yup from 'yup';
import { duplicateArticle, getSection } from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import { createDuplicateArticlePayload, validateDuplicatePayload } from '../../utils/duplicateArticleUtils';
import ReusableModal from '../common/ReusableModal';
import { CustomButton } from '../ui';
import DuplicateArticleSingleStep from './DuplicateArticle/DuplicateArticleSingleStep';
import DuplicateArticleStep1 from './DuplicateArticle/DuplicateArticleStep1';
import DuplicateArticleStep2 from './DuplicateArticle/DuplicateArticleStep2';
import DuplicateArticleStep3 from './DuplicateArticle/DuplicateArticleStep3';

const steps = ['Basic Information', 'Configuration', 'Final Settings'];

const DuplicateArticleModal = ({
  closePopup,
  openedPopup,
  selectedStoryId,
  selectedStoryIds = [],
  selectedStoriesData = [],
  handleConfirm = () => {},
  clearSelectedItems = () => {},
}) => {
  const { handleApiError, showSuccess, showError } = useError();
  const dispatch = useDispatch();
  const [activeStep, setActiveStep] = useState(0);
  const [sectionsData, setSectionsData] = useState([]);

  // Determine if this is a single story or multiple stories
  const isMultipleStories = selectedStoryIds.length > 1 || (selectedStoryIds.length === 0 && selectedStoriesData.length > 1);
  const isSingleStory = !isMultipleStories;

  const publicationsData = useSelector(
    (state) => state.dropdown.dropdownData.channels
  );


  useEffect(() => {
    if (publicationsData.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [publicationsData, dispatch]);

  // Fetch sections when publication changes
  const fetchSections = async (publicationId) => {
    try {
      const response = await getSection({
        channel_id: [publicationId],
      }, handleApiError);
      if (response?.success) {
        setSectionsData(
          response.data.map((sec) => ({
            label: sec.SEC_NAME,
            value: sec.SEC_ID,
          }))
        );
      }
    } catch (error) {
      console.error('Error fetching sections:', error);
      setSectionsData([]);
    }
  };


  const validationSchema = Yup.object({
    publication: Yup.object().required('Publication is required'),
    section: Yup.object().required('Section is required'),
    applyOriginalSection: Yup.boolean(),
    duplicateRelatedArticles: Yup.boolean(),
    copyImages: Yup.boolean(),
    storyStatus: (activeStep === 2) ? Yup.object().required('Story status is required') : Yup.object(),
    publishDate: (activeStep === 2) ? Yup.date().required('Publish date is required') : Yup.date(),
  });

  const formik = useFormik({
    initialValues: {
      publication: '',
      section: '',
      applyOriginalSection: false,
      duplicateRelatedArticles: false,
      copyImages: false,
      duplicateSections: [],
      subsections: [],
      storyStatus: '',
      publishDate: new Date(),
    },
    validationSchema,
    onSubmit: async (values) => {
      const payload = createDuplicateArticlePayload(
        values,
        selectedStoriesData,
        'original_images'
      );
      
      const validation = validateDuplicatePayload(payload);
      if (!validation.isValid) {
        showError(`Validation errors: ${validation.errors.join(', ')}`);
        return;
      }
            
      const response = await duplicateArticle(payload, handleApiError);

      if (response?.success) {
        showSuccess(`Article${selectedStoriesData.length > 1 ? 's' : ''} duplicated successfully`);
        handleReset();
        closePopup('duplicate_article');
        handleConfirm();
        clearSelectedItems();
      }
    },
  });


  useEffect(() => {
    if (formik.values.publication && formik.values.publication.value) {
      fetchSections(formik.values.publication.value);
      // Reset section when publication changes
      formik.setFieldValue('section', '');
    } else {
      setSectionsData([]);
    }
  }, [formik.values.publication]);


  const handleNext = () => {
    if (activeStep === 0) {
      // Validate step 1 fields
      if (!formik.values.publication || !formik.values.section) {
        showError('Please select both publication and section.');
        return;
      }
    }
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleReset = () => {
    formik.resetForm();
    setActiveStep(0);
  };

  const handleModalClose = () => {
    handleReset();
    closePopup('duplicate_article');
  };

  const renderStepContent = () => {
    // For single story, show single-step form
    if (isSingleStory) {
      return (
        <DuplicateArticleSingleStep
          formik={formik}
          publicationsData={publicationsData}
          sectionsData={sectionsData}
        />
      );
    }

    // For multiple stories, show multi-step form
    switch (activeStep) {
      case 0:
        return (
          <DuplicateArticleStep1
            formik={formik}
            publicationsData={publicationsData}
            sectionsData={sectionsData}
          />
        );
      case 1:
        return (
          <DuplicateArticleStep2
            formik={formik}
            selectedStoryIds={selectedStoryIds.length ? selectedStoryIds : [selectedStoryId]}
            selectedStoriesData={selectedStoriesData}
            selectedPublication={formik.values.publication}
            selectedSection={formik.values.section}
          />
        );
      case 2:
        return <DuplicateArticleStep3 formik={formik} />;
      default:
        return null;
    }
  };

  const isLastStep = activeStep === steps.length - 1;
  const isFirstStep = activeStep === 0;

  return (
    <>
      <ReusableModal
        open={openedPopup('duplicate_article')}
        handleClose={handleModalClose}
        title={`Duplicate Article${isMultipleStories ? 's' : ''}`}
        maxWidth="md"
      >
        {isMultipleStories && (
          <Box sx={{ width: '100%', mb: 3 }}>
            <Stepper activeStep={activeStep} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
        )}

        <form onSubmit={formik.handleSubmit}>
          <Box sx={{ minHeight: '300px', mb: 3 }}>{renderStepContent()}</Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >


            <CustomButton
              variant="outlined"
              onClick={handleReset}
              color="error"
            >
              Reset
            </CustomButton>

            <Box sx={{ display: 'flex', gap: 2 }}>
              {isSingleStory ? (
                // Single story - just submit button
                <CustomButton
                  type="submit"
                  variant="contained"
                  disabled={!formik.isValid || formik.isSubmitting}
                >
                  {formik.isSubmitting ? 'Duplicating...' : 'Duplicate Article'}
                </CustomButton>
              ) : (
                // Multiple stories - navigation buttons
                <>
                  {!isFirstStep && (
                    <CustomButton variant="outlined" onClick={handleBack}>
                      Back
                    </CustomButton>
                  )}

                  {isLastStep ? (
                    <CustomButton
                      type="submit"
                      variant="contained"
                      disabled={!formik.isValid || formik.isSubmitting}
                    >
                      {formik.isSubmitting ? 'Duplicating...' : 'Duplicate Articles'}
                    </CustomButton>
                  ) : (
                    <CustomButton variant="contained" onClick={handleNext}>
                      Next
                    </CustomButton>
                  )}
                </>
              )}
            </Box>
          </Box>
        </form>
      </ReusableModal>
    </>
  );
};

DuplicateArticleModal.propTypes = {
  closePopup: PropTypes.func.isRequired,
  openedPopup: PropTypes.func.isRequired,
  selectedStoryId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  selectedStoryIds: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.string, PropTypes.number])),
  selectedStoriesData: PropTypes.array,
  handleConfirm: PropTypes.func,
  clearSelectedItems: PropTypes.func,
};

export default DuplicateArticleModal;
