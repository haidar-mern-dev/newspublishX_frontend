import { Box, Container } from '@mui/material';
import 'assets/scss/Form.scss';
import { useEffect, useState } from 'react';
import Header from 'components/common/Header';
import AddPlacementCard from '../../components/adsList/AddPlacementCard';
import AddPlacementPosition from '../../components/adsList/AddPlacementPosition';
import AdPlacementFilters from '../../components/adsList/AdPlacementFilters';
import PageLayout from '../../components/adsList/PageLayout';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const AdsPlacement = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Print', to: PATHS.ADS_LIST },
      { label: 'Ads', to: PATHS.ADS_LIST },
      { label: 'Ads Placement', to: PATHS.ADS_PLACEMENT },
    ]);
  }, []); // Depend only on fetchData and editableFilters

  return (
    <>
      <Header title="Ads Placement" breadcrumbs={breadcrumbs}>
        <UiComponents.CustomButton
          variant="contained"
          color="primary"
          size="large"
        >
          Save
        </UiComponents.CustomButton>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <AdPlacementFilters />
          <Box className="ads-placement-row">
            <Box className="ads-placement-left">
              <PageLayout />
            </Box>
            <Box className="ads-placement-right">
              <AddPlacementPosition />
              <AddPlacementCard />
            </Box>
          </Box>
        </>
      </Container>
    </>
  );
};

export default AdsPlacement;
