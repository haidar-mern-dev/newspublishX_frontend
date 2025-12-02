import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Filter } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import * as UiComponents from '../ui';

const Filters = ({ filters, updateFilters }) => {
  
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);

  useEffect(() => {
    if (!dropdownData.channels.length || !dropdownData.sections.length || !dropdownData.pageNumbers.length || !dropdownData.statuses.length ) {
      dispatch(fetchDropdownData());
    }
  }, [dispatch, dropdownData]);

  const channelOptions = dropdownData.channels?.map((channel) => ({
    value: channel.PUB_ID,
    label: channel.PUB_NAME,
  })) || [];

  const sectionOptions = dropdownData.sections?.map((section) => ({
    value: section.SEC_ID,
    label: section.SEC_NAME,
  })) || [];
  
  const pageOptions = dropdownData.pageNumbers?.map((page) => ({
    value: page.value,
    label: page.title,
  })) || [];
  
  const statusOptions = dropdownData.statuses?.map((status) => ({
    value: status.STA_ID,
    label: status.STA_NAME,
  })) || [];

  const authorsOptions = dropdownData.authors?.map((author) => ({
    value: author.a_id,
    label: author.name,
  })) || [];

  const flagOptions = dropdownData.storyFlag?.map((flag) => ({
    value: flag.af_id,
    label: flag.af_value,
  })) || [];

  const userRolesOptions =
    dropdownData.userRoles?.map((userRole) => ({
      value: userRole.RoleID,
      label: userRole.Name,
    })) || [];

  const handleChangeFilter = (event) => {
    updateFilters({ ...filters, [event.target.name]: event.target.value });
  };


  const handleReset = () => {
    updateFilters({
      channel_id: null,
      section_id: null,
      page: null,
      status: null,
      users: null,
      authors: null,
      storyflag: null,
      date: null,
    });
  };

  const handleDateChange = (event) => {
    updateFilters({ ...filters, date: event.target.value });
  };

  return (
    <>
      <UiComponents.CustomDrawer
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
          <UiComponents.CustomDatePicker
            onChange={handleDateChange}
            name="date"
            label="Issue Date"
            size="large"
            value={filters.date || ''}
          />
          <UiComponents.CustomSelect
            label="Channel"
            size="large"
            value={channelOptions.find(option => option.value === filters.channel_id) || ''}
            onChange={handleChangeFilter}
            options={channelOptions}
            name="channel_id"
          />

          <UiComponents.CustomSelect
            label="Section"
            size="large"
            value={sectionOptions.find(option => option.value === filters.section_id) || ''}
            onChange={handleChangeFilter}
            options={sectionOptions}
            name="section_id"
          />

          <UiComponents.CustomSelect
            label="Page"
            size="large"
            value={pageOptions.find(option => option.value === filters.page) || ''}
            onChange={handleChangeFilter}
            options={pageOptions}
            name="page"
          />
          <UiComponents.CustomSelect
            label="Status"
            size="large"
            value={statusOptions.find(option => option.value === filters.status) || ''}
            onChange={handleChangeFilter}
            options={statusOptions}
            name="status"
          />
          <UiComponents.CustomSelect
            label="Users"
            size="large"
            value={userRolesOptions.find(option => option.value === filters.users) || ''}
            onChange={handleChangeFilter}
            options={userRolesOptions}
            name="users"
          />
          <UiComponents.CustomSelect
            label="Authors"
            size="large"
            value={authorsOptions.find(option => option.value === filters.authors) || ''}
            onChange={handleChangeFilter}
            options={authorsOptions}
            name="authors"
          />
          <UiComponents.CustomSelect
            label="Story Flags"
            size="large"
            value={flagOptions.find(option => option.value === filters.storyflag) || ''}
            onChange={handleChangeFilter}
            options={flagOptions}
            name="storyflag"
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
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            size="large"
            onClick={handleReset}
          >
            Reset
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
          >
            Search
          </UiComponents.CustomButton>
          
        </Box>
      </UiComponents.CustomDrawer>

      <Box className="topPageFilters publish-window-filter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid>
              <UiComponents.CustomSearchBar />
            </Grid>
            <Grid
              sx={{
                width: 'auto !important',
                textAlign: 'center',
              }}
            >
              <UiComponents.CustomIconButton
                variant="text"
                color="secondary"
                size="large"
                onClick={() => toggleFilterDrawer(true)}
                fullWidth
              >
                <Filter size={16} />
              </UiComponents.CustomIconButton>
            </Grid>
          </Box>
        </Box>
      </Box>
    </>
  );
};


Filters.propTypes = {
  filters: PropTypes.object.isRequired,
  updateFilters: PropTypes.func.isRequired,
}

export default Filters;
