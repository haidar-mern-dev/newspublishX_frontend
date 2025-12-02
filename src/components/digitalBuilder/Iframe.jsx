import {
  Box,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getPageNavigationSections } from '../../api/digitalBuilder';
import { setMultipleComponentsVisibility } from '../../store/actions/digitalBuilderActions';

import * as UiComponents from '../ui';


const Iframe = ({
  parentSize,
  activePage,
  resizableSectionRef,
  sizeClass,
  selectedPageId,
  showReorderStories,
}) => {
  const dispatch = useDispatch();
  const [pageNavigationSections, setPageNavigationSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState({});
  const isEditWidgetRoute = location.pathname.includes(
    '/digital_builder/edit_widget'
  );
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  const fetchPageNavigationSections = async () => {
    try {
      const response = await getPageNavigationSections({
        page_id: activePage.p_id,
      });
      let formattedData = [];

      if (response.data) {
        formattedData = response.data.map((item) => ({
          label: item.name,
          value: item.id,
          id: item.id,
        }));
      }
      setPageNavigationSections(formattedData);
    } catch (error) {
      console.error('Failed to fetch page navigation sections:', error);
    }
  };
  useEffect(() => {
    if (activePage) {
      fetchPageNavigationSections();
      setSelectedSection({});
    }
  }, [activePage]);
  const handleReorderStoriers = () => {
    const updatedComponents = {
      iFrame: { isVisible: false },
      pageLayout: { isVisible: false },
      editWidget: { isVisible: false },
      addComponentToWidget: { isVisible: false },
      addMenu: { isVisible: false },
      staticArticles: { isVisible: true },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };
  return (
    <div
      className={`parentPreview ${parentSize}`}
      style={{ padding: '2px 0 0' }}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          justifyContent: 'space-between',
          alignItems: 'center',
          margin: '5px',
        }}
      >
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Typography
            sx={{
              color: '#2960EC',
              fontWeight: 600,
            }}
          >
            {activePage?.p_title}
          </Typography>
          <Box>
            {pageNavigationSections?.length > 0 ? (
              <UiComponents.CustomSelect
                size="small"
                name="nav"
                id="nav"
                options={pageNavigationSections}
                value={selectedSection}
                onChange={(event) => setSelectedSection(event.target.value)}
              />
            ) : null}
          </Box>

          {/* <Box>
      <UiComponents.CustomSelect size="small" />
    </Box> */}
        </Box>
        {showReorderStories && (
          <Box>
            <UiComponents.CustomButton
              variant="text"
              onClick={handleReorderStoriers}
            >
              Reorder Stories
            </UiComponents.CustomButton>
          </Box>
        )}
      </Box>

      <div
        ref={resizableSectionRef}
        className={`resizableSection ${sizeClass}`}
        style={{ border: '1px solid blue' }}
      >
        {isEditWidgetRoute ? (
          <Box className="editWidgetInnerContainer">
            <Outlet />
          </Box>
        ) : (
          <>
            <iframe
              src={`https://npx-latest.layoutworkflows.com/app/website-preview/?debug_controls&pageId=${selectedPageId}&publicationId=${activeChannelId}`}
              width="100%"
              height="100%"
            ></iframe>
          </>
        )}
      </div>
    </div>
  );
};

export default Iframe;
