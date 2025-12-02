import { Box, Button, Grid, Tooltip } from '@mui/material';
import { Filter, Settings } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ReusableModal from 'components/common/ReusableModal';
import useDebounce from '../../hooks/useDebounce';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import { setFilters } from '../../store/actions/storiesMediaActions';
import {
  CustomIconButton,
  CustomSearchBar,
  CustomSelect,
  CustomDatePicker,
} from '../ui';
import AdvancedFilters from './AdvancedFilters';

const Filters = ({
  filterDrawerOpen,
  toggleFilterDrawer,
  children,
  onSave,
  currentFilters,
}) => {
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedTerm = useDebounce(searchTerm, 500);
  const [advancedFilterOpen, setAdvancedFilterOpen] = useState(false);
  const [formData, setFormData] = useState({
    channel_id: [],
    pages: '',
    section_id: [],
    date: null,
    status: [],
    author: [],
    sort: '',
    search_criteria: '',
    page_numbers: '',
  });

  useEffect(() => {
    if (debouncedTerm === '' || debouncedTerm.length > 3) {
      const updatedFormData = {
        ...formData,
        search_criteria: debouncedTerm,
      };

      setFormData(updatedFormData);
      handleSave(updatedFormData);
    }
  }, [debouncedTerm]);

  useEffect(() => {
    if (!currentFilters) return;
    setFormData({
      channel_id: currentFilters.channel_id || [],
      page_numbers: currentFilters.page_numbers || '',
      section_id: currentFilters.section_id || [],
      date: currentFilters.date || null,
      status: currentFilters.status || [],
      author: currentFilters.author || [],
      sort: currentFilters.sort || '',
      search_criteria: currentFilters.search_criteria || '',
    });
  }, [currentFilters]);

  useEffect(() => {
    if (dropdownData.channels.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);

  const handleSave = (updatedFormData) => {
    onSave(updatedFormData);
  };

  const toggleAdvancedFilter = (open) => {
    setAdvancedFilterOpen(open);
  };

  const handleAdvancedFilterSave = (advancedFilters) => {
    console.log('Advanced filters applied:', advancedFilters);
    const updatedFormData = { ...formData, ...advancedFilters };
    setFormData(updatedFormData);
    onSave(updatedFormData);
  };

  const handleDateChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value ? new Date(value).toLocaleDateString() : null,
    }));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (Array.isArray(value)) {
      const selectedOptions = value?.map((item) => ({
        value: item.value, // ID
        label: item.label, // Label
      }));
      setFormData((prev) => ({
        ...prev,
        [name]: selectedOptions,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: {
          value: value.value, // ID
          label: value.label, // Label
        },
      }));
    }
  };

  const handleSaveClick = () => {
    onSave(formData);
    toggleFilterDrawer(false);
  };

  const handleCancel = () => {
    setFormData({
      channel_id: [],
      pages: '',
      section_id: [],
      date: null,
      status: [],
      author: [],
      sort: '',
      search_criteria: '',
    });
    dispatch(setFilters([]));
    toggleFilterDrawer(false);
  };

  return (
    <>
      <ReusableModal
        anchor="right"
        open={filterDrawerOpen}
        handleClose={() => toggleFilterDrawer(false)}
        title={'Filters'}
      >
        <div className="formPad noPad">
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                label="Channel"
                name="channel_id"
                value={formData.channel_id}
                onChange={handleChange}
                options={dropdownData.channels?.map((channel) => ({
                  value: channel.PUB_ID,
                  label: channel.PUB_NAME,
                }))}
                isMultiple
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                label="Page Numbers"
                name="page_numbers"
                value={formData.page_numbers}
                onChange={handleChange}
                options={dropdownData.pageNumbers?.map((page) => ({
                  value: page.value,
                  label: page.title,
                }))}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                label="Section"
                name="section_id"
                value={formData.section_id}
                onChange={handleChange}
                options={dropdownData.sections?.map((section) => ({
                  value: section.SEC_ID,
                  label: section.SEC_NAME,
                }))}
                isMultiple
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomDatePicker
                label="Date"
                name="date"
                value={formData.date}
                onChange={handleDateChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                options={dropdownData.statuses?.map((status) => ({
                  value: status.STA_ID,
                  label: status.STA_NAME,
                }))}
                isMultiple
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                label="Author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                options={dropdownData.authors?.map((author) => ({
                  value: author.a_id,
                  label: author.name,
                }))}
                isMultiple
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                label="Sort By"
                name="sort"
                value={formData.sort}
                onChange={handleChange}
                options={[
                  { value: 'upload_date', label: 'Upload Date' },
                  { value: 'last_status_changed', label: 'Last Status Changed' },
                  { value: 'page', label: 'Page' },
                  { value: 'status', label: 'Status' },
                ]}
                fullWidth
              />
            </Grid>
          </Grid>
          <Box
            sx={{
              marginTop: 2,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Button variant="outlined" color="secondary" onClick={handleCancel}>
              Reset
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveClick}
            >
              Apply
            </Button>
          </Box>
        </div>
      </ReusableModal>
      <Box className="topPageFilters">
        <Box
          className="innerSearch"
          sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, gap: 2 }}
        >
          <CustomSearchBar
            maxWidth="400px"
            value={formData.search_criteria || ''}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setFormData({ ...formData, search_criteria: e.target.value });
            }}
          />

          <CustomIconButton
            // variant="text"
            color="secondary"
            sx={{ height: '44px', width: '44px' }}
            onClick={() => toggleFilterDrawer(true)}
          >
            <Filter size={20} />
          </CustomIconButton>
          
          <Tooltip title="Advanced Filters">
            <CustomIconButton
              color="secondary"
              sx={{ height: '44px', width: '44px' }}
              onClick={() => toggleAdvancedFilter(true)}
            >
              <Settings size={20} />
            </CustomIconButton>
          </Tooltip>
        </Box>
        {children && children}
      </Box>
      
      {/* Advanced Filters Modal */}
      {/* <AdvancedFilters
        advancedFilterOpen={advancedFilterOpen}
        toggleAdvancedFilter={toggleAdvancedFilter}
        onSave={handleAdvancedFilterSave}
        currentAdvancedFilters={formData}
      /> */}
    </>
  );
};

Filters.propTypes = {
  filterDrawerOpen: PropTypes.bool.isRequired,
  toggleFilterDrawer: PropTypes.func.isRequired,
  children: PropTypes.node,
  onSave: PropTypes.func,
  currentFilters: PropTypes.object,
};

export default Filters;
