import React from 'react';

import MainParsers from '../../components/admin/MainParsers';
import Header from '../../components/common/Header';

const Parsers = () => {
  const breadCrumbs = [
    { label: 'Dashboard', to: '/administrator' },
    { label: 'Parsers', to: '/parsers' },
  ];

  return (
    <>
      <Header title="Parsers" breadcrumbs={breadCrumbs} />

      <MainParsers />

      {/* <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Providers Dashboard
          </Typography>
          <ProvidersDashboard />
        </Box> */}
      {/* <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Providers
          </Typography>
          <Providers />
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Configurations
          </Typography>
          <Configurations />
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Logs
          </Typography>
          <Logs />
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Users
          </Typography>
          <Users />
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Translations
          </Typography>
          <Translations />
        </Box> */}
    </>
  );
};

export default Parsers;
