import { Box, Container, } from '@mui/material';
import { useEffect } from 'react';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import StoriesList from '../../pages/Stories/StoriesList';
import MainListFilters from '../common/MainListFilters';

const StoriesSelect = () => {
  // const [allStoriesData, setAllStoriesData] = useState([]);
  // const [totalPages, setTotalPages] = useState(1);
  // const [currentPage, setCurrentpage] = useState(10);
  // const [OpenedSidePanel, setOpenedSidePanel] = useState(true);
  const OpenedSidePanel = true;
  // const [infoModalOpen, setInfoModalOpen] = useState(false);
  // const [layout, setLayout] = useState(() => {
  //   return localStorage.getItem('storiesLayout') || 'list';
  // });
  // const [newsData, setNewsData] = useState([]);
  const fetchData = async () => {
    try {
      const { data } = await getApiCall(endPoints.stories.storiesFilter);
      const storiesItem = data.find((item) => item.title === 'Stories');
      if (storiesItem) {
        // setAllStoriesData(storiesItem.children); // value not used
      } else {
        console.warn('No Stories item found in the data');
        // setAllStoriesData([]); // value not used
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Container sx={{ padding: '0 !important' }} maxWidth="100%">
      <Box
        sx={{
          display: 'flex',
          gap: 4,
          marginRight: OpenedSidePanel ? '16px' : '0', // OpenedSidePanel remain same as true
        }}
      >
        <Box
          sx={{
            width: OpenedSidePanel ? '360px' : '0',
            transition: 'all 0.3s ease',
          }}
          className={`side-panel ${OpenedSidePanel ? 'open' : 'closed'}`}
        >
          <MainListFilters />
        </Box>
        <Box
          sx={{
            display: 'flex',
            // width: OpenedSidePanel
            //   ? 'calc(100% - 322px)'
            //   : infoModalOpen
            //   ? 'calc(100% - 394px)'
            //   : 'calc(100% - 32px)',
            width: OpenedSidePanel ? 'calc(100% - 380px)' : '100%',
            transition: 'all 0.3s ease',
          }}
        >
          <StoriesList />
          {/* <Outlet /> */}
        </Box>
      </Box>
    </Container>
  );
};

export default StoriesSelect;
