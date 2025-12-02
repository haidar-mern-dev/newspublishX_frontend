import { Box } from '@mui/material';
import 'assets/scss/Filters.scss';
import PropTypes from 'prop-types';
import * as UiComponents from '../ui';

const IntegrationsFilter = ({
  listStyle,
  setListStyle,
  categories,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  setSearchQuery,
  selectedStatus,
  onStatusChange,
  setSelectedStatus,
}) => {

  const mappedCategories = categories.map((category) => ({
    value: category.id,
    label: category.title,
  }));

  const handleReset = () => {
    onCategoryChange(null);
    setSearchQuery('');
    setSelectedStatus(null);
  };

  const StatusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ];

  return (
    <>
      <Box className="topPageFilters page-integration-filter" mb={4}>
        <Box
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Box>
              <UiComponents.CustomSearchBar
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </Box>

            <Box>
              <UiComponents.CustomSelect
                size="large"
                label=""
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                options={mappedCategories}
                fullWidth
              />
            </Box>
            <Box>
              <UiComponents.CustomSelect
                size="large"
                label=""
                value={selectedStatus}
                onChange={(e) => onStatusChange(e.target.value)}
                options={StatusOptions}
                fullWidth
              />
            </Box>
            <Box
              sx={{
                width: 'auto !important',
              }}
            >
              <UiComponents.CustomButton
                variant="outlined"
                color="primary"
                size="large"
                onClick={handleReset}
              >
                Reset
              </UiComponents.CustomButton>
            </Box>
          </Box>
        </Box>
        <Box className="viewsIcons">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
            className={'rightHeadActions'}
          >
            <Box className="viewsIcons">
              <UiComponents.CustomGridToggle
                listStyle={listStyle}
                setListStyle={setListStyle}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

IntegrationsFilter.propTypes = {
  listStyle: PropTypes.string.isRequired,
  setListStyle: PropTypes.func.isRequired,
  categories: PropTypes.array.isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
  selectedStatus: PropTypes.string.isRequired,
  onStatusChange: PropTypes.func.isRequired,
  setSelectedStatus: PropTypes.func.isRequired,
};


export default IntegrationsFilter;
