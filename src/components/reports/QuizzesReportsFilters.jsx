import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Download, Filter } from 'lucide-react';
import PropTypes from "prop-types";
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchQuizzesReportsData, 
  loadQuizzesReportsFilterOptions, 
  fetchQuizzesReportsSectionsData,
  setQuizzesReportsFilter,
  resetAllQuizzesReportsFilters
} from '../../store/actions/quizzesReportsActions';
import { CustomButton, CustomDatePicker, CustomDrawer, CustomSearchBar, CustomSelect } from '../ui';

const QuizzesReportsFilters = ({ onExport }) => {
  const dispatch = useDispatch();
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);
  
  const { 
    channels,
    sections,
    statuses,
    filters
  } = useSelector((state) => state.quizzesReports);

  // Load filter options on mount
  useEffect(() => {
    dispatch(loadQuizzesReportsFilterOptions());
  }, [dispatch]);

  // Load sections when channel changes
  useEffect(() => {
    if (filters.channel) {
      dispatch(fetchQuizzesReportsSectionsData(filters.channel.value));
    }
  }, [dispatch, filters.channel]);

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    dispatch(setQuizzesReportsFilter(filterType, value));
  };

  // Apply filters
  const handleApplyFilters = () => {
    const payload = {
      channel_id: filters.channel?.value,
      section_id: filters.section?.value,
      status_id: filters.status?.value,
      search: filters.search,
      start_date: filters.startDate ? new Date(filters.startDate).toISOString().split('T')[0] : null,
      end_date: filters.endDate ? new Date(filters.endDate).toISOString().split('T')[0] : null,
    };
    
    dispatch(fetchQuizzesReportsData(payload));
    toggleFilterDrawer(false);
  };

  // Reset filters
  const handleResetFilters = () => {
    dispatch(resetAllQuizzesReportsFilters());
  };

  // Handle search
  const handleSearch = (e) => {
    handleFilterChange('search', e.target.value);
  };

  // Handle date change
  const handleDateChange = (date, filterType) => {
    handleFilterChange(filterType, date);
  };

  return (
    <>
      <CustomDrawer
        title="Filters"
        open={filterDrawerOpen}
        handleClose={() => toggleFilterDrawer(false)}
      >
        <Box
          className="filter-scroll"
          display="flex"
          flexDirection="column"
          gap={5}
        >
          <CustomSelect
            label="Channel"
            value={filters.channel}
            onChange={(event) => handleFilterChange('channel', event.target.value)}
            options={channels}
          />

          <CustomSelect
            label="Section"
            value={filters.section}
            onChange={(event) => handleFilterChange('section', event.target.value)}
            options={sections}
          />
          
          <CustomSelect
            label="Status"
            value={filters.status}
            onChange={(event) => handleFilterChange('status', event.target.value)}
            options={statuses}
          />
        </Box>

        <Box
          className="filter-bottom-btn"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <CustomButton
            variant="contained"
            color="primary"
            onClick={handleApplyFilters}
          >
            Apply
          </CustomButton>
          <CustomButton
            variant="outlined"
            color="primary"
            onClick={handleResetFilters}
          >
            Reset
          </CustomButton>
        </Box>
      </CustomDrawer>

      <Box className="topPageFilters article-report-filter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid>
              <CustomSearchBar 
                value={filters.search || ''} 
                onChange={handleSearch}
              />
            </Grid>
            <Grid
              sx={{
                width: '95px !important',
                textAlign: 'center',
              }}
            >
              <CustomButton
                variant="text"
                color="secondary"
                onClick={() => toggleFilterDrawer(true)}
                startIcon={<Filter size={16} />}
                fullWidth
              >
                Filters
              </CustomButton>
            </Grid>
          </Box>
        </Box>

        <Box
          mb={4}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}
          className={'rightHeadActions'}
        >
          <Grid>
            <CustomDatePicker
              onChange={(date) => handleDateChange(date, 'startDate')}
              name="startDate"
              label=""
              placeholder="From"
              value={filters.startDate}
            />
          </Grid>
          <Grid>
            <CustomDatePicker
              onChange={(date) => handleDateChange(date, 'endDate')}
              name="endDate"
              label=""
              placeholder="To"
              value={filters.endDate}
            />
          </Grid>
          <Box className="viewsIcons"
            sx={{
              width: 'auto !important'
            }}
          >
            <CustomButton
              variant="outlined"
              color="primary"
              onClick={onExport}
              startIcon={<Download size={16} />}
            >
              Export
            </CustomButton>
          </Box>
        </Box>
      </Box>
    </>
  );
};

QuizzesReportsFilters.propTypes = {
  onExport: PropTypes.func,
};

QuizzesReportsFilters.defaultProps = {
  onExport: () => {},
};

export default QuizzesReportsFilters;
