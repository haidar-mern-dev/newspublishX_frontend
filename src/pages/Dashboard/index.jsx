import { Box } from '@mui/material';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';

function Dashboard() {
  const { id } = useParams();
  const [iframeContent, setIframeContent] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const params = {
      item_id: id,
    };
    try {
      const response = await getApiCall(
        endPoints.dashboard.getDashboardData,
        params
      );
      setIframeContent(response?.data?.dmp_value);
    } catch (error) {
      console.error('Error fetching data:', error);
      setIframeContent([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  return (
    <Box>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div dangerouslySetInnerHTML={{ __html: iframeContent }} />
      )}
    </Box>
  );
}

export default Dashboard;
