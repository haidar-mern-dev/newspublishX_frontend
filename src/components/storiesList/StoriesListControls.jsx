import { Box, Tooltip } from '@mui/material';
import {
  Grid3X3,
  List,
  PanelLeftClose,
  PanelRightClose,
  StretchHorizontal,
  Settings,
  ArrowUpDown,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import { toggleSidePanel } from '../../store/actions/listActions';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';
import AdvancedFilters from './AdvancedFilters';

const StoriesListControls = ({
  openedSidePanel,
  layout,
  changeView,
  onSave,
  currentFilters,
  fetchStories,
}) => {
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);

  // State for filter values
  const [formData, setFormData] = useState({
    channel_ids: currentFilters?.channel_id || '',
    section_ids: currentFilters?.section_id || '',
    status_id: currentFilters?.status || '',
    search_criteria: currentFilters?.search_criteria || '',
    author: currentFilters?.author || '',
    date: currentFilters?.date || null,
    page_numbers: currentFilters?.page_numbers || '',
    sort: currentFilters?.sort || 'A_LASTEDITED',
  });

  // State for expanded filters
  const [advancedFilterOpen, setAdvancedFilterOpen] = useState(false);

  // Debounce ref for API calls
  const debounceRef = useRef(null);

  // Format filters for API call
  const formatFiltersForAPI = useCallback((filters) => {
    const formattedFilters = { ...filters };

    // Convert single values to arrays for API (if backend expects arrays)
    // Remove empty strings and zero values
    ['section_ids', 'channel_ids', 'status_id', 'author'].forEach((key) => {
      const value = formattedFilters[key];

      // Explicitly handle empty string, null, undefined, and 0 to clear filter
      if (
        value === '' ||
        value === null ||
        value === undefined ||
        value === 0
      ) {
        formattedFilters[key] = [];
      } else if (Array.isArray(value)) {
        // Filter out empty/zero values from array
        const filteredArray = value.filter(
          (v) => v !== '' && v !== null && v !== undefined && v !== 0
        );
        formattedFilters[key] = filteredArray.length > 0 ? filteredArray : [];
      } else {
        if (
          value.value === '' ||
          value.value === null ||
          value.value === undefined ||
          value.value === 0
        ) {
          formattedFilters[key] = [];
        } else {
          formattedFilters[key] = [value];
        }
      }
    });

    // Format sort field - API expects it as an object with value property
    if (formattedFilters.sort) {
      // If sort is already an object with value property, keep it
      // Otherwise, convert string to object format
      if (typeof formattedFilters.sort === 'string') {
        formattedFilters.sort = { value: formattedFilters.sort };
      } else if (formattedFilters.sort && !formattedFilters.sort.value) {
        formattedFilters.sort = { value: formattedFilters.sort };
      }
    } else if (formattedFilters.sort === undefined || formattedFilters.sort === '') {
      // Set default sort if not provided
      formattedFilters.sort = { value: 'A_LASTEDITED' };
    }

    // Format page_numbers - API expects it as an object with value property
    if (formattedFilters.page_numbers !== undefined && formattedFilters.page_numbers !== '') {
      if (typeof formattedFilters.page_numbers === 'string') {
        formattedFilters.page_numbers = { value: formattedFilters.page_numbers };
      } else if (formattedFilters.page_numbers && !formattedFilters.page_numbers.value) {
        formattedFilters.page_numbers = { value: formattedFilters.page_numbers };
      }
    }

    return formattedFilters;
  }, []);

  // Debounced API call function
  const debouncedAPICall = useCallback(
    (filters) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        const formattedFilters = formatFiltersForAPI(filters);
        onSave(formattedFilters);
      }, 500); // 500ms delay
    },
    
    
    [formatFiltersForAPI, onSave]
  );

  // Fetch dropdown data if not available
  useEffect(() => {
    if (dropdownData.channels?.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);

  // Update form data when current filters change
  useEffect(() => {
    if (!currentFilters) return;
      // Extract sort value if it's an object, otherwise use the string or default
      const sortValue = currentFilters.sort 
      ? (typeof currentFilters.sort === 'object' && currentFilters.sort.value 
          ? currentFilters.sort.value 
          : currentFilters.sort)
      : 'A_LASTEDITED';

    setFormData((prev) => {
      const newFormData = {
        ...prev, // Preserve existing fields (like advanced filters)
        channel_ids: currentFilters.channel_ids !== undefined ? currentFilters.channel_ids : prev.channel_ids || '',
        section_ids: currentFilters.section_ids !== undefined ? currentFilters.section_ids : prev.section_ids || '',
        status_id: currentFilters.status_id !== undefined ? currentFilters.status_id : prev.status_id || '',
        search_criteria: currentFilters.search_criteria !== undefined ? currentFilters.search_criteria : prev.search_criteria || '',
        author: currentFilters.author !== undefined ? currentFilters.author : prev.author || '',
        date: currentFilters.date !== undefined ? currentFilters.date : prev.date || null,
        page_numbers: currentFilters.page_numbers !== undefined ? currentFilters.page_numbers : prev.page_numbers || '',
        sort: currentFilters.sort !== undefined ? currentFilters.sort : prev.sort || sortValue,
      };
      
      // Preserve advanced filters - prioritize currentFilters, fallback to prev
      if (currentFilters.algorithm !== undefined) {
        newFormData.algorithm = currentFilters.algorithm;
      } else if (prev.algorithm !== undefined) {
        newFormData.algorithm = prev.algorithm;
      }
      
      if (currentFilters.searchInsideFilters !== undefined) {
        newFormData.searchInsideFilters = currentFilters.searchInsideFilters;
      } else if (prev.searchInsideFilters !== undefined) {
        newFormData.searchInsideFilters = prev.searchInsideFilters;
      }
      
      if (currentFilters.search_in !== undefined) {
        newFormData.search_in = currentFilters.search_in;
      } else if (prev.search_in !== undefined) {
        newFormData.search_in = prev.search_in;
      }
      
      return newFormData;
    });
  }, [currentFilters]);

  // Cleanup debounce timeout on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleToggleSidePanel = () => {
    dispatch(toggleSidePanel());
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    let updatedFormData;

    if (Array.isArray(value)) {
      const selectedOptions = value?.map((item) => ({
        value: item.value,
        label: item.label,
      }));

      updatedFormData = {
        ...formData,
        [name]: selectedOptions,
      };
    } else if (typeof value === 'object' && value !== null) {
      updatedFormData = {
        ...formData,
        [name]: value,
      };
    } else {
      updatedFormData = {
        ...formData,
        [name]: value,
      };
    }

    // Update form data state
    setFormData(updatedFormData);

    // Trigger debounced API call
    debouncedAPICall(updatedFormData);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;

    // Only auto-apply search filter
    if (value === '' || value.length > 3) {
      setFormData((prev) => {
        const updatedFormData = {
          ...prev,
          search_criteria: value,
        };
        debouncedAPICall(updatedFormData);
        return updatedFormData;
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        search_criteria: value,
      }));
    }
  };

  const toggleAdvancedFilter = (open) => {
    setAdvancedFilterOpen(open);
  };

  const handleAdvancedFilterSave = (advancedFilters) => {
    const updatedFilters = { ...formData, ...advancedFilters };
    setFormData(updatedFilters);
    debouncedAPICall(updatedFilters);
  }; 

  const handleSearchIconClick = () => {
    fetchStories();
  };

  const handleSortToggle = () => {
    const newSort = formData.sort === 'A_LASTEDITED' ? 'A_ISSUEDATE' : 'A_LASTEDITED';
    const updatedFormData = {
      ...formData,
      sort: newSort,
    };
    setFormData(updatedFormData);
    
    // Call API immediately without debounce
    const formattedFilters = formatFiltersForAPI(updatedFormData);
    onSave(formattedFilters);
    fetchStories();
  };

  return (
    <Box
      className="subHeader"
      sx={{
        flexDirection: 'column',
        gap: 2,
        mb: 2,
        alignItems: 'flex-start !important',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <Box className="subheaderLeft" sx={{ flexGrow: 1 }}>
          <Box className="subheaderLeftTop" sx={{ gap: 2 }}>
            <Box>
              <UiComponents.CustomIconButton
                size="large"
                sx={{
                  height: '44px',
                  width: '44px',
                  padding: '0',
                  border: `1px solid ${palette.neutral[200]}`,
                }}
                className="expandLeft"
                onClick={handleToggleSidePanel}
              >
                {openedSidePanel ? <PanelLeftClose /> : <PanelRightClose />}
              </UiComponents.CustomIconButton>
            </Box>

            {/* Search Bar */}
            <Box>
              <UiComponents.CustomSearchBar
                value={formData.search_criteria || ''}
                onChange={handleSearchChange}
                placeholder="Search stories..."
                sx={{ minWidth: '250px' }}
                onSearchIconClick={handleSearchIconClick}
              />
            </Box>
            <Box>
            <UiComponents.CustomIconButton
              color="secondary"
              sx={{ height: '40px', width: '40px' }}
              onClick={() => toggleAdvancedFilter(true)}
            >
              <Settings size={20} />
            </UiComponents.CustomIconButton>
          </Box>
 
          </Box>
        </Box>
        <Box
          className="viewsIcons withSpacing"
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          <UiComponents.CustomIconButton
            color="secondary"
            onClick={() => changeView('list')}
            className={`${layout === 'list' ? 'active' : ''}`}
          >
            <StretchHorizontal size={16} />
          </UiComponents.CustomIconButton>
          <UiComponents.CustomIconButton
            color="secondary"
            onClick={() => changeView('grid')}
            className={`${layout === 'grid' ? 'active' : ''}`}
          >
            <Grid3X3 size={18} />
          </UiComponents.CustomIconButton>
          <UiComponents.CustomIconButton
            onClick={() => changeView('minimal')}
            className={`${layout === 'minimal' ? 'active' : ''}`}
            color="secondary"
          >
            <List size={18} />
          </UiComponents.CustomIconButton>
        </Box>
      </Box>

      {/* New Filters Row */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 1,
          width: '100%',
          flexWrap: 'wrap',
          backgroundColor: '#F5F8FF',
          padding: '12px',
          borderRadius: '4px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            justifyContent: 'flex-start',
            flexWrap: 'wrap',
          }}
        >
          {/* Channel Filter */}
          <Box sx={{ minWidth: '120px', maxWidth: '120px' }}>
            <UiComponents.CustomSelect
              name="channel_ids"
              value={
                Array.isArray(formData.channel_ids)
                  ? formData.channel_ids[0]
                  : formData.channel_ids
              }
              onChange={handleChange}
              placeholder="Channel"
              options={[
                { value: '', label: 'Channel' },
                ...(dropdownData.channels?.map((channel) => ({
                  value: channel.PUB_ID,
                  label: channel.PUB_NAME,
                })) || []),
              ]}
              fullWidth={true}
              size="medium"
              isMultiple={false}
              allowClear={false}
            />
          </Box>

          {/* Section Filter */}
          <Box sx={{ minWidth: '120px', maxWidth: '120px' }}>
            <UiComponents.CustomSelect
              name="section_ids"
              value={
                Array.isArray(formData.section_ids)
                  ? formData.section_ids[0]
                  : formData.section_ids
              }
              onChange={handleChange}
              placeholder="Section"
              options={[
                { value: '', label: 'Section' },
                ...(dropdownData.sections?.map((section) => ({
                  value: section.SEC_ID,
                  label: section.SEC_NAME,
                })) || []),
              ]}
              fullWidth={true}
              size="medium"
              isMultiple={false}
              allowClear={false}
            />
          </Box>

          {/* Status Filter */}
          <Box sx={{ minWidth: '120px', maxWidth: '120px' }}>
            <UiComponents.CustomSelect
              name="status_id"
              value={
                Array.isArray(formData.status_id)
                  ? formData.status_id[0]
                  : formData.status_id
              }
              onChange={handleChange}
              placeholder="Status"
              options={[
                { value: '', label: 'Status' },
                ...(dropdownData.statuses?.map((status) => ({
                  value: status.STA_ID,
                  label: status.STA_NAME,
                })) || []),
              ]}
              fullWidth={true}
              size="medium"
              isMultiple={false}
              allowClear={false}
            />
          </Box>

          {/* Content Type Filter */}
          <Box>
            <UiComponents.CustomSelect
              name="content Type"
              value={formData.content_type || ''}
              onChange={handleChange}
              placeholder="Content Type"
              options={[
                { value: 'A_LASTEDITED', label: 'Last Edited' },
                { value: 'A_ISSUEDATE', label: 'Issue Date' },
              ]}
              fullWidth={true}
              size="medium"
              allowClear={false}
            />
          </Box>

          {/* Author Filter */}
          <Box sx={{ minWidth: '120px', maxWidth: '120px' }}>
            <UiComponents.CustomSelect
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Author"
              options={[
                { value: '', label: 'Author' },
                ...(dropdownData.authors?.map((author) => ({
                  value: author.a_id,
                  label: author.name,
                })) || []),
              ]}
              fullWidth={true}
              size="medium"
              isMultiple={false}
              allowClear={false}
            />
          </Box>

          {/* Page Numbers Filter */}
          <Box sx={{ minWidth: '120px', maxWidth: '120px' }}>
            <UiComponents.CustomSelect
              name="page_numbers"
              value={formData.page_numbers || ''}
              onChange={handleChange}
              placeholder="Page Numbers"
              options={[
                { value: '', label: 'Page Numbers' },
                ...(dropdownData.pageNumbers?.map((page) => ({
                  value: page.value,
                  label: page.title,
                })) || []),
              ]}
              fullWidth={true}
              size="medium"
              allowClear={false}
            />
          </Box>
          <Box sx={{ minWidth: '120px', maxWidth: '120px' }}>
            <UiComponents.CustomDatePicker
              name="date"
              placeholder="Date"
              value={formData.date || null}
              onChange={(e) => {
                const updatedFormData = {
                  ...formData,
                  date: e.target.value,
                };
                setFormData(updatedFormData);
                debouncedAPICall(updatedFormData);
              }}
              fullWidth={true}
              size="small"
            />
          </Box>
      

          <Box>
            <Tooltip title={`Sort by: ${formData.sort === 'A_LASTEDITED' ? 'Last Edited' : 'Issue Date'}`}>
              <UiComponents.CustomIconButton
                color="secondary"
                sx={{ 
                  height: '35px', 
                  width: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  border: `1px solid ${palette.neutral[200]}`,
                }}
                onClick={handleSortToggle}
              >
                <ArrowUpDown size={16} />
              </UiComponents.CustomIconButton>
            </Tooltip>
          </Box>
       
        </Box>

        {/* Advanced Filters Modal */}
        <AdvancedFilters
          advancedFilterOpen={advancedFilterOpen}
          toggleAdvancedFilter={toggleAdvancedFilter}
          onSave={handleAdvancedFilterSave}
          currentAdvancedFilters={formData}
        />
      </Box>
    </Box>
  );
};

StoriesListControls.propTypes = {
  openedSidePanel: PropTypes.bool.isRequired,
  layout: PropTypes.string.isRequired,
  changeView: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  currentFilters: PropTypes.object.isRequired,
  fetchStories: PropTypes.func.isRequired,
};

export default StoriesListControls;
