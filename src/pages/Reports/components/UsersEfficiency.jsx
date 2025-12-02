import { Box, Container } from '@mui/material';
import { useEffect, useState } from 'react';

import Header from '../../../components/common/Header';
import * as UiComponents from '../../../components/ui';
import { PATHS } from '../../../routes/routePaths';

const UsersEfficiency = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Users Efficiency', to: '' },
    ]);
  }, []);

  return (
    <>
      <Header
        title="Users Efficiency"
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

export default UsersEfficiency;
