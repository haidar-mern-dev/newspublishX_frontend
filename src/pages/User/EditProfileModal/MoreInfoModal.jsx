import { Box, CircularProgress, Grid, Paper, Typography } from '@mui/material';
import PropTypes from 'prop-types';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../../api/endpoints';
import { getApiCallSafe } from '../../../api/methods';
import ReusableModal from '../../../components/common/ReusableModal';

const MoreInfoModal = ({ isModalOpen, setIsModalOpen }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const transformApiData = (apiData) => {
    if (!apiData || typeof apiData !== 'object') return [];

    const transformedData = [];
    let sectionId = 1;

    // Iterate through all properties of the API data
    Object.entries(apiData).forEach(([key, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        // Handle array of objects
        const items = value.map((item, index) => {
          if (typeof item === 'object' && item !== null) {
            // If the item has nested arrays (like allowed_sections), handle them
            const nestedItems = Object.entries(item).find(([, nestedValue]) =>
              Array.isArray(nestedValue) && nestedValue.length > 0
            );

            if (nestedItems) {
              // This is a parent item with nested children
              return {
                id: item.id || item.PUB_ID || index + 1,
                title: item.title || item.PUB_NAME || `${key} ${index + 1}:`,
                items: nestedItems[1].map((nestedItem, nestedIndex) => ({
                  id: nestedItem.id || nestedItem.SEC_ID || nestedIndex + 100,
                  title: nestedItem.title || nestedItem.SEC_NAME || `Item ${nestedIndex + 1}`,
                  path: 'ad_categories',
                })),
              };
            } else {
              // This is a simple item
              return {
                id: item.id || index + 1,
                title: item.title || `Item ${index + 1}`,
                path: 'user_management',
              };
            }
          } else {
            // Handle primitive values
            return {
              id: index + 1,
              title: String(item),
              path: 'user_management',
            };
          }
        });

        // Create section title from the key
        const sectionTitle = key
          .split('_')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        transformedData.push({
          id: sectionId++,
          title: sectionTitle,
          items: items,
        });
      }
    });

    return transformedData;
  };

  const fetchInfoData = async () => {
    setIsLoading(true);
    const response = await getApiCallSafe(endPoints.user.getMoreDetails);
    if (response.success) {
      const transformedData = transformApiData(response.data);
      setData(transformedData);
    } else {
      toast.error(response.message);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchInfoData();
  }, []);

  return (
    <ReusableModal
      open={isModalOpen}
      size={850}
      handleClose={() => setIsModalOpen(false)}
      title="More Info"
    >
      {isLoading ? (
        <div
          className="loader-container"
          style={{ textAlign: 'center', padding: '20px' }}
        >
          <CircularProgress />
        </div>
      ) : (
        <Box className="formPad noPad">
          <Grid container spacing={3}>
            {data.length > 0 ? (
              data.map((section, index) => (
                <Grid item xs={12} key={index}>
                  <Paper className="adminSection" sx={{ padding: '10px' }}>
                    <Typography variant="h6" className="sectionTitle">
                      {section.title}
                    </Typography>
                    <Grid container spacing={2} className="sectionBody">
                      {section?.items?.map((item, idx) => {
                        if (item?.items?.length > 0) {
                          return (
                            <Grid item xs={12} key={idx}>
                              <Typography
                                variant="body1"
                                sx={{ marginBottom: '8px' }}
                              >
                                <strong>{item.title}</strong>
                              </Typography>
                              <Grid container spacing={2}>
                                {item.items.map((subItem, id2) => (
                                  <Grid item xs={12} sm={6} key={id2}>
                                    <span style={{ fontSize: '14px' }}>
                                      {subItem?.title}
                                    </span>
                                  </Grid>
                                ))}
                              </Grid>
                            </Grid>
                          );
                        }

                        return (
                          <Grid item xs={12} sm={6} key={idx}>
                            <Typography variant="body1">
                              <span style={{ fontSize: '14px' }}>
                                {item?.title}
                              </span>
                            </Typography>
                          </Grid>
                        );
                      })}
                    </Grid>
                  </Paper>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Paper className="adminSection">
                  <Typography variant="h6" className="sectionTitle">
                    No data found
                  </Typography>
                  <Grid container spacing={2} className="sectionBody">
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body1">
                        Try entering a new search term?
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            )}
          </Grid>
        </Box>
      )}
    </ReusableModal>
  );
};

MoreInfoModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default MoreInfoModal;
