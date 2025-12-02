import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import * as UiComponents from '../ui';

const IntegrationsGrid = ({
  data,
  selectedCategory,
  searchQuery,
  selectedStatus,
  handleActivateStatusChange,
}) => {
  const [dataStatus, setDataStatus] = useState(false);
  const [popupStatus, setPopupStatus] = useState(null);
  const [filteredData, setFilteredData] = useState([]);

  const handleImageError = (e) => {
    e.target.src = Images.defaultImage;
  };

  useEffect(() => {
    let filteredCategories = data;

    // Filter by selectedCategory
    if (selectedCategory) {
      filteredCategories = data.filter(
        (category) => category.id === selectedCategory.value
      );
    }

    // Filter by selectedStatus
    if (selectedStatus) {
      filteredCategories = filteredCategories.map((category) => ({
        ...category,
        integrations: category.integrations.filter((integration) => integration.is_enabled === selectedStatus.value),
      }));
    }

    // Filter by searchQuery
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
    setDataStatus(false);
  };

  return (
    <>
      {filteredData.map((category) => (
        <Box className="integration-category-row" key={category.id}>
          <Box className="integration-cat-head">
            <Typography
              variant="body1"
              fontWeight={600}
              pb={2}
              sx={{ color: 'rgba(0, 0, 0, 0.6)' }}
            >
              {category.title}
            </Typography>
          </Box>

          <Box>
            <Box className="integrations-list-row">
              {category?.integrations.map((integration) => (
                <Box className="integrations-list-col" key={integration.id}>
                  <Box
                    className="integrations-cols card-bg"
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Box className="inte-cate-image">
                      <UiComponents.CustomImage
                        src={integration.logo_url ?? Images.defaultImage}
                        onError={handleImageError}
                      />
                    </Box>
                    <Typography
                      variant="small"
                      fontWeight={600}
                      mb={2}
                      sx={{
                        color: palette.black,
                        letterSpacing: '-0.25px',
                        display: 'block',
                      }}
                    >
                      {integration.title}
                    </Typography>

                    <Box>
                      <UiComponents.CustomButton
                        variant="text"
                        color={
                          integration.is_enabled === true
                            ? 'error'
                            : 'primary'
                        }
                        size="large"
                        onClick={() => {
                          setPopupStatus(integration);
                          setDataStatus(true);
                        }}
                      >
                        {integration.is_enabled === true
                          ? 'Deactivate'
                          : 'Activate'}
                      </UiComponents.CustomButton>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      ))}

      {dataStatus && (
        <ConfirmationModal
          open={dataStatus}
          handleClose={() => setDataStatus(false)}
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


IntegrationsGrid.propTypes = {
  data: PropTypes.array.isRequired,
  selectedCategory: PropTypes.object.isRequired,
  searchQuery: PropTypes.string.isRequired,
  selectedStatus: PropTypes.object.isRequired,
  handleActivateStatusChange: PropTypes.func.isRequired,
};

export default IntegrationsGrid;
