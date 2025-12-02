import { Box } from '@mui/material';
import {
  Grid3X3,
  List,
  StretchHorizontal,
  PanelLeftClose,
  PanelRightClose,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as UiComponents from '../../components/ui';

import useDebounce from '../../hooks/useDebounce';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import { toggleSidePanel } from '../../store/actions/listActions';

import palette from '../../theme/palette';
import { NEWS_SEARCH_IN_OPTIONS } from '../../utils/constants/StoriesConstants';

const Filters = ({ onSave, currentFilters, changeView, layout }) => {
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedTerm = useDebounce(searchTerm, 500);
  const { openedSidePanel } = useSelector((state) => state.list);
  const searchBarRef = useRef(null);
  const [formData, setFormData] = useState({
    date: null,
    sort: '',
    search_criteria: '',
    search_in: { value: 'any_word', label: 'Any Word' }
  });

  // Apply search filter when debounced term changes
  useEffect(() => {
    if (debouncedTerm === '' || debouncedTerm.length > 3) {
      onSave(formData);
    }
  }, [debouncedTerm,]);

  useEffect(() => {
    setFormData({
      date: currentFilters.date,
      sort: currentFilters.sort,
      search_criteria: currentFilters.search_criteria || '',
      search_in: currentFilters.search_in || { value: 'any_word', label: 'Any Word' },
    });
  }, [currentFilters]);

  useEffect(() => {
    if (dropdownData.channels.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);

  const handleDateChange = (event) => {
    const { name, value } = event.target;
    const updatedFormData = {
      ...formData,
      [name]: value ? new Date(value).toLocaleDateString() : null,
    };
    setFormData(updatedFormData);
    onSave(updatedFormData);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    let updatedFormData;

    if (Array.isArray(value)) {
      const selectedOptions = value?.map((item) => ({
        value: item.value, // ID
        label: item.label, // Label
      }));
      updatedFormData = {
        ...formData,
        [name]: selectedOptions,
      };
    } else {
      updatedFormData = {
        ...formData,
        [name]: {
          value: value.value, // ID
          label: value.label, // Label
        },
      };
    }
    setFormData(updatedFormData);
    onSave(updatedFormData);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    setFormData(prev => {
      const updatedData = {
        ...prev,
        search_criteria: value
      };
      
      // Set default search_in when search_criteria is entered and search_in is empty
      if (value && (!prev.search_in || !prev.search_in.value)) {
        updatedData.search_in = { value: 'any_word', label: 'Any Word' };
      }
      
      return updatedData;
    });
  };

  return (
    <Box
      sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <Box>
          <UiComponents.CustomIconButton
            size="large"
            sx={{
              height: '44px',
              width: '44px',
              padding: '0',
              border: `1px solid ${palette.neutral[200]}`,
              marginRight: '10px',
            }}
            className="expandLeft"
            onClick={() => {
              dispatch(toggleSidePanel());
            }}
          >
            {openedSidePanel ? <PanelLeftClose /> : <PanelRightClose />}
          </UiComponents.CustomIconButton>
        </Box>
        <Box
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 2 }}
        >
          {/* Search Bar */}
          <Box>
            <UiComponents.CustomSearchBar
              value={formData.search_criteria || ''}
              onChange={handleSearchChange}
              placeholder="Search news..."
              ref={searchBarRef}
              sx={{ minWidth: '250px' }}
            />
          </Box>
        </Box>
        {changeView && (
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
        )}
      </Box>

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
          mt: 2,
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
          {/* Date Filter */}
          <Box sx={{ minWidth: '130px', maxWidth: '130px' }}>
            <UiComponents.CustomDatePicker
              name="date"
              placeholder="Date"
              value={formData.date || null}
              onChange={handleDateChange}
              fullWidth={true}
              size="small"
            />
          </Box>

          {/* Search In Filter - Only show when search_criteria has value */}
          {formData.search_criteria && (
            <Box sx={{ minWidth: '130px', maxWidth: '130px' }}>
              <UiComponents.CustomSelect
                name="search_in"
                value={formData.search_in || { value: 'any_word', label: 'Any Word' }}
                onChange={handleChange}
                placeholder="Type Word"
                options={NEWS_SEARCH_IN_OPTIONS}
                fullWidth={true}
                size="medium"
                allowClear={false}
              />
            </Box>
          )}
          
          {/* Sort By Filter */}
           <Box sx={{ minWidth: '130px', maxWidth: '130px' }}>
            <UiComponents.CustomSelect
              name="sort"
              value={formData.sort || ''}
              onChange={handleChange}
              placeholder="Sort By"
              options={[
                { value: '', label: 'Sort By' },
                { value: 'A_LASTEDITED', label: 'Newest First' },
                { value: 'A_OLDEST', label: 'Oldest First' },
              ]}
              fullWidth={true}
              size="medium"
              allowClear={false}
            />
          </Box>
          
        </Box>
      </Box>
    </Box>
  );
};

Filters.propTypes = {
  filterDrawerOpen: PropTypes.bool.isRequired,
  toggleFilterDrawer: PropTypes.func.isRequired,
  children: PropTypes.node,
  onSave: PropTypes.func,
  currentFilters: PropTypes.object,
  changeView: PropTypes.func,
  layout: PropTypes.string,
};

export default Filters;
