import { Box, Container } from '@mui/material';
import React, { useEffect } from 'react';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';

import MainListFilters from '../components/common/MainListFilters';
import { StoriesFilterModal } from '../components/popups/StoriesAndMedia';
import { closePopup, openPopup, setInternalStoryLink } from '../store/actions/storiesActions';

import 'assets/scss/Form.scss';
import 'assets/scss/MainList.scss';
import { changeNavigation } from '../store/actions/commonActions';

const MainList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const popups = useSelector((state) => state.storiesState.popups);


  const { pageUrl, openedSidePanel } = useSelector(
    (state) => state.list,
    shallowEqual
  );

  useEffect(() => {
    if (pageUrl && pageUrl !== window.location.pathname) {
      navigate(pageUrl);
    }

    dispatch(setInternalStoryLink(false));
    dispatch(changeNavigation('general'));
  }, [pageUrl, navigate]);

  const openPopupAction = (modalId) => {
    dispatch(openPopup(modalId));
  };
  const closePopupAction = (modalId) => {
    dispatch(closePopup(modalId));
  };
  const openedPopup = (modalId) => {
    return popups?.includes(modalId);
  };

  return (
    <Container sx={{ padding: '0 !important' }} maxWidth="100%">
      <Box
        sx={{
          display: 'flex',
          gap: 4,
          marginRight: openedSidePanel ? '16px' : '0',
        }}
      >
        <Box
          sx={{
            width: openedSidePanel ? '360px' : '0',
            transition: 'all 0.3s ease',
          }}
          className={`side-panel ${openedSidePanel ? 'open' : 'closed'}`}
        >
          <MainListFilters />
        </Box>
        <Box
          sx={{
            width: openedSidePanel ? 'calc(100% - 380px)' : '98%',
            display: 'flex',
    
          }}
        >
          <Outlet />
        </Box>
      </Box>

      <StoriesFilterModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
    </Container>
  );
};

export default React.memo(MainList);
