import { Box, Container } from '@mui/material';
import { memo } from 'react';
import { shallowEqual, useSelector } from 'react-redux';

import 'assets/scss/Form.scss';
import 'assets/scss/MainList.scss';
import MainListFiltersArchive from '../../../../components/common/MainListFiltersArchive';
import ArchivePanel from '../../ArchivePanel';

import PropTypes from 'prop-types';

const NewsComponent = ({ isInDigitalBuilder = false }) => {
  const { pageUrl, openedSidePanel } = useSelector(
    (state) => state.list,
    shallowEqual
  );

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
          <MainListFiltersArchive isInDigitalBuilder={isInDigitalBuilder} />
        </Box>
        <Box
          sx={{
            width: openedSidePanel ? 'calc(100% - 380px)' : '100%',
            display: 'flex',
            transition: 'all 0.3s ease',
          }}
        >
          <ArchivePanel
          // isInDigitalBuilder={isInDigitalBuilder}
          // handleCloseBacklogStories={()=>{}}
          />
        </Box>
      </Box>
    </Container>
  );
};

NewsComponent.propTypes = {
  isInDigitalBuilder: PropTypes.bool,
  handleCloseBacklogStories: PropTypes.func,
};

export default memo(NewsComponent);
