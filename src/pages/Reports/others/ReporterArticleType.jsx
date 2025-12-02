import { Container } from '@mui/material';
import Header from 'components/common/Header';
import ReporterArticleTypeFilters from '../../../components/reports/ReporterArticleTypeFilters';
import { PATHS } from '../../../routes/routePaths';

const ReporterArticleType = () => {

  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Reporter Article Type', to: '' },
  ];

  return (
    <>
      <Header title="Reporter Article Type" breadcrumbs={breadcrumbs} isBackButton={false}>
      </Header>
      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
          <ReporterArticleTypeFilters />
      </Container>
    </>
  );
};

export default ReporterArticleType;
