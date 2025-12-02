import { Box, Typography } from '@mui/material';
import 'assets/scss/common/TableStyle.scss';
import 'assets/scss/eventDetail.scss';
import { ChevronLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import Brief from 'components/adsList/Brief';
import Header from 'components/common/Header';
import TableComponent from 'components/common/TableComponent';
import CustomButton from 'components/form/Button';
import fetchData from 'utils/fetchData';
import { PATHS } from '../../routes/routePaths';

const AdDetail = () => {
  const [data, setData] = useState({});
  const breadcrumbs = [
    { label: 'Ads', to: PATHS.ADS_LIST },
    { label: 'View Ad', to: '' },
  ];
  const functionMap = {
    setData,
  };
  const adsColumns = [
    { label: 'Ad', key: 'ad', type: 'string' },
    { label: 'ADL', key: 'adl', type: 'string' },
    { label: 'Issue Date', key: 'issue_date', type: 'string' },
    { label: 'Publication', key: 'publication', type: 'string' },
    { label: 'Section', key: 'section', type: 'string' },
    { label: 'Ad Size', key: 'ad_size', type: 'string' },
    { label: 'Color', key: 'color', type: 'string' },
  ];

  useEffect(() => {
    const apiConfigs = [
      { url: '/json/adDetail.json', action: 'setData' },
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

  const goBack = () => {
    window.history.back();
  };

  return (
    <>
      <Header
        title={
          <>
            <CustomButton variant="contained" color="primary" size="small">
              <ChevronLeft onClick={() => goBack()} className="" />
            </CustomButton>{' '}
            View Ad
          </>
        }
        breadcrumbs={breadcrumbs}
      >
        <CustomButton variant="contained" color="primary" size="large">
          Save
        </CustomButton>
      </Header>
      <div>
        <div className="whiteBlock">
          <Brief item={data} />
        </div>
        <div className="whiteBlock">
          <Box className="header">
            <Typography variant="h5" component="h1" className="title">
              Bulk Action
            </Typography>
          </Box>
          {data.related_tasks && data.related_tasks.length > 0 ? (
            <TableComponent columns={adsColumns} data={data.related_tasks} />
          ) : (
            <>Loading</>
          )}
        </div>
      </div>
    </>
  );
};

export default AdDetail;
