import { Box, CircularProgress, Container } from '@mui/material';
import { useEffect, useState } from 'react';

import { getSocialSharing } from '../../api/social';
import ArticleSocialCard from '../../components/articleSocial/ArticleSocialCard';
import ArticleSocialFilter from '../../components/articleSocial/ArticleSocialFilter';
import NoResultFound from '../../components/articleSocial/NoResultFound';
import Header from '../../components/common/Header';
import * as UiComponents from '../../components/ui';
import Images from '../../utils/images';

const ArticleSocialSharing = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const initialFilters = {
    publication: { value: '', label: '' },
    sortBy: { value: '', label: '' },
    startDate: '',
    endDate: '',
  };
  const [filters, setFilters] = useState(initialFilters);

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getSocialSharing({
        Sortby: filters.sortBy?.value,
        FromDate: filters.startDate,
        ToDate: filters.endDate,
        Publication: filters.publication?.value,
      });
      if (response.success) {
        setData(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters]);

  return (
    <>
      <Header title="Article Social Sharing">
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <UiComponents.CustomButton
            sx={{
              color: '#603CFF',
            }}
            variant="text"
            size="medium"
            className="ai-btns"
          >
            <UiComponents.CustomImage
              alt="image"
              src={Images.aiImg}
              className="img"
            ></UiComponents.CustomImage>
            Use AI
          </UiComponents.CustomButton>
        </Box>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <ArticleSocialFilter
          filters={filters}
          updateFilters={setFilters}
          resetFilters={resetFilters}
        />
        {loading ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100vh',
            }}
          >
            <CircularProgress />
          </Box>
        ) : data?.length > 0 ? (
          data?.map((article) => (
            <ArticleSocialCard
              key={article?.A_ID}
              article={article}
              fetchData={fetchData}
            />
          ))
        ) : (
          <NoResultFound />
        )}
      </Container>
    </>
  );
};

export default ArticleSocialSharing;
