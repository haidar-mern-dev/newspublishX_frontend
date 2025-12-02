import { Grid, Card, CardContent, Typography, Button } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { fetchArchive } from '../api';

const ArchiveComponentFolder = ({ searchQuery }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await fetchArchive(searchQuery);
      setData(result);
      setLoading(false);
    };

    loadData();
  }, [searchQuery]);

  return (
    <Grid container spacing={4}>
      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        data.map((item) => (
          <Grid item key={item.id} xs={6} md={3}>
            <Card>
              <CardContent>
                <Typography>{item.name}</Typography>
                <Button>View Archive</Button>
              </CardContent>
            </Card>
          </Grid>
        ))
      )}
    </Grid>
  );
};

ArchiveComponentFolder.propTypes = {
  searchQuery: PropTypes.string.isRequired,
};

export default ArchiveComponentFolder;
