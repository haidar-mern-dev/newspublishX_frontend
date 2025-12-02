import { Box, Button, Drawer, Typography } from '@mui/material';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import { createMarkup, decodeHTMLEntities } from '../../utils';
import { AnalyticsShimmer, StatisticsShimmer } from './AnalyticsModalShimmer';

const AnalyticsModal = ({ open, onClose }) => {
  const [analyticsData, setAnalyticsData] = useState([]);
  const [statisticsData, setStatisticsData] = useState([]);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
  const [isLoadingStatistics, setIsLoadingStatistics] = useState(true);

  const fetchAnalyticsData = async () => {
    setIsLoadingAnalytics(true);
    try {
      const response = await getApiCall(endPoints.analytics.analyticsData);
      if (response.success) {
        const decodedAnalytics = response.data?.map((item) => ({
          ...item,
          dmp_value: decodeHTMLEntities(item.dmp_value),
        }));
        setAnalyticsData(decodedAnalytics);
      }
    } catch (error) {
      console.error('Error fetching analytics data:', error);
    } finally {
      setIsLoadingAnalytics(false);
    }
  };

  const fetchStatisticsData = async () => {
    setIsLoadingStatistics(true);
    try {
      const response = await getApiCall(endPoints.analytics.statisticsData);
      if (response.success) {
        const filteredStatistics = response.data?.filter(
          (stat) => stat.title === 'This Month' || stat.title === 'This Week'
        );
        setStatisticsData(filteredStatistics);
      }
    } catch (error) {
      console.error('Error fetching statistics data:', error);
    } finally {
      setIsLoadingStatistics(false);
    }
  };

  useEffect(() => {
    if (open) {
      fetchAnalyticsData();
      fetchStatisticsData();
    }
  }, [open]);

  const getWaveColor = (title) => {
    switch (title) {
      case 'All Active Subscribers':
        return 'light-blue';
      case 'New':
        return 'light-green';
      case 'Renewed':
        return 'light-yellow';
      case 'Expired':
        return 'light-red';
      default:
        return 'light-blue';
    }
  };

  const DrawerList = (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            margin: '0 -12px 0',
          }}
        >
          {isLoadingStatistics ? (
            <StatisticsShimmer />
          ) : (
            statisticsData?.map((stat) => (
              <Box key={stat?.title} className="wave-item">
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: '#292B33' }}
                >
                  {stat?.title}
                </Typography>
                {stat?.items?.map((item) => (
                  <Box
                    key={item?.title}
                    className="wave-wrapper"
                    sx={{ marginBottom: '20px' }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 600, color: '#6B6F80' }}
                    >
                      {item.title}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      {item.value}
                    </Typography>
                    <div
                      className={`wave ${getWaveColor(item.title)} one`}
                    ></div>
                    <div
                      className={`wave ${getWaveColor(item.title)} two`}
                    ></div>
                    <div
                      className={`wave ${getWaveColor(item.title)} three`}
                    ></div>
                  </Box>
                ))}
              </Box>
            ))
          )}
        </Box>

        {/* Render Analytics Data */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {isLoadingAnalytics ? (
            <AnalyticsShimmer />
          ) : (
            analyticsData.map((item) => (
              <Box
                key={item.dm_id}
                sx={{
                  width: '100%',
                  height: '450px',
                  backgroundColor: '#fff',
                  borderRadius: '8px',
                }}
              >
                <div dangerouslySetInnerHTML={createMarkup(item.dmp_value)} />
              </Box>
            ))
          )}
        </Box>
      </Box>
    </>
  );

  return (
    <Drawer
      anchor="left"
      variant="temporary"
      sx={{
        zIndex: '1202',
        '& .MuiDrawer-paper': {
          left: '84px',
          width: '100%',
          maxWidth: '552px',
          padding: '32px 24px 46px',
          transition: 'all 0.3s ease-in-out',
          backgroundColor: '#DBE5FE',
        },
      }}
      open={open}
      onClose={onClose}
    >
      <Box
        className="drawerHeader"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
        }}
      >
        <Typography
          id="drawer-title"
          variant="h4"
          sx={{ fontWeight: 700, color: '#2960EC' }}
          component="h2"
        >
          Analytics
        </Typography>
        <Button
          variant="text"
          className="closeIcon"
          sx={{
            minWidth: 'auto',
            padding: '0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={onClose}
        >
          <X />
        </Button>
      </Box>
      {DrawerList}
    </Drawer>
  );
};

AnalyticsModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default AnalyticsModal;
