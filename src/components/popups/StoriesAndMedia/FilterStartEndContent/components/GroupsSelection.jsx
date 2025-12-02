import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { endPoints } from '../../../../../api/endpoints';
import { getApiCall } from '../../../../../api/methods';
import { setFilterValue, addFilterChip } from '../../../../../store/actions/filtersActions';
import palette from '../../../../../theme/palette';
import * as UiComponents from '../../../../ui';

function GroupsSelection({ filterCategory, filterType }) {
  const dispatch = useDispatch();
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  // Local state initialized from Redux
  const [includeGroup, setIncludeGroup] = useState(
    ""
  );
  const [excludeGroup, setExcludeGroup] = useState(
    ""
  );

  // Get existing filter values from Redux
  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType] || {
      includeGroup: '',
      excludeGroup: ''
    }
  );

  const updateReduxState = (includeValue, excludeValue) => {
    const newValue = {
      includeGroup: includeValue?.value || '',
      excludeGroup: excludeValue?.value || ''
    };

    // Update filter value in Redux
    dispatch(setFilterValue(filterCategory, filterType, newValue));

    // Create chips array
    const chips = [];
    if (includeValue) {
      chips.push({
        id: `${filterCategory}-${filterType}-include-${uuidv4()}`,
        category: filterCategory,
        type: `${filterType}-include`,
        label: `Group: ${includeValue.label} (Include)`,
        value: { includeGroup: includeValue.value }
      });
    }

    if (excludeValue) {
      chips.push({
        id: `${filterCategory}-${filterType}-exclude-${uuidv4()}`,
        category: filterCategory,
        type: `${filterType}-exclude`,
        label: `Group: ${excludeValue.label} (Exclude)`,
        value: { excludeGroup: excludeValue.value }
      });
    }

    chips.forEach(chip => dispatch(addFilterChip(chip)));
  };

  const handleIncludeGroupChange = (e) => {
    const value = e.target.value;
    setIncludeGroup(value);
    updateReduxState(value, excludeGroup);
  };

  const handleExcludeGroupChange = (e) => {
    const value = e.target.value;
    setExcludeGroup(value);
    updateReduxState(includeGroup, value);
  };

  const fetchGroups = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await getApiCall(endPoints.stories.getGroups);
      if (response?.data) {
        setGroups(response.data);
        // Update selected values with fresh data if needed
        if (filterValue?.includeGroup) {
          const includeData = response.data.find(g => g.gm_id === Number(filterValue?.includeGroup));
          if (includeData) {
            setIncludeGroup({
              label: includeData.gm_name,
              value: includeData.gm_id
            });
          }
        }

        if (filterValue?.excludeGroup) {
          const excludeData = response.data.find(g => g.gm_id === Number(filterValue?.excludeGroup));
          if (excludeData) {
            setExcludeGroup({
              label: excludeData.gm_name,
              value: excludeData.gm_id
            });
          }
        }
      }
    } catch (error) {
      console.error('Error fetching groups:', error);
    } finally {
      setIsLoading(false);
    }
  }, [filterValue]);

  useEffect(() => {
    fetchGroups();
  }, []);




  return (
    <>
      <Box>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={2}
        >
          Include Groups
        </Typography>
        <UiComponents.CustomSelect
          size="large"
          options={groups.map((group) => ({
            label: group.gm_name,
            value: group.gm_id
          }))}
          value={includeGroup}
          onChange={handleIncludeGroupChange}
          disabled={isLoading}
          placeholder="Select Include Group"
        />
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={2}
        >
          Exclude Groups
        </Typography>
        <UiComponents.CustomSelect
          size="large"
          options={groups.map((group) => ({
            label: group.gm_name,
            value: group.gm_id
          }))}
          value={excludeGroup}
          onChange={handleExcludeGroupChange}
          disabled={isLoading}
          placeholder="Select Exclude Group"
        />
      </Box>
    </>
  );
}

GroupsSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default GroupsSelection;
