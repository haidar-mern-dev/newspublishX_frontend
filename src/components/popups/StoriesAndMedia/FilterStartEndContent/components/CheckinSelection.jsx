import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip } from '../../../../../store/actions/filtersActions';
import { CHECKIN_OPTIONS } from '../../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../../ui';

function CheckinSelection({
  roleOptions,
  filterCategory,
  filterType
}) {
  const dispatch = useDispatch();

  // Get existing filter values from Redux or use defaults
  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType]
    || {
      selectedCheckin: '',
      selectedRole: [],
    }
  );

  // Debounce timer ref for managing update timing
  const debounceTimer = useRef(null);

  // Local state initialized from Redux
  const [selectedCheckin, setSelectedCheckin] = useState(
    filterValue.selectedCheckin ||
    ''
  );

  const selectedRoleObj = roleOptions.filter(
    (role) => filterValue?.selectedRole?.includes(String(role?.RoleID))
  );


  const [selectedRole, setSelectedRole] = useState(
    selectedRoleObj
      ? selectedRoleObj.map(role => ({
        label: role.Name,
        value: role.RoleID
      })) : []
  );

  // Clean up debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const updateReduxState = (value, type) => {
    const newValue = {
      selectedCheckin: `${type === 'status' ? value : selectedCheckin}`,
      selectedRole: `${type === 'role' ? value?.map(v => v.value) : []}`
    };

    // Dispatch the new filter value
    dispatch(setFilterValue(filterCategory, filterType, newValue));

    const chips = [];

    // Create chips based on selections
    const checkinLabel = CHECKIN_OPTIONS.find(
      option => option.value === value
    )?.label;

    if (value && type === 'status') {
      chips.push({
        id: `${filterCategory}-${filterType}-checkin-${uuidv4()}`,
        category: filterCategory,
        type: 'checkout_checkin_postponed_role',
        label: `Check-in Status: ${checkinLabel}`,
        value: { selectedCheckin: value }
      });
    }

    chips.forEach(chip => dispatch(addFilterChip(chip)));
  };


  // Handle check-in status change
  const handleCheckinChange = (e) => {
    const value = e.target.value;
    setSelectedCheckin(value);
    const type = 'status'

    // Reset role when changing check-in status
    setSelectedRole([]);

    // Clear previous debounce timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set new debounce timer
    debounceTimer.current = setTimeout(() => {
      updateReduxState(value, type);
    }, 300);
  };

  // Handle role change
  const handleRoleChange = (e) => {
    const value = e.target.value;
    setSelectedRole(value);
    const type = 'role'

    // Clear previous debounce timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set new debounce timer
    debounceTimer.current = setTimeout(() => {
      updateReduxState(value, type);
    }, 300);
  };


  return (
    <Box>
      <Typography variant="body1" fontWeight={700} sx={{ mb: 2 }}>
        Check-in/Check-out Selection
      </Typography>
      <UiComponents.CustomRadio
        options={CHECKIN_OPTIONS}
        onChange={handleCheckinChange}
        value={selectedCheckin}
      />

      {selectedCheckin === 'checkout' && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="body1" fontWeight={700} sx={{ mb: 1 }}>
            Role
          </Typography>
          <UiComponents.CustomSelect
            size="large"
            options={roleOptions.map((role) => ({
              label: role.Name,
              value: role.RoleID,
            }))}
            isMultiple={true}
            required={true}
            value={selectedRole}
            onChange={handleRoleChange}
            placeholder="Select Role"
          />
        </Box>
      )}
    </Box>
  );
}

// PropTypes for type checking
CheckinSelection.propTypes = {
  roleOptions: PropTypes.array.isRequired,
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default CheckinSelection;