import {
  Box,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  FormHelperText,
} from '@mui/material';
import 'assets/scss/Form.scss';
import 'assets/scss/StoryDetails.scss';
import 'assets/scss/digitalBuilder/EditWidget.scss';
import 'assets/scss/digitalBuilder/MenuList.scss';
import 'assets/scss/digitalBuilder/SectionSelector.scss';
import { useFormik } from 'formik';
import {
  ArrowLeft,
  LayoutDashboard,
  ListFilter,
  Paintbrush2,
  PencilLine,
} from 'lucide-react';
import { useEffect, useState, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';
import {
  getElementTypes,
  getWidgetLinkAvailablePages,
  getComponents,
  saveWidget,
  getWidget,
} from '../../api/digitalBuilder';
import ComponentTemplateModal from '../../components/popups/DigitalBuilder/ComponentTemplateModal';
import * as UiComponents from '../../components/ui';
import { setMultipleComponentsVisibility } from '../../store/actions/digitalBuilderActions';
import palette from '../../theme/palette';
import styles from './EditWidget.module.scss';
import FilterElements from './FilterElements';

const EditWidget = () => {
  const dispatch = useDispatch();
  const [elementTypes, setElementTypes] = useState([]);
  const [widgetLinkPages, setWidgetLinkPages] = useState([]);
  const [componentsData, setComponentsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchWidgetLoading, setFetchWidgetLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showFilerSection, setShowFilterSection] = useState(false);
  const [widgetData, setWidgetData] = useState(null);

  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );
  const componentsVisibility = useSelector(
    (state) => state.digitalBuilder.componentsVisibility
  );
  const activePage = useSelector((state) => state.digitalBuilder.selectedPage);

  // Memoize initial values to prevent unnecessary re-renders
  const initialFormValues = useMemo(() => {
    if (widgetData && componentsData.length > 0) {
      const mappedElementType = {
        value: widgetData.element_type.elt_id,
        label: widgetData.element_type.elt_name,
      };

      return {
        id: widgetData.id,
        name: widgetData.name,
        isFluid: widgetData.is_fluid,
        rows: widgetData.width,
        columns: widgetData.height,
        type: mappedElementType,
        pageLink: widgetData.link_to_page
          ? {
              value: widgetData.link_to_page.p_id,
              label: widgetData.link_to_page.p_title,
            }
          : null,
        component: componentsData.find(
          (component) => component.id === widgetData.component.id
        ),
        options: widgetData.options,
        moreSection: '',
        moreSubsection: '',
        moreChildSubsection: '',
        titleRadio: 1,
        start: '',
        limit: '',
        articleAuthor: [],
        sortBy: '',
        searchIn: '',
        include: '',
        exclude: '',
        includeEOA: '',
        excludeEA: '',
        section: [],
        subSection: [],
        accessControlSection: [],
        menu: '',
        secondaryMenu: '',
        freeDynamicHTML: '',
      };
    }

    return {
      name: '',
      type: '',
      pageLink: '',
      rows: '',
      columns: '',
      isFluid: false,
      component: '',
      moreSection: '',
      moreSubsection: '',
      moreChildSubsection: '',
      titleRadio: 1,
      start: '',
      limit: '',
      articleAuthor: [],
      sortBy: '',
      searchIn: '',
      include: '',
      exclude: '',
      includeEOA: '',
      excludeEA: '',
      section: [],
      subSection: [],
      accessControlSection: [],
      menu: '',
      secondaryMenu: '',
      freeDynamicHTML: '',
    };
  }, [widgetData, componentsData]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Make both API requests in parallel
        const [typesResponse, pagesResponse, componentsResponse] =
          await Promise.all([
            getElementTypes(),
            getWidgetLinkAvailablePages({ channel_id: activeChannelId }),
            getComponents(),
          ]);

        // Handle element types
        if (typesResponse.success) {
          const mappedTypes = typesResponse.data.map((type) => ({
            value: type.elt_id,
            label: type.elt_name,
            ...type,
          }));
          setElementTypes(mappedTypes);
        } else {
          throw new Error(
            typesResponse.message || 'Failed to fetch element types'
          );
        }

        // Handle widget link pages
        if (pagesResponse.success) {
          const mappedWidgetLinkPages = pagesResponse.data.map((type) => ({
            value: type.p_id,
            label: type.p_title,
          }));
          setWidgetLinkPages(mappedWidgetLinkPages);
        } else {
          throw new Error(
            pagesResponse.message || 'Failed to fetch widget link pages'
          );
        }
        if (componentsResponse.success) {
          setComponentsData(componentsResponse.data.components);
        }
      } catch (err) {
        setError(err.message || 'An error occurred while fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeChannelId]);

  useEffect(() => {
    const shouldFetchWidget =
      componentsVisibility.editWidget?.data?.isPBVAction ||
      componentsVisibility.editWidget?.data?.id;

    if (shouldFetchWidget) {
      setFetchWidgetLoading(true);
      const widgetId = componentsVisibility?.editWidget?.data?.id;

      const fetchWidgetData = async () => {
        try {
          const response = await getWidget({
            page_id: activePage.p_id,
            widget_id: widgetId,
          });
          if (response.success) {
            setWidgetData(response.data);
          } else {
            throw new Error(response.message || 'Failed to fetch widget data');
          }
        } catch (err) {
          setError(
            err.message || 'An error occurred while fetching widget data'
          );
        } finally {
          setFetchWidgetLoading(false);
        }
      };

      fetchWidgetData();
    }
  }, [componentsVisibility?.editWidget?.data?.id, activePage.p_id]);

  const widgetAndDesignSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string().required('Widget name is required'),
        type: Yup.object().nullable().required('Element type is required'),
        pageLink: Yup.object().nullable().required('Page link is required'),
        rows: Yup.number()
          .typeError('Rows must be a number')
          .required('Rows are required')
          .min(2, 'Rows must be at least 2'),
        columns: Yup.number()
          .typeError('Columns must be a number')
          .required('Columns are required')
          .min(2, 'Columns must be at least 2'),
      }),
    []
  );

  const handleFilterChange = useCallback((field, value) => {
    formik.setFieldValue(field, value);
  }, []);

  const formik = useFormik({
    initialValues: initialFormValues,
    validationSchema: widgetAndDesignSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      const payload = {
        id: values?.id,
        p_id: activePage.p_id,
        name: values?.name,
        element_type_id: values?.type?.value,
        component_id: values?.component?.id,
        width: values?.rows,
        height: values?.columns,
        is_fluid: values?.isFluid,
        link_to_page_id: values?.pageLink?.value,
        fields: {
          moreSection: values?.moreSection,
          moreSubsection: values?.moreSubsection,
          moreChildSubsection: values?.moreChildSubsection,
          titleRadio: values?.titleRadio,
          start: values?.start,
          limit: values?.limit,
          articleAuthor: values?.articleAuthor,
          sortBy: values?.sortBy,
          searchIn: values?.searchIn,
          include: values?.include,
          exclude: values?.exclude,
          includeEOA: values?.includeEOA,
          excludeEA: values?.excludeEA,
          section: values?.section,
          subSection: values?.subSection,
          accessControlSection: values?.accessControlSection,
          menu: values?.menu,
          secondaryMenu: values?.secondaryMenu,
          freeDynamicHTML: values?.freeDynamicHTML,
        },
      };

      const response = await saveWidget(payload);
      if (response.success) {
        toast.success('Data saved successfully!');
        handleWidgetFromClose();
      } else {
        toast.error(error.message);
      }
    },
  });

  const handleElementTypeChange = useCallback(
    (newElementType) => {
      formik.setFieldValue('type', newElementType);
    },
    [formik]
  );

  const handleComponentSelect = useCallback(
    (component) => {
      formik.setFieldValue('component', component);
    },
    [formik]
  );

  const handleComponentTemplateModalClose = useCallback(() => {
    const updatedComponents = {
      addComponentToWidget: { isVisible: false },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  }, [dispatch]);

  const handleComponentTemplateModalOpen = useCallback(() => {
    const updatedComponents = {
      addComponentToWidget: { isVisible: true },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  }, [dispatch]);

  const handleWidgetFromClose = useCallback(() => {
    const updatedComponents = {
      editWidget: { isVisible: false },
      addComponentToWidget: { isVisible: false },
      pageLayout: { isVisible: true },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  }, [dispatch]);

  const scrollTo = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const currentPosition = window.pageYOffset;
      const windowHeight = window.innerHeight;
      const offset = windowHeight / 2 - element.offsetHeight / 2;
      const targetPosition = currentPosition + elementPosition - offset;
      element.scrollIntoView({ top: targetPosition, behavior: 'smooth' });
    }
  }, []);

  const quickNavigation = useMemo(
    () => [
      { title: 'Widget', id: 'widget', icon: LayoutDashboard },
      { title: 'Design', id: 'design', icon: Paintbrush2 },
      {
        title: 'Filter Elements',
        id: 'filterElements',
        icon: ListFilter,
      },
    ],
    []
  );

  useEffect(() => {
    setShowFilterSection(!!formik.values.type);
  }, [formik.values.type]);

  return (
    <Box maxWidth="100%">
      <form onSubmit={formik.handleSubmit}>
        <ComponentTemplateModal
          show={componentsVisibility.addComponentToWidget.isVisible}
          handleClose={handleComponentTemplateModalClose}
          elementTypes={elementTypes}
          componentsData={componentsData}
          loading={loading}
          onSelectType={handleElementTypeChange}
          onSelectComponent={handleComponentSelect}
        />
        <Box className={styles.editWidgetWrap}>
          <Box className={styles.editWidgetLeft}>
            <Box className={styles.editWidgetLeftAnchor}>
              <Typography variant="h6" fontWeight={700} mb={4}>
                Quick Navigation
              </Typography>
              <List sx={{ margin: '0 -24px', padding: 0 }}>
                {quickNavigation.map((item, index) => (
                  <ListItem disablePadding key={index}>
                    <ListItemButton onClick={() => scrollTo(item.id)}>
                      <ListItemIcon sx={{ minWidth: '36px' }}>
                        <item.icon color={palette.neutral[500]} size={20} />
                      </ListItemIcon>
                      <ListItemText primary={item.title} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Box>
          </Box>

          <Box
            className={`${styles.editWidgetRight} noScrollBar`}
            sx={{
              maxHeight: 'calc(100vh - 100px)',
              overflowY: 'auto',
              borderRadius: '8px 8px 0 0',
            }}
          >
            {fetchWidgetLoading && (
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
            <Box
              className={`${styles.editWidgetCard}`}
              sx={{ position: 'sticky', top: '0', zIndex: 2 }}
            >
              <Box className={styles.editWidgetCardHeader} mb={'0 !important'}>
                <Box className={styles.editWidgetCardHeaderTitle}>
                  <UiComponents.CustomIconButton
                    size="large"
                    color="secondary"
                    onClick={handleWidgetFromClose}
                  >
                    <ArrowLeft size={20} />
                  </UiComponents.CustomIconButton>
                  <Typography variant="h5" fontWeight={700}>
                    Edit Widget
                  </Typography>
                </Box>
                <Box className={styles.editWidgetCardHeaderActions}>
                  <UiComponents.CustomButton
                    variant="outlined"
                    size="large"
                    type="button"
                    onClick={handleWidgetFromClose}
                  >
                    Discard Changes
                  </UiComponents.CustomButton>
                  <UiComponents.CustomButton size="large" type="submit">
                    Save
                  </UiComponents.CustomButton>
                </Box>
              </Box>
            </Box>

            <Box className={styles.editWidgetCard} id="widget">
              <Box className={styles.editWidgetCardBody}>
                <Box className={styles.editWidgetCardBodyHeader}>
                  <Typography variant="h6" fontWeight={600}>
                    Widget
                  </Typography>
                </Box>
                <Box className={styles.editWidgetCardBodyContent}>
                  <UiComponents.CustomInput
                    size="large"
                    label="Name"
                    id="name"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                  <UiComponents.CustomSelect
                    size="large"
                    label="Type"
                    name="type"
                    value={formik.values.type}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    options={elementTypes}
                  />
                  {formik.touched.type && formik.errors.type && (
                    <FormHelperText error>{formik.errors.type}</FormHelperText>
                  )}
                  <UiComponents.CustomSelect
                    size="large"
                    label="Link Widget Title To Page"
                    name="pageLink"
                    id="pageLink"
                    value={formik.values.pageLink}
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                    options={widgetLinkPages}
                  />
                </Box>
                {formik.touched.pageLink && formik.errors.pageLink && (
                  <FormHelperText error>
                    {formik.errors.pageLink}
                  </FormHelperText>
                )}
              </Box>
            </Box>
            <Box className={styles.editWidgetCard} id="design">
              <Box className={styles.editWidgetCardBody}>
                <Box className={styles.editWidgetCardBodyHeader}>
                  <Typography variant="h6" fontWeight={600}>
                    Design
                  </Typography>
                </Box>
                <Box className={styles.editWidgetCardBodyContent}>
                  <Box>
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 8,
                      }}
                    >
                      <UiComponents.CustomInput
                        size="large"
                        label="Rows"
                        type="number"
                        name="rows"
                        value={formik.values.rows}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.rows && Boolean(formik.errors.rows)
                        }
                        helperText={formik.touched.rows && formik.errors.rows}
                      />

                      <UiComponents.CustomInput
                        size="large"
                        label="Columns"
                        type="number"
                        name="columns"
                        value={formik.values.columns}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.columns &&
                          Boolean(formik.errors.columns)
                        }
                        helperText={
                          formik.touched.columns && formik.errors.columns
                        }
                      />
                    </Box>
                    <Typography
                      variant="body2"
                      component="span"
                      sx={{ color: palette.variables.greyishBlue }}
                      mt={2}
                    >
                      Please note that the widget size cannot be 1x1.
                    </Typography>
                  </Box>
                  <UiComponents.CustomCheckbox
                    label="Is Fluid"
                    name="isFluid"
                    //checked={true}
                    checked={formik.values.isFluid}
                    onClick={formik.handleChange}
                  />
                  <Box>
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 8,
                      }}
                    >
                      <Box>
                        <UiComponents.CustomLabel
                          label="Component Template"
                          size="large"
                        />
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 3,
                            mt: 3,
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              color: palette.primary[700],
                              display: 'flex',
                            }}
                          >
                            {formik.values.component &&
                            formik.values.component.title
                              ? formik.values.component.title
                              : 'Select Componenet ->'}
                          </Typography>
                          <UiComponents.CustomIconButton
                            onClick={handleComponentTemplateModalOpen}
                          >
                            <PencilLine />
                          </UiComponents.CustomIconButton>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{ gridColumn: 'span 2' }}>
                    <UiComponents.CustomLabel
                      label="PREVIEW"
                      size="large"
                      id="preview"
                    />
                    <Box
                      sx={{
                        width: '100%',
                        height: '230px',
                        borderRadius: '8px',
                        overflow: 'hidden',
                      }}
                    >
                      <UiComponents.CustomImage
                        src={`https://latest-np.layoutworkflows.com/backup/page_builder/new_builder_previews/${formik.values?.component?.id}.png`}
                        className={styles.editWidgetCardPreviewImage}
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
            {showFilerSection && (
              <Box className={styles.editWidgetCard} id="filterElements">
                <FilterElements
                  selectedType={formik.values.type}
                  values={formik.values}
                  onFilterChange={handleFilterChange}
                />
              </Box>
            )}

            <UiComponents.CustomButton
              variant="outlined"
              size="large"
              color="error"
              sx={{
                width: 'fit-content',
                backgroundColor: palette.background.default,
              }}
            >
              Delete Widget
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </form>
    </Box>
  );
};

export default EditWidget;
