import { Container } from '@mui/material';
import { useEffect, useState } from 'react';

import Header from 'components/common/Header';

import PublicationsAuthorsReportFilters from '../../../components/reports/PublicationsAuthorsReportFilters';
import { PATHS } from '../../../routes/routePaths';

const PublicationsAuthorsReport = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Publications Authors Report', to: '' },
    ]);
  }, []);


  return (
    <>
      <Header
        title="Publications Authors Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <PublicationsAuthorsReportFilters />
      </Container>
    </>
  );
};

export default PublicationsAuthorsReport;
