import { Container, Grid } from '@mui/material';
import { SquarePen } from 'lucide-react';
import { useEffect, useState } from 'react';

import 'assets/scss/Form.scss';
import Header from '../../components/common/Header';
import CustomButton from '../../components/form/Button';
import Filters from '../../components/pagesList/Filters';
import PageItem from '../../components/pagesList/PageItem';
import { PATHS } from '../../routes/routePaths';
import fetchData from '../../utils/fetchData';

const PagesList = () => {
  const [view, setView] = useState('list');
  const breadcrumbs = [{ label: 'Page Management', to: PATHS.PAGES_LIST }];
  const [listData, setListData] = useState([]);
  const functionMap = {
    setListData,
  };

  useEffect(() => {
    const apiConfigs = [
      { url: '/js../pages-list.json', action: 'setListData' },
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

  return (
    <>
      <Header title="Page Management" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<SquarePen size={16} />}
        >
          Create Storybbb
        </CustomButton>
      </Header>
      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        {listData.length > 0 && (
          <>
            <Filters changeView={setView} />
            <Grid container spacing={6}>
              {listData.map((page) => (
                <Grid
                  item
                  xs={view === 'grid' ? 2 : 12}
                  key={page.id}
                  className={`pagesItems ${
                    view === 'grid' ? 'gridPages' : 'listPages'
                  }`}
                >
                  <PageItem page={page} view={view} />
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Container>
    </>
  );
};

export default PagesList;
