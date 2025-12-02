import { Container } from '@mui/material';

import 'assets/scss/Form.scss';
import { useEffect, useState } from 'react';

import fetchData from 'utils/fetchData';

import TrackAdFilters from '../../components/adsList/TrackAds/TrackAdFilters';
import TrackAdsItemGrid from '../../components/adsList/TrackAds/TrackAdsItemGrid';
import TrackAdsItemList from '../../components/adsList/TrackAds/TrackAdsItemList';
import Header from '../../components/common/Header';
import { PATHS } from '../../routes/routePaths';

const Trackads = () => {
  const [listStyle, setListStyle] = useState('grid');

  const [drawerFormFields, setDrawerFormFields] = useState([]);
  const [breadcrumbs] = useState([
    { label: 'Print', to: '' },
    { label: 'Ads', to: PATHS.ADS_LIST },
    { label: 'Track Ads', to: '' },
  ]);
  const [listData, setListData] = useState([]);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const functionMap = {
    setListData,
    setDrawerFormFields,
  };

  const handleChangeDrawer = (event) => {
    const { name, value } = event.target;
  };

  useEffect(() => {
    const apiConfigs = [
      { url: '/js../ads-list.json', action: 'setListData' },
      { url: '/json/adsDrawerFilters.json', action: 'setDrawerFormFields' },
      // Add more configurations as needed
    ];

    fetchData(apiConfigs)
      .then((response) => {
        response.forEach(({ action, data }) => {
          const functionToCall = functionMap[action];
          if (functionToCall) {
            functionToCall(data); // Call the function
          } else {
            console.warn(`Function ${action} not found`);
          }
        });
      })
      .catch((error) => {
        console.error('An error occurred while fetching data:', error);
      });
  }, [fetchData]); // Depend only on fetchData and editableFilters

  const toggleFilterDrawer = (open) => {
    setFilterDrawerOpen(open);
  };

  return (
    <>
      <Header title="Track Ads" breadcrumbs={breadcrumbs}></Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        {listData.length > 0 && (
          <>
            <TrackAdFilters
              listStyle={listStyle}
              toggleFilterDrawer={toggleFilterDrawer}
              filterDrawerOpen={filterDrawerOpen}
              setListStyle={setListStyle}
              handleChangeDrawer={handleChangeDrawer}
              drawerFormFields={drawerFormFields}
            />

            {/* List View */}
            {listStyle === 'list' && <TrackAdsItemList />}
            {/* List View */}

            {/* Grid View */}
            {listStyle === 'grid' && <TrackAdsItemGrid />}
            {/* Grid View */}
          </>
        )}
      </Container>
    </>
  );
};

export default Trackads;
