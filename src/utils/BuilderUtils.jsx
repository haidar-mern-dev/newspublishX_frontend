// utils/DigitalBuilderUtils.js
import axios from 'axios';
import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { saveState } from 'store/actions/digitalBuilderActions';

const BuilderUtils = () => {
  const digitalBuilderState = useSelector((state) => state.digitalBuilder);
  const dispatch = useDispatch();
  const iframeRef = useRef(null);

  const loadPublications = () => {
    return axios.get('data.php?action=loadPublications').then((result) => {
      dispatch(
        saveState({
          publications: result.data.publications,
        })
      );
    });
  };

  const editSelectedPublication = () => {
    dispatch(
      saveState({
        sections: [],
      })
    );
    loadData().then(() => {
      // editFirstNormalPage();
    });
  };

  const loadData = () => {
    dispatch(
      saveState({
        editingDisabled: true,
      })
    );
    return axios
      .get(
        `data.php?action=data&publicationId=${digitalBuilderState.editingPublication.publication.id}`
      )
      .then((result) => {
        dispatch(
          saveState({
            pages: result.data.pages,
            previewsPath: result.data.previewsPath,
            sections: result.data.sections,
            pageProperties: result.data.pageProperties,
            components: result.data.components,
            componentCategories: result.data.componentCategories,
            commons: result.data.commons,
            globalSettings: result.data.globalSettings,
            editingGlobalSettings: { data: result.data.globalSettingsData },
            editingDisabled: false,
            publicDataUrl: result.data.publicDataUrl,
          })
        );
      });
  };

  const handleIframeLoad = () => {
    const loadingDiv = document.querySelector('#editIframeLoading');
    loadingDiv.classList.remove('d-flex');
    loadingDiv.classList.add('d-none');
  };

  const handleIframeMessage = (event) => {
    if (event.data && event.data.isPBVAction) {
      switch (event.data.message) {
        case 'API:editWidget':
          console.log('this case start');
          actionEditWidgetById(event.data.id);
          break;
        case 'API:refreshPreview':
          reloadInnerPage('preview');
          break;
        case 'API:switchToPreviewPage':
          dispatch(
            saveState({
              currentInnerPageTab: 'render',
            })
          );
          reloadInnerPage();
          break;
        case 'API:editComponent':
          actionEditComponentById(event.data.id);
          break;
        case 'API:addWidget':
          console.log('addWidget');
          actionAddWidgetAtRow(event.data.row);
          break;
        case 'API:reportPageTypeData':
          handlePageTypeData(event.data.value);
          break;
        default:
          break;
      }
    }
  };

  const handleEditPage = () => {
    if (
      digitalBuilderState.editingPage.page &&
      digitalBuilderState.editingPage.previousPage
    ) {
      dispatch(
        saveState({
          editingPage: {
            ...digitalBuilderState.editingPage,
            page: digitalBuilderState.editingPage.previousPage,
          },
          currentInnerPageTab: 'edit',
        })
      );
    }
    reloadInnerPage('edit');
  };

  const reloadInnerPage = (type = null) => {
    const innerPageIframe = iframeRef.current;
    const pageId = digitalBuilderState.editingPage.page
      ? digitalBuilderState.editingPage.page.id
      : 0;
    const publicationId = digitalBuilderState.editingPublication.publication.id;
    const loadingDiv = document.querySelector('#editIframeLoading');

    if (
      digitalBuilderState.currentInnerPageTab === 'edit' &&
      (type === null || type === 'edit')
    ) {
      loadingDiv.classList.remove('d-none');
      loadingDiv.classList.add('d-flex');
      dispatch(
        saveState({
          pageHasStaticArticlesWidgets: false,
          displayPreviewExtrasIframe: false,
        })
      );
      innerPageIframe.src = `../cms_module/page_layout.php?view_page=${pageId}&view_publication=${publicationId}&render_for=NEW_PAGE_BUILDER${digitalBuilderState.currentInnerPageTabExtraParams}`;
    }
  };

  const actionEditComponentById = (id) => {
    dispatch(
      saveState({
        editingComponent: {
          component: id,
          basic: null,
        },
      })
    );
  };

  const actionEditWidgetById = (id) => {
    dispatch(
      saveState({
        editingWidget: {
          widget: id,
          basic: null,
        },
        currentInnerPageTabExtraParams: `&open_widget_edit=${id}`,
      })
    );
    // reloadInnerPage();
  };

  const actionAddWidgetAtRow = (row) => {
    dispatch(
      saveState({
        currentInnerPageTab: 'edit',
        currentInnerPageTabExtraParams: `&open_widget_add=1&at_row=${row}`,
      })
    );
    reloadInnerPage();
  };

  const handlePageTypeData = (data) => {
    if (data.pageId) {
      const pageId = parseInt(data.pageId);
      const pages = digitalBuilderState.pages.filter(
        (item) => item.id === pageId
      );

      if (
        pages.length > 0 &&
        pages[0] !== digitalBuilderState.editingPage.page
      ) {
        // editPage(pages[0], true, true);
      }
    }

    if (data.pageData && data.pageData.section_id) {
      const sectionId = parseInt(data.pageData.section_id);
      const sections = getEditingPageSections().filter(
        (item) => item.id === sectionId
      );
      if (sections.length > 0) {
        dispatch(
          saveState({
            selectedSection: sections[0],
          })
        );
      }
    }
  };

  const getEditingPageSections = () => {
    if (
      digitalBuilderState.editingPage.page &&
      digitalBuilderState.editingPage.page.data.PAGE_TYPE === 'SECTION'
    ) {
      const pageSections =
        digitalBuilderState.editingPage.page.data.PAGE_SECTIONS_RELATED || [];
      const pageSubSections =
        digitalBuilderState.editingPage.page.data.PAGE_SUBSECTIONS_RELATED ||
        [];
      const allPageSections = pageSections.concat(pageSubSections);

      return digitalBuilderState.sections.filter((item) =>
        allPageSections.includes(item.id)
      );
    }
    return [];
  };

  const setKeyValue = (key, value) => {
    dispatch(
      saveState({
        [key]: value,
      })
    );
  };

  return {
    // initializeModals,
    // initializeEditors,
    // initializeAceEditor,
    loadPublications,
    editSelectedPublication,
    loadData,
    handleIframeLoad,
    handleIframeMessage,
    handleEditPage,
    reloadInnerPage,
    actionEditComponentById,
    actionEditWidgetById,
    actionAddWidgetAtRow,
    handlePageTypeData,
    getEditingPageSections,
    setKeyValue,
  };
};
export default BuilderUtils;
