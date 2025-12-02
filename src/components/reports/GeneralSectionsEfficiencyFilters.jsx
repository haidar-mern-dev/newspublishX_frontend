import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Download, Filter } from 'lucide-react';
import PropTypes from "prop-types";
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { fetchQuizzesReports, getReportSections } from '../../api/reports';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import { CustomButton, CustomDatePicker, CustomDrawer, CustomSearchBar, CustomSelect } from '../ui';

const GeneralSectionsEfficiencyFilters = ({ onFilterApplied }) => {
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Filter states
  const [channel, setChannel] = useState(null);
  const [section, setSection] = useState([]);
  const [status, setStatus] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [search, setSearch] = useState('');
  
  // Custom sections (filtered by channel)
  const [sections, setSections] = useState([]);
  const [loadingSections, setLoadingSections] = useState(false);

  // Load dropdown data on mount
  useEffect(() => {
    if (!dropdownData.channels.length || !dropdownData.statuses.length) {
      dispatch(fetchDropdownData());
    }
  }, [dispatch, dropdownData]);

  // Fetch sections when channel changes
  useEffect(() => {
    const fetchSections = async () => {
      if (channel?.value) {
        try {
          setLoadingSections(true);
          // Using existing getReportSections API
          const response = await getReportSections({ channel_id: [channel.value] });
          
          if (response.success) {
            const formattedSections = response.data.map(section => ({
              value: section.SEC_ID || section.id,
              label: section.SEC_NAME || section.name,
            }));
            setSections(formattedSections);
            // Clear previously selected sections when channel changes
            setSection([]);
          } else {
            toast.error(response.message || 'Failed to fetch sections');
            setSections([]);
          }
        } catch (error) {
          console.error('Error fetching sections:', error);
          toast.error('Failed to load sections');
          setSections([]);
        } finally {
          setLoadingSections(false);
        }
      } else {
        setSections([]);
      }
    };

    fetchSections();
  }, [channel]);

  // Format options for dropdowns
  const channelOptions = dropdownData.channels?.map((channel) => ({
    value: channel.PUB_ID,
    label: channel.PUB_NAME,
  })) || [];

  const statusOptions = dropdownData.statuses?.map((status) => ({
    value: status.STA_ID,
    label: status.STA_NAME,
  })) || [];

  // Handle date changes and trigger API call
  const handleDateChange = async (event, type) => {
    // Extract date value from event which comes from CustomDatePicker
    const dateValue = event?.target?.value || null;
    if (type === 'startDate') {
      setStartDate(dateValue);
    } else {
      setEndDate(dateValue);
    }

    // If both dates are set, automatically fetch data
    const currentStartDate = type === 'startDate' ? dateValue : startDate;
    const currentEndDate = type === 'endDate' ? dateValue : endDate;
    
    if (currentStartDate && currentEndDate) {
      await fetchReportsData(
        channel?.value,
        currentStartDate,
        currentEndDate,
        section.map(item => item.value),
        status.map(item => item.value)
      );
    }
  };

  // Fetch reports data with filters
  const fetchReportsData = async (channelId, fromDate, toDate, sectionIds, statusIds) => {
    if (!fromDate || !toDate) {
      toast.error('Both start and end dates are required');
      return;
    }

    try {
      setLoading(true);
      
      if (!fromDate || !toDate) {
        toast.error('Invalid date format. Please select valid dates.');
        return;
      }
      
      const payload = {
        channel_id: channelId,
        from_date: fromDate,
        to_date: toDate,
        section_ids: sectionIds,
        status_ids: statusIds,
      };
      
      console.log('Sending API request with payload:', payload);
      const response = await fetchQuizzesReports(payload);
      
      if (response.success) {
        onFilterApplied(response.data);
      } else {
        toast.error(response.message || 'Failed to fetch reports data');
      }
    } catch (error) {
      toast.error('An error occurred while fetching data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Handle filter apply
  const handleApplyFilter = async () => {
    if (!startDate || !endDate) {
      toast.error('Both start and end dates are required');
      return;
    }

    await fetchReportsData(
      channel?.value,
      startDate,
      endDate,
      section.map(item => item.value),
      status.map(item => item.value)
    );
    
    toggleFilterDrawer(false);
  };

  // Reset filters
  const handleResetFilter = () => {
    setChannel(null);
    setSection([]);
    setStatus([]);
    setStartDate(null);
    setEndDate(null);
    setSearch('');
  };

  // Handle export functionality
  const handleExport = () => {
    toast.info('Exporting data...');
    // Implement export functionality here
  };

  // Handle search
  const handleSearch = (e) => {
    setSearch(e.target.value);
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
            value={channel}
            onChange={(event) => setChannel(event.target.value)}
            options={channelOptions}
          />

          <CustomSelect
            label="Section"
            value={section}
            onChange={(event) => setSection(event.target.value)}
            options={sections}
            isMultiple
            loading={loadingSections}
            disabled={!channel || loadingSections}
          />
          
          <CustomSelect
            label="Status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            options={statusOptions}
            isMultiple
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
            onClick={handleApplyFilter}
            loading={loading}
            disabled={!startDate || !endDate}
          >
            Apply
          </CustomButton>
          <CustomButton
            variant="outlined"
            color="primary"
            onClick={handleResetFilter}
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
                value={search} 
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
              placeholder="From (Required)"
              value={startDate}
              
            />
          </Grid>
          <Grid>
            <CustomDatePicker
              onChange={(date) => handleDateChange(date, 'endDate')}
              name="endDate"
              label=""
              placeholder="To (Required)"
              value={endDate}
              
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
              onClick={handleExport}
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

GeneralSectionsEfficiencyFilters.propTypes = {
  onFilterApplied: PropTypes.func,
};

GeneralSectionsEfficiencyFilters.defaultProps = {
  onFilterApplied: () => {},
};

export default GeneralSectionsEfficiencyFilters;