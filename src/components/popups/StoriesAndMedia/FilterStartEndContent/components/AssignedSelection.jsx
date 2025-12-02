import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip } from '../../../../../store/actions/filtersActions';
import palette from '../../../../../theme/palette';
import * as UiComponents from '../../../../ui';

function AssignedSelection({ 
  roleOptions, 
  filterCategory, 
  filterType 
}) {
  const dispatch = useDispatch();
  
  const filterValue = useSelector((state) => 
    state.filters.filterValues[filterCategory]?.[filterType] || {
      selectedAssignedTo: []
    }
  );
  
  const debounceTimer = useRef(null);
  
  const [selectedAssignedTo, setSelectedAssignedTo] = useState(
    Array.isArray(filterValue.selectedAssignedTo) 
      ? filterValue.selectedAssignedTo 
      : []
  );

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const updateReduxState = (selectedIds) => {
    // Ensure selectedIds is an array
    const sanitizedIds = Array.isArray(selectedIds) ? selectedIds : [];

    const newValue = {
      selectedAssignedTo: sanitizedIds
    };
    
    // Dispatch the new filter value with array of IDs
    dispatch(setFilterValue(filterCategory, filterType, newValue));
    
    const chips = [];
    
    // Create chip if there are selected items
    if (sanitizedIds.length > 0) {
      // Generate chip labels
      const chipLabels = sanitizedIds.map(roleId => {
        const role = roleOptions.find(r => r.RoleID === roleId);
        return role ? role.Name : 'Unknown Role';
      });

      chips.push({
        id: `${filterCategory}-${filterType}-assigned-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Assigned To: ${chipLabels.join(', ')}`,
        value: newValue
      });
    }
    
    // Dispatch chips
    chips.forEach(chip => dispatch(addFilterChip(chip)));
  };

  // Handle assigned to selection change
  const handleAssignedToSelection = (selectedIds) => {
    // Ensure selectedIds is an array
    const sanitizedIds = Array.isArray(selectedIds) ? selectedIds : [];
    
    setSelectedAssignedTo(sanitizedIds);
    
    // Clear previous debounce timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    // Set new debounce timer
    debounceTimer.current = setTimeout(() => {
      updateReduxState(sanitizedIds);
    }, 300);
  };
  
  return (
    <Box>
      <Typography
        variant="body1"
        fontWeight={700}
        sx={{ color: palette.variables.greyishBlue }}
        mb={3}
      >
        Assigned To
      </Typography>
      <UiComponents.ListWithCheckbox
        size="large"
        options={roleOptions?.map((role) => ({
          value: role.RoleID,
          label: role.Name,
        }))}
        selectedItems={selectedAssignedTo}
        onSelectionChange={handleAssignedToSelection}
        label="Who can view this content?"
      />
    </Box>
  );
}

// PropTypes for type checking
AssignedSelection.propTypes = {
  roleOptions: PropTypes.array.isRequired,
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default AssignedSelection;