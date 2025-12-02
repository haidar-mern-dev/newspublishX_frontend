import { Box, Container, Grid, Typography } from '@mui/material';

import 'assets/scss/Form.scss';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import Header from '../../components/common/Header';
import Filters from '../../components/pageEditionsList/Filters';
import PageEditionTable from '../../components/pageEditionsList/PageEditionTable';
import PageItem from '../../components/pagesList/PageItem';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { setAdsVisibleAction } from '../../store/actions/commonActions';
import fetchData from '../../utils/fetchData';

const fakeData = [
  {
    id: 4,
    section: 'Features',
    status: 'For Proofing',
    ads: 'Marie Dubois',
    date: '16-05-2024 08:10',
    lastAccessed: '04:20',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 5,
    category: 'Layoutprint Supp2',
  },
  {
    id: 5,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'Samira Ali',
    date: '17-05-2024 09:30',
    lastAccessed: '05:00',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 4,
    category: 'Layoutprint',
  },
  {
    id: 6,
    section: 'Features',
    status: 'For editing',
    ads: 'John Doe',
    date: '18-05-2024 10:15',
    lastAccessed: '06:30',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 2,
    category: 'Layoutprint Supp1',
  },
  {
    id: 7,
    section: 'Features',
    status: 'For Proofing',
    ads: 'Emily Williams',
    date: '19-05-2024 11:45',
    lastAccessed: '07:10',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 8,
    category: 'Layoutprint',
  },
  {
    id: 8,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'Michael Green',
    date: '20-05-2024 12:25',
    lastAccessed: '08:50',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 3,
    category: 'Layoutprint Supp2',
  },
  {
    id: 9,
    section: 'Features',
    status: 'For editing',
    ads: 'Clara Kim',
    date: '21-05-2024 13:35',
    lastAccessed: '09:20',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 7,
    category: 'Layoutprint',
  },
  {
    id: 10,
    section: 'Features',
    status: 'For Proofing',
    ads: 'David Brown',
    date: '22-05-2024 14:50',
    lastAccessed: '10:30',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 6,
    category: 'Layoutprint Supp1',
  },
  {
    id: 11,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'Rachel Adams',
    date: '23-05-2024 15:10',
    lastAccessed: '11:40',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 4,
    category: 'Layoutprint',
  },
  {
    id: 12,
    section: 'Features',
    status: 'For editing',
    ads: 'Alice Cooper',
    date: '24-05-2024 16:30',
    lastAccessed: '12:55',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 9,
    category: 'Layoutprint Supp2',
  },
  {
    id: 13,
    section: 'Features',
    status: 'For Proofing',
    ads: 'Gregory Harris',
    date: '25-05-2024 17:20',
    lastAccessed: '14:10',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 10,
    category: 'Layoutprint',
  },
  {
    id: 14,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'Sophia Taylor',
    date: '26-05-2024 18:00',
    lastAccessed: '15:25',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 3,
    category: 'Layoutprint Supp1',
  },
  {
    id: 15,
    section: 'Features',
    status: 'For editing',
    ads: 'Daniel Lee',
    date: '27-05-2024 19:10',
    lastAccessed: '16:05',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 5,
    category: 'Layoutprint',
  },
  {
    id: 16,
    section: 'Features',
    status: 'For Proofing',
    ads: 'Liam Harris',
    date: '28-05-2024 20:30',
    lastAccessed: '17:50',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 7,
    category: 'Layoutprint Supp2',
  },
  {
    id: 17,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'Olivia Wilson',
    date: '29-05-2024 21:40',
    lastAccessed: '18:30',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 4,
    category: 'Layoutprint',
  },
  {
    id: 18,
    section: 'Features',
    status: 'For editing',
    ads: 'James Robinson',
    date: '30-05-2024 22:10',
    lastAccessed: '19:00',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 2,
    category: 'Layoutprint Supp1',
  },
  {
    id: 19,
    section: 'Features',
    status: 'For Proofing',
    ads: 'Charlotte Evans',
    date: '31-05-2024 23:00',
    lastAccessed: '20:15',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 3,
    category: 'Layoutprint',
  },
  {
    id: 20,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'William Clark',
    date: '01-06-2024 00:45',
    lastAccessed: '21:25',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 5,
    category: 'Layoutprint Supp2',
  },
  {
    id: 21,
    section: 'Features',
    status: 'For editing',
    ads: 'Amelia Rodriguez',
    date: '02-06-2024 01:10',
    lastAccessed: '22:00',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 6,
    category: 'Layoutprint',
  },
  {
    id: 22,
    section: 'Features',
    status: 'For Proofing',
    ads: 'Ethan Garcia',
    date: '03-06-2024 02:20',
    lastAccessed: '23:40',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 4,
    category: 'Layoutprint Supp1',
  },
  {
    id: 23,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'Mason Perez',
    date: '04-06-2024 03:30',
    lastAccessed: '00:10',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 8,
    category: 'Layoutprint',
  },
  {
    id: 24,
    section: 'Features',
    status: 'For editing',
    ads: 'Harper King',
    date: '05-06-2024 04:50',
    lastAccessed: '01:00',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 1,
    category: 'Layoutprint Supp2',
  },
  {
    id: 25,
    section: 'Features',
    status: 'For Proofing',
    ads: 'Jack Thompson',
    date: '06-06-2024 05:15',
    lastAccessed: '02:30',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 9,
    category: 'Layoutprint',
  },
  {
    id: 26,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'Lily Scott',
    date: '07-06-2024 06:30',
    lastAccessed: '03:40',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 6,
    category: 'Layoutprint Supp1',
  },
  {
    id: 27,
    section: 'Features',
    status: 'For editing',
    ads: 'Zoe Turner',
    date: '08-06-2024 07:00',
    lastAccessed: '04:00',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 7,
    category: 'Layoutprint',
  },
  {
    id: 28,
    section: 'Features',
    status: 'For Proofing',
    ads: 'Benjamin Moore',
    date: '09-06-2024 08:30',
    lastAccessed: '05:10',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 4,
    category: 'Layoutprint Supp2',
  },
  {
    id: 29,
    section: 'Features',
    status: 'For Final Page Making',
    ads: 'Ella Martinez',
    date: '10-06-2024 09:20',
    lastAccessed: '06:00',
    image: 'https://placehold.co/110x140',
    type: 'international',
    pagesCount: 5,
    category: 'Layoutprint',
  },
  {
    id: 30,
    section: 'Features',
    status: 'For editing',
    ads: 'Lucas Jackson',
    date: '11-06-2024 10:10',
    lastAccessed: '07:00',
    image: 'https://placehold.co/110x140',
    type: 'local',
    pagesCount: 6,
    category: 'Layoutprint Supp1',
  },
];

const PageEditionsList = () => {
  const dispatch = useDispatch();
  const [view, setView] = useState('grid');
  const [groupedData, setGroupedData] = useState({});
  const [createAdsFormFields, setCreateAdsFormFields] = useState([]);
  const [adsVisible, setAdsVisible] = useState(false);

  const breadcrumbs = [
    { label: 'Print', to: PATHS.PAGES_LIST },
    { label: 'Page Editions', to: PATHS.PAGE_EDITIONS_LIST },
  ];

  const groupData = (data) => {
    const grouped = fakeData.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {});
    setGroupedData(grouped);
  };
  const functionMap = {
    groupData,
    // setAdsData,
    setCreateAdsFormFields,
  };

  useEffect(() => {
    const apiConfigs = [
      { url: '/js../page-editions-list.json', action: 'groupData' },
      { url: '/json/pageAds.json', action: 'setAdsData' },
      { url: '/json/adForm.json', action: 'setCreateAdsFormFields' },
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

  const SetAdsVisible = () => {
    setAdsVisible(!adsVisible);
    dispatch(setAdsVisibleAction(!adsVisible));
  };

  // Group list data by type
  return (
    <>
      {!adsVisible && (
        <Header title="Page Editions" breadcrumbs={breadcrumbs}>
          <Box>
            <UiComponents.CustomButton
              variant="outlined"
              color="primary"
              size="large"
              onClick={SetAdsVisible}
            >
              Ads Panel
            </UiComponents.CustomButton>
          </Box>
        </Header>
      )}

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        {Object.keys(groupedData).length > 0 && (
          <>
            <Box className="ads-pannel-tops">
              <Filters
                changeView={setView}
                adsVisible={adsVisible}
                setAdsVisible={SetAdsVisible}
              />

              {Object.keys(groupedData).map((type) => (
                <Box key={type} sx={{ marginBottom: 4 }}>
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{
                      fontWeight: '600',
                      letterSpacing: '-0.5px',
                    }}
                  >
                    {type}
                  </Typography>

                  <Grid container spacing={4}>
                    {groupedData[type].map((page) => (
                      <Grid
                        item
                        // xs={view === 'grid' ? 4 : 12}
                        key={page.id}
                        className={`pagesItems gridContainer ${
                          view === 'grid'
                            ? 'gridPages gridPageWidth'
                            : 'listPages'
                        }`}
                      >
                        <PageItem
                          page={page}
                          view={view}
                          type={'pageEditionsList'}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              ))}
            </Box>

            {/* Ads popup */}
            {adsVisible && (
              <Box className="drawer-ads-bottom">
                <Box className="drawer-ads-panel">
                  <PageEditionTable setAdsVisible={SetAdsVisible} />
                </Box>
              </Box>
            )}
          </>
        )}
      </Container>
    </>
  );
};

export default PageEditionsList;
