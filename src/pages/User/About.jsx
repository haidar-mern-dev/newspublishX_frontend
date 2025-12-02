import { Typography } from '@mui/material';
import { Copy } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import Header from '../../components/common/Header';
import { CustomIconButton } from '../../components/ui';
import palette from '../../theme/palette';

const About = () => {
  const [aboutData, setAboutData] = useState([]);

  const fetchAboutData = async () => {
    try {
      const response = await getApiCall(endPoints.about.about);
      setAboutData(response.data);
    } catch (error) {
      console.error('Error fetching about: ', error);
      toast.error('Error fetching data');
    }
  };

  useEffect(() => {
    fetchAboutData();
  }, []);

  // Function to copy the URL to clipboard
  const copyToClipboard = (url) => {
    navigator.clipboard
      .writeText(url)
      .then(() => {
        toast.success('URL copied to clipboard!');
      })
      .catch((error) => {
        console.error('Error copying URL: ', error);
        toast.error('Failed to copy URL');
      });
  };

  return (
    <>
      <Header title="About" />
      <div style={{ padding: '20px' }}>
        <h2>Release Notes</h2>
        <div style={{ marginTop: '20px' }}>
          {aboutData.map((item, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                marginBottom: '10px',
                padding: '10px 0',
                borderBottom: `1px solid ${palette.neutral[200]}`,
              }}
            >
              <div style={{ width: '300px', fontWeight: 'bold' }}>
                {item.key}:
              </div>
              <div
                style={{
                  flexGrow: 1,
                  display: 'flex',
                  gap: 2,
                  alignItems: 'center',
                }}
              >
                <Typography color={palette.primary[800]}>
                  {item.value}
                </Typography>
                <CustomIconButton
                  color="secondary"
                  onClick={() => copyToClipboard(item.value)}
                >
                  <Copy />
                </CustomIconButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default About;
