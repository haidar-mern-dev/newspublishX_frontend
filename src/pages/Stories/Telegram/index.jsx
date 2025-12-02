import { Box, CircularProgress, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { endPoints } from '../../../api/endpoints';
import { getApiCall } from '../../../api/methods';
import MainSideDrawer from '../../../components/common/MainSideDrawer';

const TelegramSection = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [iframeUrl, setIframeUrl] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getApiCall(endPoints.stories.storiesTelegram);
        setIframeUrl(response?.data?.url || '');
      } catch (err) {
        setError('Failed to fetch stories. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleClose = () => {
    dispatch({ type: 'CLOSE_ALL_DRAWERS' });
  };

  return (
    <MainSideDrawer title="Telegram" closeClick={handleClose}>
      <Box>
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="calc(100vh - 200px)"
          >
            <CircularProgress />
            <Typography variant="h6" sx={{ ml: 2 }}>
              Loading...
            </Typography>
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : (
          <iframe
            src={iframeUrl}
            title="Telegram"
            style={{
              width: '100%',
              height: 'calc(100vh - 180px)',
              border: 'none',
            }}
          />
        )}
      </Box>
    </MainSideDrawer>
  );
};

export default TelegramSection;
