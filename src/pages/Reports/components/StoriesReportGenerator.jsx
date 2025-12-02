import { Box, Container } from '@mui/material';
import { useEffect, useState } from 'react';

import Header from '../../../components/common/Header';
import * as UiComponents from '../../../components/ui';
import { PATHS } from '../../../routes/routePaths';

const StoriesReportGenerator = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Stories Report Generator', to: '' },
    ]);
  }, []);

  return (
    <>
      <Header
        title="Stories Report Generator"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      >
        <Box
          sx={{
            width: '340px',
          }}
        >
          <UiComponents.CustomSearchBar />
        </Box>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        {' '}
      </Container>
    </>
  );
};

export default StoriesReportGenerator;
