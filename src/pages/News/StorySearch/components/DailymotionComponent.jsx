import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { CustomImage } from '../../../../components/ui';
import { fetchDailymotion } from '../api';

const DailymotionComponent = ({ searchQuery }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await fetchDailymotion(searchQuery);
      setData(result);
      setLoading(false);
    };

    loadData();
  }, [searchQuery]);

  return (
    <Grid container spacing={4}>
      {loading ? (
        <Typography sx={{ padding: '16px' }}>Loading...</Typography>
      ) : (
        data.map((item) => (
          <Grid item key={item.id} xs={6} md={3} className="imageType">
            <Card
              sx={{
                boxShadow: 'none',
                marginBottom: '5px',
              }}
            >
              <CardContent>
                <Box className="imageType-top">
                  <CustomImage
                    className="fullWidth"
                    src={item.thumbnail}
                    alt={item.name}
                  />
                </Box>
                <Box className="imageType-content">
                  <Typography className="imageType-imgName">
                    {item.name}
                  </Typography>
                  {/* on button click add class 'added' in button*/}
                  <Button className="btn-adds">+ Add</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))
      )}
    </Grid>
  );
};

DailymotionComponent.propTypes = {
  searchQuery: PropTypes.string.isRequired,
};

export default DailymotionComponent;
