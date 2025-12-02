import { Box, ButtonGroup, Grid, Typography } from '@mui/material';
import 'assets/scss/Filters.scss';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const Filters = ({ 
  listStyle, 
  setListStyle, 
  categoriesList, 
  filters, 
  setFilters, 
  isLoading, 
  totalResults,
  onFilterApply,
  onFilterReset,
  onPageChange,
  clientList,
  defaultFilters,
  pageList,
  publicationList
}) => {
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);
  const [localFilters, setLocalFilters] = useState({
    category_id: '0',
    date_from: '',
    date_to: '',
    company_id: '0',
    date_criteria_search: 'date_created',
    search_query: '',
    page_id: '0',
    publication_id: '0',
  });
  

  const handleOpenDrawer = () => {
    setLocalFilters(filters);
    toggleFilterDrawer(true);
  };

  const handleFilterChange = (field, value) => {
    const newValue = value;
    setLocalFilters(prev => ({
      ...prev,
      [field]: newValue
    }));
  };

  const handleApplyFilters = () => {
    setFilters(localFilters);
    onFilterApply(localFilters);
    toggleFilterDrawer(false);
  };

  const handleResetFilters = () => {
    setLocalFilters(defaultFilters);
    setFilters(defaultFilters);
    onFilterReset();
    toggleFilterDrawer(false);
  };

  const handleSearch = (value) => {
    setFilters(prev => ({
      ...prev,
      search_query: value
    }));

    onFilterApply(filters);
  };

  return (
    <>
      <UiComponents.CustomDrawer
        open={filterDrawerOpen}
        title="Filters"
        handleClose={() => toggleFilterDrawer(false)}
      >
        <Box
          className="filter-scroll"
          display="flex"
          flexDirection="column"
          gap={5}
        >
          <UiComponents.CustomSelect
            label="Category"
            size="large"
            value={localFilters.category_id}
            onChange={(event) => handleFilterChange('category_id', event.target.value)}
            options={categoriesList}
          />

          <UiComponents.CustomDatePicker
            label="From"
            size="large"
            value={localFilters.date_from}
            onChange={(date) => handleFilterChange('date_from', date)}
          />

          <UiComponents.CustomDatePicker
            label="To"
            size="large"
            value={localFilters.date_to}
            onChange={(date) => handleFilterChange('date_to', date)}
          />

          <UiComponents.CustomSelect
            label="Company Name"
            size="large"
            value={localFilters.company_id}
            onChange={(event) => handleFilterChange('company_id', event.target.value)}
            options={clientList}
          />

          <Box className="ar-radio-lists">
            <UiComponents.CustomRadio
              label=""
              id="radioName"
              name="radioName"
              value={localFilters.date_criteria_search}
              onChange={(event) =>
                handleFilterChange('date_criteria_search', event.target.value)
              }
              options={[
                { value: 'date_created', label: 'Date Created' },
                { value: 'date_published', label: 'Date Published' },
              ]}
              groupStyles={{
                flexDirection: 'row',
                marginLeft: '-7px',
              }}
            />
          </Box>
        </Box>

        <Box
          className="filter-bottom-btn"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
            onClick={handleApplyFilters}
            disabled={isLoading}
          >
            Apply
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            size="large"
            onClick={handleResetFilters}
            disabled={isLoading}
          >
            Reset
          </UiComponents.CustomButton>
        </Box>
      </UiComponents.CustomDrawer>

      <Box className="topPageFilters adsFilter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid>
              <UiComponents.CustomSearchBar
                value={filters.search_query}
                onChange={(e) => handleSearch(e.target.value)}
                disabled={isLoading}
              />
            </Grid>

            {listStyle === 'list' && (
              <>
                <Grid>
                  <UiComponents.CustomSelect
                    label=""
                    placeholder="Select Page"
                    size="large"
                    value={filters.page_id}
                    onChange={(event) =>
                      setFilters((prev) => ({
                        ...prev,
                        page_id: event.target.value,
                      }))
                    }
                    options={pageList}
                    disabled={isLoading}
                  />
                </Grid>

                <Grid>
                  <UiComponents.CustomSelect
                    label=""
                    placeholder="Select Publication"
                    size="large"
                    value={filters.publication_id}
                    onChange={(event) =>
                      setFilters((prev) => ({
                        ...prev,
                        publication_id: event.target.value,
                      }))
                    }
                    options={publicationList}
                    disabled={isLoading}
                  />
                </Grid>
              </>
            )}

            <Grid
              sx={{
                width: '90px !important',
                marginRight: '16px',
              }}
            >
              <ButtonGroup
                className="ar-np"
                sx={{
                  backgroundColor: palette.background.default,
                  border: `1px solid ${palette.neutral[200]}`,
                  borderRadius: '4px',
                  padding: '3px',
                  gap: 2,
                }}
              >
                <UiComponents.CustomIconButton
                  size="large"
                  color="secondary"
                  onClick={() => onPageChange('prev')}
                  disabled={isLoading}
                >
                  <ChevronLeft />
                </UiComponents.CustomIconButton>
                <UiComponents.CustomIconButton
                  color="secondary"
                  size="large"
                  onClick={() => onPageChange('next')}
                  disabled={isLoading}
                >
                  <ChevronRight />
                </UiComponents.CustomIconButton>
              </ButtonGroup>
            </Grid>

            <Grid
              sx={{
                width: '95px !important',
                textAlign: 'center',
              }}
            >
              <UiComponents.CustomButton
                variant="text"
                color="secondary"
                size="large"
                onClick={handleOpenDrawer}
                startIcon={<Filter size={16} />}
                className="btn-filter-icons"
                disabled={isLoading}
              >
                Filters
              </UiComponents.CustomButton>
            </Grid>

            <Grid
              sx={{
                width: 'auto !important',
              }}
            >
              <Typography
                variant="body2"
                className="paginationResult"
                sx={{
                  letterSpacing: '-0.25px',
                }}
              >
                Found {totalResults} results
              </Typography>
            </Grid>
          </Box>
        </Box>

        <Box className="viewsIcons">
          <Box
            mb={4}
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

Filters.propTypes = {
  listStyle: PropTypes.string.isRequired,
  setListStyle: PropTypes.func.isRequired,
  categoriesList: PropTypes.array.isRequired,
  filters: PropTypes.object.isRequired,
  setFilters: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
  totalResults: PropTypes.number,
  onFilterApply: PropTypes.func.isRequired,
  onFilterReset: PropTypes.func.isRequired,
  onPageChange: PropTypes.func.isRequired,
  clientList: PropTypes.array.isRequired,
  defaultFilters: PropTypes.object.isRequired,
  pageList: PropTypes.array.isRequired,
  publicationList: PropTypes.array.isRequired,
};

export default Filters;
