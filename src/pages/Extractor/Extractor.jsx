import {
  Box,
  Container,
  Grid,
  MenuItem,
  MenuList,
  Typography,
} from '@mui/material';

import 'assets/scss/Form.scss';
import { useEffect, useRef, useState } from 'react';

import Header from '../../components/common/Header';
import ArticlesStatusWorkflow from '../../components/extractor/ArticlesStatusWorkflow';
import ChannelProperties from '../../components/extractor/ChannelProperties';
import ExportParameters from '../../components/extractor/ExportParameters';
import Images from '../../components/extractor/Images';
import InDesign from '../../components/extractor/InDesign';
import PagePreview from '../../components/extractor/PagePreview';
import PageStatusWorkflow from '../../components/extractor/PageStatusWorkflow';
import PageSummary from '../../components/extractor/PageSummary';
import PdfPages from '../../components/extractor/PdfPages';
import Stories from '../../components/extractor/Stories';
import SaveAsNewPresetModal from '../../components/popups/Extractor/SaveAsNewPresetModal';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const Extractor = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Settings', to: PATHS.ADMIN },
      { label: 'Extractor', to: '' },
    ]);
  }, []); // Depend only on fetchData and editableFilters

  const [saveAsNewPresetModal, setSaveAsNewPresetModal] = useState(false);

  const [activeIndex, setActiveIndex] = useState(0); // Track active menu item

  const exportParametersRef = useRef(null);
  const channelPropertiesRef = useRef(null);
  const pageStatusWorkflowRef = useRef(null);
  const pdfRef = useRef(null);
  const inDesignRef = useRef(null);
  const pagePreviewRef = useRef(null);
  const pageSummaryRef = useRef(null);
  const articleStatusWorkflowRef = useRef(null);
  const storiesRef = useRef(null);
  const imagesRef = useRef(null);

  // Menu items with refs
  const menuItems = [
    { name: 'Export Parameters', ref: exportParametersRef },
    { name: 'Channel Properties', ref: channelPropertiesRef },
    { name: 'Page Status Workflow', ref: pageStatusWorkflowRef },
    { name: 'PDF', ref: pdfRef },
    { name: 'InDesign', ref: inDesignRef },
    { name: 'Page Preview', ref: pagePreviewRef },
    { name: 'Page Summary', ref: pageSummaryRef },
    { name: 'Article Status Workflow', ref: articleStatusWorkflowRef },
    { name: 'Stories', ref: storiesRef },
    { name: 'Images', ref: imagesRef },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 300; // Offset to account for header

      let newIndex = -1;
      menuItems.forEach((item, index) => {
        const ref = item.ref;
        if (ref?.current) {
          const sectionTop = ref.current.offsetTop;
          const sectionBottom = sectionTop + ref.current.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            newIndex = index;
          }
        }
      });

      if (newIndex !== -1 && newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuItems, activeIndex]);

  const handleMenuClick = (index, ref) => {
    if (ref.current) {
      const topOffset = ref.current.offsetTop - 100;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
      setActiveIndex(index);
    }
  };

  return (
    <>
      <Header title="Extractor" breadcrumbs={breadcrumbs} >
        <Box className="btn-holder">
          <UiComponents.CustomButton variant="outlined" size="large">
            Export
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="outlined"
            size="large"
            onClick={() => setSaveAsNewPresetModal(true)}
          >
            Save as new Preset
          </UiComponents.CustomButton>
          <UiComponents.CustomButton variant="contained" size="large">
            Save Preset
          </UiComponents.CustomButton>
        </Box>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <Grid container columnSpacing={5} className="ads-list-row">
            <Grid item className="ads-list-left">
              <Box className="leftAnchorParent">
                <Box className="leftAnchorLinks">
                  <Box className="section-menu-dropdown">
                    <Typography variant="h6" mb={5}>
                      Quick Navigation
                    </Typography>

                    <MenuList>
                      {menuItems.map((item, index) => (
                        <MenuItem
                          key={index}
                          onClick={() => handleMenuClick(index, item.ref)}
                          className={activeIndex === index ? 'active' : ''}
                        >
                          {item.name}
                        </MenuItem>
                      ))}
                    </MenuList>
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item className="ads-list-right">
              <Box className="formPad noPad noBg separatedSections extractor-page">
                <Grid className="topLevelSection" ref={exportParametersRef}>
                  <Box className="initialSection mainSection">
                    <ExportParameters />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={channelPropertiesRef}>
                  <Box className="initialSection mainSection">
                    <ChannelProperties />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={pageStatusWorkflowRef}>
                  <Box className="initialSection mainSection">
                    <PageStatusWorkflow />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={pdfRef}>
                  <Box className="initialSection mainSection">
                    <PdfPages />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={inDesignRef}>
                  <Box className="initialSection mainSection">
                    <InDesign />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={pagePreviewRef}>
                  <Box className="initialSection mainSection">
                    <PagePreview />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={pageSummaryRef}>
                  <Box className="initialSection mainSection">
                    <PageSummary />
                  </Box>
                </Grid>

                <Grid
                  className="topLevelSection"
                  ref={articleStatusWorkflowRef}
                >
                  <Box className="initialSection mainSection">
                    <ArticlesStatusWorkflow />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={storiesRef}>
                  <Box className="initialSection mainSection">
                    <Stories />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={imagesRef}>
                  <Box className="initialSection mainSection">
                    <Images />
                  </Box>
                </Grid>
              </Box>

              <Box sx={{display: 'flex', justifyContent: 'end'}} className="btn-holder">
                <UiComponents.CustomButton
                  variant="outlined"
                  // size="large"
                  onClick={() => setSaveAsNewPresetModal(true)}
                >
                  Save As New Preset
                </UiComponents.CustomButton>
                <UiComponents.CustomButton variant="contained" size="large">
                  Save Preset
                </UiComponents.CustomButton>
              </Box>
            </Grid>
          </Grid>
        </>
      </Container>

      {saveAsNewPresetModal && (
        <SaveAsNewPresetModal
          open={saveAsNewPresetModal}
          handleClose={() => setSaveAsNewPresetModal(false)}
        />
      )}
    </>
  );
};

export default Extractor;
