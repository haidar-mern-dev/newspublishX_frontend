import { Box, Typography, CircularProgress, Chip } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import * as UiComponents from '../ui';

const IntegrationsList = ({
  data,
  selectedCategory,
  searchQuery,
  selectedStatus,
  handleActivateStatusChange,
}) => {
  const [integrationPopup, setIntegrationPopup] = useState(false);
  const [popupStatus, setPopupStatus] = useState(null);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleImageError = (e) => {
    e.target.src = Images.defaultImage;
  };


  // function groupByTitle(initData) {
  //   const grouped = {};

  //   initData.forEach(item => {
  //     const { title, id, description, logo_url } = item;

  //     if (!grouped[title]) {
  //       grouped[title] = {
  //         title: title,
  //         items: []
  //       };
  //     }

  //     grouped[title].items.push({ id, description, logo_url });
  //   });

  //   return Object.values(grouped);
  // }

  useEffect(() => {
    let filteredCategories = data;

    if (selectedCategory) {
      filteredCategories = data.filter(
        (category) => category.id === selectedCategory.value
      );
    }

    if (selectedStatus) {
      const selectedStatusValue = selectedStatus.value === "active" ? true : false;
      filteredCategories = filteredCategories.map((category) => ({
        ...category,
        integrations: category.integrations.filter((integration) => integration.is_enabled === Boolean(selectedStatusValue)),
      }));
      
    }

    if (searchQuery) {
      filteredCategories = filteredCategories.map((category) => ({
        ...category,
        integrations: category.integrations.filter((integration) =>
          integration.title.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      }));
    }

    setFilteredData(filteredCategories);
  }, [data, selectedCategory, searchQuery, selectedStatus]);

  const statusChange = (id, status) => {
    handleActivateStatusChange(id, status);
    setIntegrationPopup(false);
  };

  return (
    <>
      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="100vh"
        >
          <CircularProgress />
        </Box>
      ) : (
        <Box className="card-bg">
          <Box className="integration-lists">
            {filteredData.map((integration) => {
              if (integration.integrations.length === 0) {
                return null;
              }
              return (
                <Box key={integration.id} sx={{ marginBottom: '8px' }}>
                  {integration?.integrations?.map((item) => (
                    <Box key={item.id} className="integration-col">
                      <Box className="integration-lefts">
                        <Box
                          className="page-image"
                          sx={{
                            minWidth: '80px',
                            maxWidth: '80px',
                            height: '80px',
                          }}
                        >
                          <UiComponents.CustomImage
                            src={item?.logo_url}
                            onError={handleImageError}
                          />
                        </Box>
                        <Box className="page-list-content" pt={1}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography
                              variant="body1"
                              fontWeight={700}
                              mb={2}
                              sx={{
                                color: palette.neutral[800],
                                letterSpacing: '-0.25px',
                              }}
                            >
                              {item?.title}
                            </Typography>
                            <Chip
                              size="small"
                              label={integration?.title}
                              sx={{
                                borderRadius: 1,
                                marginLeft: '6px',
                                marginTop: '4px',
                                height: '17px',
                                background: '#00000005',
                                border: '1px solid',
                                borderColor: '#D9D9D9',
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
                            {item?.description}
                          </Typography>
                        </Box>
                      </Box>

                      <Box className="integration-btns">
                        <UiComponents.CustomButton
                          variant="contained"
                          color={
                            item?.is_enabled == true ? 'error' : 'primary'
                          }
                          size="large"
                          onClick={() => {
                            setPopupStatus(item);
                            setIntegrationPopup(true);
                          }}
                        >
                          {item?.is_enabled == true
                            ? 'Deactivate'
                            : 'Activate'}
                        </UiComponents.CustomButton>
                      </Box>
                    </Box>
                  ))}
                </Box>
              );
            })}
          </Box>
        </Box>
      )}

      {integrationPopup && (
        <ConfirmationModal
          open={integrationPopup}
          handleClose={() => setIntegrationPopup(false)}
          title="Confirmation"
          message="Are you sure you want to change the status of this integration?"
          confirmFunc={() =>
            statusChange(popupStatus?.id, popupStatus?.is_enabled)
          }
          confirmText="Confirm"
        />
      )}
    </>
  );
};

IntegrationsList.propTypes = {
  data: PropTypes.array.isRequired,
  selectedCategory: PropTypes.object.isRequired,
  searchQuery: PropTypes.string.isRequired,
  selectedStatus: PropTypes.object.isRequired,
  handleActivateStatusChange: PropTypes.func.isRequired,
};

export default IntegrationsList;
