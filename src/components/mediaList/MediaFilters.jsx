import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import {
  mediaSortOptions,
} from '../../utils/storiesMediaUtils/mediaUtils';
import {
  CustomSelect
} from '../ui';

const MediaFilters = ({
  onSave,
  currentFilters,
}) => {
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);

  const [formData, setFormData] = useState({
    channel_id: currentFilters?.channel_id || [],
    page_numbers: currentFilters?.page_numbers || '',
    section_id: currentFilters?.section_id || [],
    status: currentFilters?.status || '',
    sort: currentFilters?.sort || '',
    search_criteria: currentFilters?.search_criteria || '',
    retouched: currentFilters?.retouched || '',
  });

  const debounceRef = useRef(null);

  const formatFiltersForAPI = useCallback((filters) => {
    const formattedFilters = { ...filters };

    ['section_id', 'channel_id', 'status', 'retouched'].forEach(key => {
      const value = formattedFilters[key];

      if (value === '' || value === null || value === undefined || value === 0) {
        formattedFilters[key] = [];
      } else if (Array.isArray(value)) {
        const filteredArray = value.filter(v => v !== '' && v !== null && v !== undefined && v !== 0);
        formattedFilters[key] = filteredArray.length > 0 ? filteredArray : [];
      } else {
        if (value.value === '' || value.value === null || value.value === undefined || value.value === 0) {
          formattedFilters[key] = [];
        } else {
          formattedFilters[key] = [value];
        }
      }
    });

    return formattedFilters;
  }, []);

  // Debounced API call function
  const debouncedAPICall = useCallback((filters) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      const formattedFilters = formatFiltersForAPI(filters);
      onSave(formattedFilters);
    }, 500); // 500ms delay
  }, [formatFiltersForAPI, onSave]);

  // Fetch dropdown data if not available
  useEffect(() => {
    if (dropdownData.channels?.length === 0) {
      dispatch(fetchDropdownData());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!currentFilters) return;
    setFormData({
      channel_id: currentFilters.channel_id || [],
      page_numbers: currentFilters.page_numbers || '',
      section_id: currentFilters.section_id || [],
      status: currentFilters.status || '',
      sort: currentFilters.sort || '',
      search_criteria: currentFilters.search_criteria || '',
      retouched: currentFilters.retouched || '',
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    // Handle different types of values (array or object)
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

  return (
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
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-start', flexWrap: 'wrap' }}>
        {/* Publication Filter */}
        <Box sx={{ minWidth: '130px', maxWidth: '130px' }}>
          <CustomSelect
            name="channel_id"
            value={Array.isArray(formData.channel_id) ? formData.channel_id[0] : formData.channel_id}
            onChange={handleChange}
            placeholder="Publication"
            options={[
              { value: '', label: 'Publication' },
              ...(dropdownData.channels?.map((channel) => ({
                value: channel.PUB_ID,
                label: channel.PUB_NAME,
              })) || [])
            ]}
            fullWidth={true}
            size="medium"
            isMultiple={false}
            allowClear={false}
          />
        </Box>

        {/* Page Numbers Filter */}
        <Box sx={{ minWidth: '130px', maxWidth: '130px' }}>
          <CustomSelect
            name="page_numbers"
            value={formData.page_numbers || ''}
            onChange={handleChange}
            placeholder="Page Numbers"
            options={[
              { value: '', label: 'Page Numbers' },
              ...(dropdownData.pageNumbers?.map((page) => ({
                value: page.value,
                label: page.title,
              })) || [])
            ]}
            fullWidth={true}
            size="medium"
            allowClear={false}
          />
        </Box>

        {/* Section Filter */}
        <Box sx={{ minWidth: '130px', maxWidth: '130px' }}>
          <CustomSelect
            name="section_id"
            value={Array.isArray(formData.section_id) ? formData.section_id[0] : formData.section_id}
            onChange={handleChange}
            placeholder="Section"
            options={[
              { value: '', label: 'Section' },
              ...(dropdownData.sections?.map((section) => ({
                value: section.SEC_ID,
                label: section.SEC_NAME,
              })) || [])
            ]}
            fullWidth={true}
            size="medium"
            isMultiple={false}
            allowClear={false}
          />
        </Box>

        {/* Status Filter */}
        <Box sx={{ minWidth: '130px', maxWidth: '130px' }}>
          <CustomSelect
            name="status"
            value={Array.isArray(formData.status) ? formData.status[0] : formData.status}
            onChange={handleChange}
            placeholder="Status"
            options={[
              { value: '', label: 'Status' },
              ...(dropdownData.mediaStatuses?.map((status) => ({
                value: status.IMG_STA_ID,
                label: status.IMG_STA_NAME,
              })) || [])
            ]}
            fullWidth={true}
            size="medium"
            isMultiple={false}
            allowClear={false}
          />
        </Box>

        {/* Sort By Filter */}
        <Box sx={{ minWidth: '130px', maxWidth: '130px' }}>
          <CustomSelect
            name="sort"
            value={formData.sort || ''}
            onChange={handleChange}
            placeholder="Sort By"
            options={[
              { value: '', label: 'Sort By' },
              ...mediaSortOptions,
            ]}
            fullWidth={true}
            size="medium"
            allowClear={false}
          />
        </Box>
      </Box>
    </Box>
  );
};

MediaFilters.propTypes = {
  onSave: PropTypes.func.isRequired,
  currentFilters: PropTypes.object.isRequired,
};

export default MediaFilters;
