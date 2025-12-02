import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { endPoints } from '../../../../../../api/endpoints';
import { getApiCall } from '../../../../../../api/methods';
import { setProvidersList } from '../../../../../../store/actions/dropdownActions';
import { setFilterValue, addFilterChip } from '../../../../../../store/actions/filtersActions';
import * as UiComponents from '../../../../../ui';

function ProviderSelection({ filterCategory, filterType }) {
  const dispatch = useDispatch();
  // const [providers, setProviders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Get existing filter values from Redux
  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType]
  );
  const { providers = [] } = useSelector((state) => state.dropdown.dropdownData);

  // Initialize selected value from Redux or empty array for multi-select
  const [selectedProviders, setSelectedProviders] = useState(
    filterValue?.selectedProviders ?
      filterValue.selectedProviders.map(providerId => {
        const provider = providers?.filter(p => p.np_id === providerId);
        return provider ? {
          label: provider.np_name,
          value: provider.np_id
        } : null;
      }).filter(Boolean) : []
  );

  const fetchProviders = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await getApiCall(endPoints.news.newsProviders);
      if (response?.data) {
        dispatch(setProvidersList(response.data));
      }
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    if (providers?.length === 0) {
      fetchProviders();
    }
  }, [providers?.length, fetchProviders]);

  // Update selected providers when providers are loaded and filterValue has selectedProviders
  useEffect(() => {
    if (providers?.length > 0 && filterValue?.selectedProviders) {
      const selectedProviderData = filterValue.selectedProviders.map(providerId => {
        const provider = providers.find(p => p.np_id === providerId);
        return provider ? {
          label: provider.np_name,
          value: provider.np_id
        } : null;
      }).filter(Boolean);

      setSelectedProviders(selectedProviderData);
    }
  }, [providers, filterValue?.selectedProviders]);

  const updateReduxState = (newValue) => {
    if (!newValue || newValue.length === 0) {
      dispatch(setFilterValue(filterCategory, filterType, null));
      return;
    }

    const filterData = {
      selectedProviders: newValue.map(provider => provider.value)
    };

    // Update filter value in Redux
    dispatch(setFilterValue(filterCategory, filterType, filterData));

    // Add filter chip
    dispatch(
      addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Providers: ${newValue.map(p => p.label).join(', ')}`,
        value: filterData
      })
    );
  };

  const handleProviderChange = (event) => {
    const value = event.target.value;
    setSelectedProviders(value);
    updateReduxState(value);
  };

  const providerOptions = Array.isArray(providers)
    ? providers.map((provider) => ({
      label: provider.np_name,
      value: provider.np_id
    }))
    : [];

  return (
    <Box>
      <UiComponents.CustomSelect
        size="large"
        label="Provider"
        value={selectedProviders}
        options={providerOptions}
        onChange={handleProviderChange}
        disabled={isLoading}
        placeholder="Select Providers"
        isMultiple={true}
      />
    </Box>
  );
}

ProviderSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default ProviderSelection;