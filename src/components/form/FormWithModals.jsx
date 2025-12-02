import { Grid, Button, Box, Typography } from '@mui/material';
import { useFormik } from 'formik';
import { useState, useEffect, useCallback } from 'react';
import * as Yup from 'yup';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import ReusableModal from '../common/ReusableModal';
import {
  CustomInput,
  CustomSelect,
  CustomDatePicker,
} from '../ui';
import PollsFormContent from './PollsFormContent';
import RelatedArticlesFormContent from './RelatedArticlesFormContent';

const transformDropdownData = (dropdownType, data) => {
  switch (dropdownType) {
    case 'publications':
      return data.map((pub) => ({
        label: pub?.PUB_NAME,
        value: pub?.PUB_ID,
      }));
    case 'sections':
      return data.map((sec) => ({
        label: sec?.SEC_NAME,
        value: sec?.SEC_ID,
      }));
    case 'subsections':
      return data.map((sub) => ({ label: sub?.SEC_NAME, value: sub?.SEC_ID }));
    case 'statuses':
      return data.map((status) => ({
        label: status?.STA_NAME,
        value: status?.STA_ID,
      }));
    case 'users':
      return data.map((user) => ({ label: user?.username, value: user?.id }));
    case 'articleFlags':
      return data.map((flag) => ({
        label: flag?.af_value,
        value: flag?.af_id,
      }));
    default:
      return data;
  }
};

const FormWithModals = ({ initialData = [], onSubmit }) => {
  const [modalState, setModalState] = useState({
    open: false,
    type: null,
    arrayItems: [],
  });

  const [dropdownOptions, setDropdownOptions] = useState({
    publications: [],
    sections: [],
    subsections: [],
    statuses: [],
    users: [],
    articleFlags: [],
  });

  const [loadedDropdowns, setLoadedDropdowns] = useState({
    publications: false,
    sections: false,
    subsections: false,
    statuses: false,
    users: false,
    articleFlags: false,
  });

  const [dependencies, setDependencies] = useState({
    subsections: null,
  });

  const formik = useFormik({
    initialValues: {
      article_name: '',
      publication: [],
      section: [],
      subsection: [],
      issue_date: null,
      status: '',
      assigned_to: [],
      articles_flags: [],
      story_type: '',
      polls: [],
      related_articles: [],
    },
    validationSchema: Yup.object({
      article_name: Yup.string().required('Article name is required'),
      publication: Yup.string().required('Publication is required'),
      section: Yup.string().required('Section is required'),
      subsection: Yup.string().required('Subsection is required'),
      issue_date: Yup.date().required('Issue date is required'),
      status: Yup.string().required('Status is required'),
      assigned_to: Yup.string().required('Assignment is required'),
      articles_flags: Yup.string(),
      story_type: Yup.string().required('Story type is required'),
      polls: Yup.array(),
      related_articles: Yup.array(),
    }),
    onSubmit: (values) => {
      onSubmit({
        ...values,
      });
    },
  });

  useEffect(() => {
    if (initialData.length > 0) {
      const initialValues = initialData.reduce((acc, field) => {
        acc[field.name] = field.value;
        return acc;
      }, {});
      formik.setValues(initialValues);
    }
  }, [initialData]);

  const fetchDropdownData = useCallback(
    async (dropdownType, params = {}) => {
      if (loadedDropdowns[dropdownType] && dropdownType !== 'subsections')
        return;

      try {
        let url = endPoints.storiesPrepare[dropdownType];

        const response = await getApiCall(url, params);
        const data = response?.data;
        const transformedData = transformDropdownData(dropdownType, data);

        setDropdownOptions((prev) => ({
          ...prev,
          [dropdownType]: transformedData,
        }));

        setLoadedDropdowns((prev) => ({
          ...prev,
          [dropdownType]: true,
        }));
      } catch (error) {
        console.error(`Error fetching ${dropdownType}:`, error);
      }
    },
    [loadedDropdowns]
  );

  // Modal handlers
  const handleOpenModal = (type, elemArray) => {
    setModalState({
      open: true,
      type: type,
      arrayItems: elemArray || formik.values[type] || [],
    });
  };

  const handleCloseModal = () => {
    setModalState({ open: false, type: null, arrayItems: [] });
  };

  // Handle modal content updates
  const handleModalSave = (type, data) => {
    formik.setFieldValue(type, data);
    handleCloseModal();
  };

  const handleFetchSubsections = () => {
    if (!formik?.values?.publication) {
      console.warn('Please select a publication first.');
      return;
    }

    fetchDropdownData('subsections', {
      channel_ids: [formik.values.publication],
    });
  };

  // Fetch subsection data whenever publication changes
  useEffect(() => {
    if (formik.values.publication) {
      fetchDropdownData('subsections', {
        channel_ids: [formik.values.publication],
      });
    }
  }, [formik.values.publication]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    formik.setFieldValue(name, value);
  };

  return (
    <>
      <form onSubmit={formik.handleSubmit}>
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Article Details
          </Typography>

          <Grid container spacing={2}>
            {/* Article Name */}
            <Grid item xs={12} md={6}>
              <CustomInput
                fullWidth
                label="Article Name"
                name="article_name"
                value={formik.values.article_name}
                onChange={handleChange}
                error={
                  formik.touched.article_name &&
                  Boolean(formik.errors.article_name)
                }
                helperText={
                  formik.touched.article_name && formik.errors.article_name
                }
                required
                variant="outlined"
                size="medium"
              />
            </Grid>

            {/* Publication */}
            <Grid item xs={12} md={6}>
              <CustomSelect
                fullWidth
                label="Publication"
                name="publication"
                value={formik.values?.publication}
                onChange={handleChange}
                options={dropdownOptions?.publications}
                error={
                  formik.touched.publication &&
                  Boolean(formik.errors.publication)
                }
                onOpen={() => fetchDropdownData('publications')}
                loading={!loadedDropdowns.publications}
                required
                variant="outlined"
              />
            </Grid>

            {/* Section */}
            <Grid item xs={12} md={6}>
              <CustomSelect
                fullWidth
                label="Section"
                name="section"
                value={formik.values.section}
                onChange={handleChange}
                options={dropdownOptions.sections}
                error={formik.touched.section && Boolean(formik.errors.section)}
                onOpen={() => fetchDropdownData('sections')}
                loading={!loadedDropdowns.sections}
                required
                variant="outlined"
              />
            </Grid>

            {/* Subsection */}
            <Grid item xs={12} md={6}>
              <CustomSelect
                fullWidth
                label="Subsection"
                name="subsection"
                value={formik.values.subsection}
                onChange={handleChange}
                options={dropdownOptions.subsections}
                error={
                  formik.touched.subsection && Boolean(formik.errors.subsection)
                }
                onOpen={handleFetchSubsections}
                loading={!loadedDropdowns.subsections}
                required
                variant="outlined"
                disabled={!formik.values.publication}
                placeholder={
                  formik.values.publication
                    ? 'Select Subsection'
                    : 'Select Publication First'
                }
              />
            </Grid>

            {/* Issue Date */}
            <Grid item xs={12} md={6}>
              <CustomDatePicker
                fullWidth
                label="Issue Date"
                name="issue_date"
                value={formik.values.issue_date}
                onChange={(value) => formik.setFieldValue('issue_date', value)}
                error={
                  formik.touched.issue_date && Boolean(formik.errors.issue_date)
                }
                required
                variant="outlined"
              />
            </Grid>

            {/* Status */}
            <Grid item xs={12} md={6}>
              <CustomSelect
                fullWidth
                label="Status"
                name="status"
                value={formik.values.status}
                onChange={handleChange}
                options={dropdownOptions.statuses}
                error={formik.touched.status && Boolean(formik.errors.status)}
                onOpen={() => fetchDropdownData('statuses')}
                loading={!loadedDropdowns.statuses}
                required
                variant="outlined"
              />
            </Grid>

            {/* Assigned To */}
            <Grid item xs={12} md={6}>
              <CustomSelect
                fullWidth
                label="Assigned To"
                name="assigned_to"
                value={formik.values.assigned_to}
                onChange={handleChange}
                options={dropdownOptions.users}
                error={
                  formik.touched.assigned_to &&
                  Boolean(formik.errors.assigned_to)
                }
                onOpen={() => fetchDropdownData('users')}
                loading={!loadedDropdowns.users}
                required
                variant="outlined"
              />
            </Grid>

            {/* Article Flags */}
            <Grid item xs={12} md={6}>
              <CustomSelect
                fullWidth
                label="Article Flags"
                name="articles_flags"
                value={formik.values.articles_flags}
                onChange={handleChange}
                options={dropdownOptions.articleFlags}
                error={
                  formik.touched.articles_flags &&
                  Boolean(formik.errors.articles_flags)
                }
                onOpen={() => fetchDropdownData('articleFlags')}
                loading={!loadedDropdowns.articleFlags}
                variant="outlined"
              />
            </Grid>

            {/* Story Type */}
            <Grid item xs={12}>
              <CustomInput
                fullWidth
                label="Story Type"
                name="story_type"
                value={formik.values.story_type}
                onChange={handleChange}
                error={
                  formik.touched.story_type && Boolean(formik.errors.story_type)
                }
                helperText={
                  formik.touched.story_type && formik.errors.story_type
                }
                required
                variant="outlined"
              />
            </Grid>

            {/* Related Content Section */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Related Content
              </Typography>
            </Grid>

            {/* Polls Button */}
            <Grid item xs={12} md={6}>
              <Button
                variant="outlined"
                onClick={() => handleOpenModal('polls', formik.values.polls)}
                fullWidth
                sx={{ height: '56px' }}
              >
                Manage Polls ({formik.values.polls.length})
              </Button>
            </Grid>

            {/* Related Articles Button */}
            <Grid item xs={12} md={6}>
              <Button
                variant="outlined"
                onClick={() =>
                  handleOpenModal(
                    'related_articles',
                    formik.values.related_articles
                  )
                }
                fullWidth
                sx={{ height: '56px' }}
              >
                Manage Related Articles ({formik.values.related_articles.length}
                )
              </Button>
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                size="large"
                sx={{ mt: 2 }}
              >
                Save Article
              </Button>
            </Grid>
          </Grid>
        </Box>
      </form>

      {/* Modals */}
      <ReusableModal
        open={modalState.open}
        handleClose={handleCloseModal}
        title={modalState.type === 'polls' ? 'Polls' : 'Related Articles'}
      >
        {modalState.type === 'polls' && (
          <PollsFormContent
            polls={modalState.arrayItems}
            onClose={handleCloseModal}
            onSave={(data) => handleModalSave('polls', data)}
            title="Polls"
          />
        )}
        {modalState.type === 'related_articles' && (
          <RelatedArticlesFormContent
            articles={modalState.arrayItems}
            onClose={handleCloseModal}
            onSave={(data) => handleModalSave('related_articles', data)}
            title="Related Articles"
          />
        )}
      </ReusableModal>
    </>
  );
};

export default FormWithModals;
