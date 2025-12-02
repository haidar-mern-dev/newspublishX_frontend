import { Box, Container } from '@mui/material';
import React, { useEffect } from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';

import MainListFilters from '../../../../components/common/MainListFilters';

import 'assets/scss/Form.scss';
import 'assets/scss/MainList.scss';
import { PATHS } from '../../../../routes/routePaths';
import StoriesList from '../../StoriesList';

import PropTypes from 'prop-types';

const NewsComponent = ({
  isInDigitalBuilder = false,
  handleCloseBacklogStories,
}) => {
  const navigate = useNavigate();
  const { pageUrl, openedSidePanel } = useSelector(
    (state) => state.list,
    shallowEqual
  );
  useEffect(() => {
    if (isInDigitalBuilder) {
      navigate(PATHS.DIGITAL_BUILDER);
    } else if (pageUrl && pageUrl !== window.location.pathname) {
      navigate(pageUrl);
    }
  }, [isInDigitalBuilder, pageUrl, navigate]);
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
          className={`side-panel sdf ${openedSidePanel ? 'open' : 'closed'}`}
        >
          <MainListFilters isInDigitalBuilder={isInDigitalBuilder} />
        </Box>
        <Box
          sx={{
            width: openedSidePanel ? 'calc(100% - 380px)' : '100%',
            display: 'flex',
            transition: 'all 0.3s ease',
          }}
        >
          {isInDigitalBuilder ? (
            <StoriesList
              isInDigitalBuilder={isInDigitalBuilder}
              handleCloseBacklogStories={handleCloseBacklogStories}
            />
          ) : (
            <Outlet />
          )}
        </Box>
      </Box>
    </Container>
  );
};

NewsComponent.propTypes = {
  isInDigitalBuilder: PropTypes.bool,
  handleCloseBacklogStories: PropTypes.func,
};

export default React.memo(NewsComponent);
