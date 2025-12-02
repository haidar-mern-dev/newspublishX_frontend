import { Card, CardContent, Box, Typography } from '@mui/material';
import { Check, Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import CustomButton from 'components/form/Button';
import palette from '../../../../theme/palette';
import { fetchNews } from '../api';

const NewsComponent = ({ searchQuery }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await fetchNews(searchQuery);
      setData(result);
      setLoading(false);
    };

    loadData();
  }, [searchQuery]);

  return (
    <Box>
      {loading ? (
        <Typography sx={{ padding: '16px' }}>Loading...</Typography>
      ) : (
        data.map((item, index) => (
          <Card
            className="storyCard"
            key={index}
            sx={{
              boxShadow: 'none',
              borderRadius: '0',
            }}
          >
            <CardContent>
              <Box
                mb={2}
                className="articleItem"
                display={'flex'}
                alignItems={'center'}
              >
                <Box
                  width={150}
                  flexBasis={150}
                  minWidth={100}
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingRight: '12px',
                  }}
                >
                  <CustomButton className="btn-adds" variant="text">
                    <Plus size={16} /> Add
                  </CustomButton>
                  <CustomButton className="btn-adds added" variant="text">
                    <Check size={16} /> Added
                  </CustomButton>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ mb: 2, color: '#6B6F80' }}>
                    {item.wordCount} Words | {item.author} | {item.date} |{' '}
                    {item.language}
                  </Typography>
                  <Typography
                    component="h2"
                    className="title"
                    sx={{ mb: 2, fontWeight: '700' }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    className="category"
                    sx={{ mb: 2, color: '#3E414C' }}
                  >
                    {item.details}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
};

NewsComponent.propTypes = {
  searchQuery: PropTypes.string.isRequired,
};

export default NewsComponent;
