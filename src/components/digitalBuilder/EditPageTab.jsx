import {
  AppBar,
  Box,
  Container,
  Toolbar,
  Typography,
  IconButton,
  InputLabel,
  ListItemButton,
  ListItem,
  List,
  Button,
  Paper,
  CircularProgress,
} from '@mui/material';
import 'assets/scss/Form.scss';
import 'assets/scss/digitalBuilder/leftBar.scss';
import { Formik, Field, Form } from 'formik';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';
import {
  getPageData,
  getPageTypes,
  getPageLayoutDirections,
  getNewsletterTypes,
  getRelatedSections,
  getRelatedSubsections,
  deletePage,
  duplicatePage,
} from '../../api/digitalBuilder';
import { getStoryContentPages } from '../../api/stories';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const validationSchema = Yup.object({
  pageTitle: Yup.string().required('Page title is required'),
  //pageMetaTitle: Yup.string().required('Meta title is required'),
  // pageTags: Yup.string().required('Tags are required'),
  // pageType: Yup.string().required('Page type is required'),
  // pageLayoutDirection: Yup.string().required('Layout direction is required'),
  // pageMetaKeywords: Yup.string().required('Meta keywords are required'),
  // pageMetaDescription: Yup.string().required('Meta description is required'),
});

const EditPageTab = ({
  pageId,
  closeClick,
  updatePageHandler,
  fetchPages,
  saving,
}) => {
  const [formFields, setFormFields] = useState({});
  const [loading, setLoading] = useState(true);
  const [dropdownLoading, setDropdownLoading] = useState(true);
  const [pageTypes, setPageTypes] = useState([]);
  const [storyContentPages, setStoryContentPages] = useState([]);
  const [layoutDirections, setLayoutDirections] = useState([]);
  const [newsletterTypes, setNewsletterTypes] = useState([]);
  const [relatedSections, setRelatedSections] = useState([]);
  const [relatedSubSections, setRelatedSubSections] = useState([]);
  const [deleting, setDeleting] = useState(false);
  const [duplicating, setDuplicating] = useState(false);

  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const [
          pageDataResponse,
          relatedSectionsResponse,
          relatedSubSectionsResponse,
          pageTypesResponse,
          storyPagesResponse,
          layoutDirectionsResponse,
          newsletterTypesResponse,
        ] = await Promise.all([
          getPageData({ page_id: pageId }),
          getRelatedSections({ channel_id: activeChannelId }),
          getRelatedSubsections({ channel_id: activeChannelId }),
          getPageTypes(),
          getStoryContentPages(),
          getPageLayoutDirections(),
          getNewsletterTypes(),
        ]);

        setFormFields(pageDataResponse.data);
        setRelatedSections(relatedSectionsResponse.data || []);
        setRelatedSubSections(relatedSubSectionsResponse.data || []);
        const modifiedPageTypes = pageTypesResponse.data.map((type) => ({
          label: type.title,
          value: type.key,
        }));
        const modifiedContentPages = storyPagesResponse.data.map((type) => ({
          label: type.ct_name,
          value: type.ct_id,
        }));
        const modifiedLayoutDirections = layoutDirectionsResponse.data.map(
          (type) => ({
            label: type.title,
            value: type.key,
          })
        );
        const modifiedNewsLettertypes = newsletterTypesResponse.data.map(
          (type) => ({
            label: type.title,
            value: type.key,
          })
        );
        setPageTypes(modifiedPageTypes || []);
        setStoryContentPages(modifiedContentPages || []);
        setLayoutDirections(modifiedLayoutDirections || []);
        setNewsletterTypes(modifiedNewsLettertypes || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
        setDropdownLoading(false);
      }
    };

    if (pageId) {
      fetchAllData();
    }
  }, [pageId]);

  const handleSubmit = async (values) => {
    const payload = {
      p_id: values.pageId,
      p_title: values.pageTitle,
      page_type: values.pageType.value,
      page_data: {
        page_set_as: values.pageSetAs.value,
        page_tags: values.pageTags.map((tag) => tag.title),
        page_type: values.pageType.value,
        page_title: values.pageTitle,
        page_layout_direction: values.pageLayoutDirection,
        page_meta_title: values.pageMetaTitle,
        page_meta_keywords: values.pageMetaKeywords,
        page_meta_description: values.pageMetaDescription || '',
        page_related_sections: values.pageRelatedSections || [],
        page_related_subsections: values.pageRelatedSubsections || [],
        page_header_script: values.pageHeaderScript || '',
        page_set_as_homepage: values.pageSetAsHomepage,
        page_not_indexable: values.pageNotIndexable,
        page_article_content_type: values.pageArticleContentType?.value,
      },
    };
    updatePageHandler(payload);
  };
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deletePage({ page_id: pageId });
      toast.success('Page deleted successfully');

      closeClick();
    } catch (error) {
      toast.success('Fail to deleting page:');
    } finally {
      fetchPages();
      setDeleting(false);
    }
  };
  const handleDuplicate = async () => {
    setDuplicating(true);
    try {
      const payload = {
        page_id: pageId,
        p_title: formFields.page_data?.page_title || values.pageTitle,
        page_type: formFields.page_data?.page_type?.key || values.pageType,
      };
      await duplicatePage(payload);
      toast.success('Page Duplicated successfully');

      closeClick();
    } catch (error) {
      toast.success('Fail to Duplicate page:');
    } finally {
      fetchPages();
      setDuplicating(false);
    }
  };

  const commonStyle = {
    width: '100%',
  };

  const labelStyle = {
    fontSize: '14px',
    color: palette.neutral[800],
    marginBottom: '4px',
  };
  const initialValues = {
    pageId: formFields?.p_id,
    pageTitle: formFields.page_data?.page_title || '',
    pageMetaTitle: formFields.page_data?.page_meta_title || '',
    pageTags: Array.isArray(formFields.page_data?.page_tags)
      ? formFields.page_data.page_tags.map((tag) => ({ title: tag }))
      : [],

    // pageTags: [{ title: 'tag1' }, { title: 'tag2' }, { title: 'tag3' }],
    pageType: formFields.page_data?.page_type
      ? {
          value: formFields.page_data.page_type.key,
          label: formFields.page_data.page_type.title,
        }
      : { value: '', label: '' },
    pageLayoutDirection:
      formFields.page_data?.page_layout_direction?.key ||
      layoutDirections?.[0]?.value ||
      '',

    pageSetAs: formFields.page_data?.page_set_as?.key || '',
    pageMetaDescription: formFields.page_data?.page_meta_description || '',
    pageMetaKeywords: formFields.page_data?.page_meta_keywords || '',
    pageRelatedSections:
      formFields.page_data?.page_related_sections?.map(
        (section) => section.SEC_ID
      ) || [],
    pageRelatedSubsections:
      formFields.page_data?.page_related_subsections?.map(
        (subSection) => subSection.subs_id
      ) || [],
    pageArticleContentType: formFields.page_data?.page_article_content_type
      ? {
          value: formFields.page_data.page_article_content_type.ct_id,
          label: formFields.page_data.page_article_content_type.ct_name,
        }
      : { value: '', label: '' },
    pageSetAsHomepage: formFields.page_data?.page_set_as_homepage || false,
    pageNotIndexable: formFields.page_data?.page_not_indexable || false,
    pageHeaderScript: formFields.page_data?.page_header_script || '',
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({
        values,
        handleChange,
        handleBlur,
        errors,
        touched,
        isSubmitting,
        setFieldValue,
      }) => (
        <Form>
          <Container
            sx={{ padding: '0 !important' }}
            maxWidth="100%"
            className={`mainSideDrawer`}
          >
            <AppBar
              position="static"
              color="primary"
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                padding: '0 12px',
              }}
            >
              <Box flexGrow={1}>
                <Toolbar>
                  <Typography variant="h6"></Typography>
                </Toolbar>
              </Box>
              <IconButton
                onClick={closeClick}
                variant="text"
                color="default"
                sx={{
                  color: palette.background.default,
                  '&:hover': { color: palette.neutral[600] },
                }}
              >
                <X size={20} />
              </IconButton>
            </AppBar>
            <Paper
              className="content"
              sx={{ backgroundColor: 'white', padding: '0 12px' }}
            >
              {loading && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.7)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 10,
                  }}
                >
                  <CircularProgress />
                </Box>
              )}
              <Box>
                <Box
                  display={'flex'}
                  alignItems={'center'}
                  className="titleBlock"
                  sx={{ paddingBottom: '16px' }}
                >
                  <Box flexGrow={1}>
                    <Typography variant="h6" mr={4}>
                      Edit page
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Button
                      type="button"
                      variant="contained"
                      color="error"
                      disabled={deleting || saving || duplicating}
                      onClick={handleDelete}
                    >
                      {deleting ? <CircularProgress size={24} /> : 'Delete'}
                    </Button>
                    <Button
                      type="button"
                      variant="contained"
                      color="primary"
                      disabled={deleting || saving || duplicating}
                      onClick={handleDuplicate}
                    >
                      {duplicating ? (
                        <CircularProgress size={24} />
                      ) : (
                        'Duplicate'
                      )}
                    </Button>

                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      disabled={deleting || saving || duplicating}
                    >
                      {saving ? <CircularProgress size={24} /> : 'Save'}
                    </Button>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    maxHeight: 'calc(100vh - 176px)',
                    overflowY: 'auto',
                    gap: 6,
                    padding: '10px',
                    '&::-webkit-scrollbar': {
                      display: 'none',
                    },
                  }}
                >
                  <UiComponents.CustomInput
                    label={'Page Title'}
                    id="pageTitle"
                    name="pageTitle"
                    value={values.pageTitle}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.pageTitle && Boolean(errors.pageTitle)}
                    helperText={touched.pageTitle && errors.pageTitle}
                    required
                    size="small"
                  />

                  <UiComponents.CustomSelect
                    label="Page Type"
                    name="pageType"
                    value={values.pageType}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    options={pageTypes}
                    required
                    size="small"
                    placeholder={
                      formFields.page_data?.page_type?.title ||
                      'Select Page Type'
                    }
                  />

                  <UiComponents.CustomSelect
                    isMultiple={false}
                    label="Page Article Content Type"
                    name="pageArticleContentType"
                    size="small"
                    id="pageArticleContentType"
                    value={values.pageArticleContentType}
                    onChange={handleChange}
                    options={storyContentPages}
                    placeholder={
                      formFields.page_data?.page_article_content_type
                        ?.ct_name || 'Select Artical Content Type'
                    }
                  />

                  <UiComponents.CustomInput
                    label={'Meta Title'}
                    id="pageMetaTitle"
                    name="pageMetaTitle"
                    value={values.pageMetaTitle}
                    onChange={handleChange}
                    size="small"
                  />

                  <UiComponents.CustomInputChip
                    label={'Tags'}
                    id="pageTags"
                    name="pageTags"
                    placeholder="Enter Page Tags"
                    freeSolo={true}
                    size="small"
                    value={values.pageTags}
                    onChange={(val) => setFieldValue('pageTags', val)}
                  />

                  <UiComponents.CustomRadio
                    label="Layout Direction"
                    id="pageLayoutDirection"
                    name="pageLayoutDirection"
                    display="flex"
                    groupStyles={{
                      flexDirection: 'row',
                    }}
                    required={true}
                    options={layoutDirections}
                    value={values.pageLayoutDirection}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <UiComponents.CustomTextarea
                    label={'Meta Keywords'}
                    minRows={4}
                    id="pageMetaKeywords"
                    name="pageMetaKeywords"
                    rows="column"
                    value={values.pageMetaKeywords}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.pageMetaKeywords &&
                      Boolean(errors.pageMetaKeywords)
                    }
                    helperText={
                      touched.pageMetaKeywords && errors.pageMetaKeywords
                    }
                    required
                    size="small"
                  />
                  <UiComponents.CustomTextarea
                    label={'Meta Description'}
                    minRows={4}
                    id="pageMetaDescription"
                    name="pageMetaDescription"
                    value={values.pageMetaDescription}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.pageMetaDescription &&
                      Boolean(errors.pageMetaDescription)
                    }
                    helperText={
                      touched.pageMetaDescription && errors.pageMetaDescription
                    }
                    required
                    size="small"
                  />

                  <Box sx={commonStyle}>
                    <InputLabel htmlFor="Related Sections" sx={labelStyle}>
                      Related Sections
                    </InputLabel>
                    <List
                      sx={{
                        border: `1px solid ${palette.neutral[200]}`,
                        borderRadius: '4px',
                        height: '160px',
                        overflowY: 'auto',
                      }}
                      aria-label="contacts"
                    >
                      {relatedSections.map((section) => (
                        <ListItem key={section.SEC_ID} disablePadding>
                          <ListItemButton
                            onClick={() => {
                              // Extracting only SEC_ID values from selected sections
                              const selectedSections =
                                values.pageRelatedSections.includes(
                                  section.SEC_ID
                                )
                                  ? values.pageRelatedSections.filter(
                                      (id) => id !== section.SEC_ID
                                    ) // Deselect
                                  : [
                                      ...values.pageRelatedSections,
                                      section.SEC_ID,
                                    ]; // Select

                              handleChange({
                                target: {
                                  name: 'pageRelatedSections',
                                  value: selectedSections,
                                },
                              });
                            }}
                            selected={values.pageRelatedSections.includes(
                              section.SEC_ID
                            )} // Check if the section is selected
                          >
                            <Typography variant="body2">
                              {section.SEC_NAME}
                            </Typography>
                          </ListItemButton>
                        </ListItem>
                      ))}
                    </List>
                  </Box>

                  <Box sx={commonStyle}>
                    <InputLabel htmlFor="Related Sub Sections" sx={labelStyle}>
                      Related Subsections
                    </InputLabel>
                    <List
                      sx={{
                        border: `1px solid ${palette.neutral[200]}`,
                        borderRadius: '4px',
                        height: '160px',
                        overflowY: 'auto',
                      }}
                      aria-label="contacts"
                    >
                      {relatedSubSections.map((subSection) => (
                        <ListItem key={subSection.subs_id} disablePadding>
                          <ListItemButton
                            onClick={() => {
                              // Handling subsection selection/deselection
                              const selectedSubsections =
                                values.pageRelatedSubsections.includes(
                                  subSection.subs_id
                                )
                                  ? values.pageRelatedSubsections.filter(
                                      (id) => id !== subSection.subs_id
                                    )
                                  : [
                                      ...values.pageRelatedSubsections,
                                      subSection.subs_id,
                                    ]; // Add to selected array

                              handleChange({
                                target: {
                                  name: 'pageRelatedSubsections',
                                  value: selectedSubsections,
                                },
                              });
                            }}
                            selected={values.pageRelatedSubsections.includes(
                              subSection.subs_id
                            )} // Check if this subsection is selected
                          >
                            <Typography variant="body2">
                              {subSection.subs_name}
                            </Typography>
                          </ListItemButton>
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                  <Box
                    sx={{
                      width: '100%',
                      display: 'flex',
                      gap: 4,
                    }}
                  >
                    <UiComponents.CustomToggle
                      label="Set as Home Page"
                      id="setasHomePage"
                      checked={values.pageSetAsHomepage}
                      onChange={() =>
                        setFieldValue(
                          'pageSetAsHomepage',
                          !values.pageSetAsHomepage
                        )
                      }
                    />
                    <UiComponents.CustomToggle
                      label="Is Not Indexable"
                      id="isNotIndexable"
                      checked={values.pageNotIndexable}
                      onChange={() =>
                        setFieldValue(
                          'pageNotIndexable',
                          !values.pageNotIndexable
                        )
                      }
                    />
                  </Box>
                  <Box sx={commonStyle}>
                    <UiComponents.CustomSelect
                      label="Set as.."
                      name="pageSetAs"
                      value={values.pageSetAs}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.pageSetAs && Boolean(errors.pageSetAs)}
                      helperText={touched.pageSetAs && errors.pageSetAs}
                      options={newsletterTypes}
                      required
                      size="small"
                      placeholder={
                        formFields.page_data?.page_set_as?.title || 'Select'
                      }
                    />
                  </Box>

                  <UiComponents.CustomTextarea
                    label={'Meta Description'}
                    minRows={4}
                    id="pageMetaDescription"
                    name="pageMetaDescription"
                    value={values.pageMetaDescription}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.pageMetaDescription &&
                      Boolean(errors.pageMetaDescription)
                    }
                    helperText={
                      touched.pageMetaDescription && errors.pageMetaDescription
                    }
                    required
                    size="small"
                  />

                  <Box sx={commonStyle}>
                    <Field name="pageHeaderScript">
                      {({ field, form, meta }) => (
                        <UiComponents.CustomTextarea
                          label="Header Script"
                          id="headerScript"
                          minRows={4}
                          {...field}
                          error={meta.touched && Boolean(meta.error)}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Box>
                  <Box sx={commonStyle}>
                    <Field name="footerHeaderScript">
                      {({ field, form, meta }) => (
                        <UiComponents.CustomTextarea
                          label="Footer Script"
                          id="footerScript"
                          minRows={4}
                          {...field}
                          error={meta.touched && Boolean(meta.error)}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Container>
        </Form>
      )}
    </Formik>
  );
};

export default EditPageTab;
