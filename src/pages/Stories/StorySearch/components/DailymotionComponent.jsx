import { Box, Container } from '@mui/material';
import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import 'assets/scss/MainList.scss';
import 'assets/scss/Form.scss';
import 'assets/scss/MainListFilters.scss';


const DailymotionComponent = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('events');
  }, []);

  return (
    <Container sx={{ padding: '0 !important', height: '100%' }} maxWidth="100%">
      <Box sx={{ width: '100%', display: 'flex' }}>
        <Outlet />
      </Box>
    </Container>
  );
};

export default React.memo(DailymotionComponent);
