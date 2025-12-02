import {
  Box,
  CircularProgress,
  Container,
  Grid,
  Link,
  Paper,
  Typography,
  IconButton,
} from '@mui/material';

import 'assets/scss/AdminPage.scss';
import { CircleX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import Header from '../../components/common/Header';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { GREEN_WORDS, BLUE_WORDS, RED_WORDS, ORANGE_WORDS } from '../../utils/constants/AdminConstants';

const AdminPage = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState(null);

  const fetchData = async () => {
    try {
      const { data } = await getApiCall(endPoints.admin.sitemapData);
      setData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  // Filter data based on search term and active filter (hide selected category)
  const filteredData = data
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
        
        if (!activeFilter) {
          return matchesSearch;
        }

        let shouldHide = false;
        switch (activeFilter) {
          case 'green':
            shouldHide = GREEN_WORDS.has(item?.title);
            break;
          case 'blue':
            shouldHide = BLUE_WORDS.has(item?.title);
            break;
          case 'orange':
            shouldHide = ORANGE_WORDS.has(item?.title);
            break;
          case 'black':
            shouldHide = !GREEN_WORDS.has(item?.title) && 
                        !BLUE_WORDS.has(item?.title) && 
                        !ORANGE_WORDS.has(item?.title) && 
                        !RED_WORDS.has(item?.title);
            break;
          default:
            shouldHide = false;
        }

        return matchesSearch && !shouldHide;
      }),
    }))
    .filter((section) => section.items.length > 0);

  const handleFilterClick = (filterType) => {
    setActiveFilter(activeFilter === filterType ? null : filterType);
  };

  const handleResetFilter = () => {
    setActiveFilter(null);
    setSearchTerm('');
  };

  const getLegendItemStyle = (filterType) => ({
    display: 'flex',
    cursor: 'pointer',
    padding: '5px 10px',
    borderRadius: '8px',
    backgroundColor: activeFilter === filterType ? '#f0f0f0' : 'transparent',
    border: activeFilter === filterType ? '2px solid #ccc' : '2px solid transparent',
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      backgroundColor: '#f5f5f5',
    },
  });

  useEffect(() => {
    setBreadcrumps([{ label: 'Administrator', to: PATHS.ADMIN }]);
    fetchData();
  }, []);

  return (
    <>
      <Header title="Administrator" breadcrumbs={breadcrumbs}>
        <UiComponents.CustomSearchBar
          onChange={(e) => setSearchTerm(e.target.value)}
          value={searchTerm}
          autoFocus={true}
        />
      </Header>
      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <div className="adminPage">
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              marginBottom: '8px',
              gap: '10px',
            }}
          >
            {(activeFilter || searchTerm) && (
              <IconButton
                onClick={handleResetFilter}
                size="small"
                sx={{
                  bgcolor: '#f44336',
                  color: 'white',
                  '&:hover': {
                    bgcolor: '#d32f2f',
                  },
                }}
                title="Reset filters"
              >
                <CircleX />
              </IconButton>
            )}

            <Box
              sx={getLegendItemStyle('green')}
              onClick={() => handleFilterClick('green')}
            >
              <Box
                sx={{
                  bgcolor: `green`,
                  width: 10,
                  height: 10,
                  margin: '15px 10px',
                  borderRadius: '50%',
                }}
              />
              <Box sx={{ marginTop: '10px' }}>UI and API integrated</Box>
            </Box>
            <Box
              sx={getLegendItemStyle('blue')}
              onClick={() => handleFilterClick('blue')}
            >
              <Box
                sx={{
                  bgcolor: `blue`,
                  width: 10,
                  height: 10,
                  margin: '15px 10px',
                  borderRadius: '50%',
                }}
              />
              <Box sx={{ marginTop: '10px' }}>UI complete/in-progress</Box>
            </Box>
            <Box
              sx={getLegendItemStyle('orange')}
              onClick={() => handleFilterClick('orange')}
            >
              <Box
                sx={{
                  bgcolor: 'orange',
                  width: 10,
                  height: 10,
                  margin: '15px 10px',
                  borderRadius: '50%',
                }}
              />
              <Box sx={{ marginTop: '10px' }}>Phase II</Box>
            </Box>
            <Box
              sx={getLegendItemStyle('black')}
              onClick={() => handleFilterClick('black')}
            >
              <Box
                sx={{
                  bgcolor: 'black',
                  width: 10,
                  height: 10,
                  margin: '15px 10px',
                  borderRadius: '50%',
                }}
              />
              <Box sx={{ marginTop: '10px' }}>Empty pages</Box>
            </Box>
          </Box>
          <Grid container spacing={3}>
            {filteredData.length > 0 ? (
              filteredData.map((section, index) => (
                <Grid item xs={12} key={index}>
                  <Paper className="adminSection">
                    <Typography variant="h6" className="sectionTitle">
                      {section.title}
                    </Typography>
                    <Grid container spacing={2} className="sectionBody">
                      {section?.items?.map((item, idx) => (
                        <Grid item xs={12} sm={6} md={3} key={idx}>
                          <Typography variant="body1">
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Link
                                component={RouterLink}
                                to={`/${item.path}`}
                                style={{
                                  color: GREEN_WORDS.has(item?.title)
                                    ? 'green'
                                    : BLUE_WORDS.has(item?.title)
                                    ? 'blue'
                                    : RED_WORDS.has(item?.title)
                                    ? 'red'
                                    : 'black',
                                }}
                              >
                                {item?.title}
                              </Link>
                              {ORANGE_WORDS.has(item?.title) && (
                                <Box
                                  sx={{
                                    bgcolor: 'orange',
                                    width: 8,
                                    height: 8,
                                    marginLeft: '8px',
                                    borderRadius: '50%',
                                  }}
                                />
                              )}
                            </Box>
                          </Typography>
                        </Grid>
                      ))}
                    </Grid>
                  </Paper>
                </Grid>
              ))
            ) : data.length > 0 ? (
              <Grid item xs={12}>
                <Paper className="adminSection">
                  <Typography variant="h6" className="sectionTitle">
                    No data found
                  </Typography>
                  <Grid container spacing={2} className="sectionBody">
                    <Grid item xs={12} sm={6} md={3}>
                      <Typography variant="body1">
                        Trying entering a new search term?
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            ) : (
              <Grid item xs={12}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    textAlign: 'center',
                  }}
                >
                  <CircularProgress />
                </Box>
              </Grid>
            )}
          </Grid>
        </div>
      </Container>
    </>
  );
};

export default AdminPage;
