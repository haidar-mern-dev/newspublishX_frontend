import { CircularProgress, Box, Typography } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const IframePage = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  // Retrieve iframeUrl from query parameters
  const iframeUrl = new URLSearchParams(location.search).get('iframeUrl');

  // Handle iframe load event
  const handleIframeLoad = () => {
    setLoading(false); // Hide the loader once the iframe is loaded
  };

  useEffect(() => {
    // Lock the scroll when iframe page is opened
    document.body.style.overflow = 'hidden';

    return () => {
      // Reset scroll when component unmounts
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      {loading && (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="100vh"
          position="absolute"
          width="100%"
        >
          <CircularProgress />
        </Box>
      )}

      {iframeUrl ? (
        <iframe
          src={iframeUrl}
          width="100%"
          height="100%"
          title="Iframe Content"
          style={{ border: 'none', outline: 'none' }}
          onLoad={handleIframeLoad}
        ></iframe>
      ) : (
        <Typography>No URL provided</Typography>
      )}
    </div>
  );
};

export default IframePage;
