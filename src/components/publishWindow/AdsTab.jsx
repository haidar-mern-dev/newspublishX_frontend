import { Box, Pagination, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import * as UiComponents from '../ui';

const AdsTab = () => {
  const [adsData, setAdsData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchAdsData = async (page = 1) => {
    try {
      const response = await getApiCall(
        endPoints.admin.getAdPage,
        {
          page: page,
          per_page: 15,
        },
        true
      );
      setAdsData(response.data);
      setTotalPages(response.pagination.total_pages || 1);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAdsData(currentPage);
  }, [currentPage]);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <>
      <Box
        className="page-libraries-row publish-page-tab"
        sx={{
          maxWidth: '100% !important',
        }}
      >
        {adsData.map((ad) => (
          <Box className="page-libraries-col" key={ad.ap_id}>
            <Box
              className="page-image"
              sx={{
                minWidth: '96px',
                maxWidth: '96px',
                height: '96px',
              }}
            >
              <UiComponents.CustomImage src={Images.defaultImage} />
            </Box>
            <Box
              className="page-list-content"
              sx={{
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Box mb={1}>
                <UiComponents.CustomBadge
                  label={ad.ap_name}
                  color="error"
                  variant="outlined"
                  extraStyles={{
                    width: 'auto',
                    fontSize: '12px',
                    lineHeight: '17px',
                  }}
                />
              </Box>
              <Typography
                variant="body2"
                sx={{
                  color: palette.neutral[600],
                  letterSpacing: '-0.25px',
                }}
              >
                Channel
                <Typography
                  variant="span"
                  fontWeight={600}
                  sx={{
                    paddingLeft: '5px',
                  }}
                >
                  Layoutprint
                </Typography>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: palette.neutral[600],
                  letterSpacing: '-0.25px',
                }}
              >
                Section
                <Typography
                  variant="span"
                  fontWeight={600}
                  sx={{
                    paddingLeft: '5px',
                  }}
                >
                  International
                </Typography>
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ display: 'flex', mt: 2 }}>
        <Pagination
          count={totalPages}
          page={currentPage}
          onChange={handlePageChange}
          color="primary"
        />
      </Box>
    </>
  );
};

export default AdsTab;
