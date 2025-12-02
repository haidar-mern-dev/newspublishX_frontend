import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { endPoints } from '../../../../../api/endpoints';
import { getApiCallSafe } from '../../../../../api/methods';
import { setFilterValue, addFilterChip, resetFilter } from '../../../../../store/actions/filtersActions';
import palette from '../../../../../theme/palette';
import { AUTHOR_CREATOR_OPTIONS } from '../../../../../utils/constants/StoriesConstants';
import { normalizeToArray } from '../../../../../utils/storiesMediaUtils/storiesUtils';
import * as UiComponents from '../../../../ui';

function AuthorSelection({
  // authorOptions,
  roleOptions,
  filterCategory,
  filterType
}) {
  const dispatch = useDispatch();
  const { creatorOptions: reduxCreatorOptions = [], authors } = useSelector((state) => state.dropdown.dropdownData);
  const isInitialLoad = useRef(false);
  const [creatorOptions, setCreatorOptions] = useState(reduxCreatorOptions.length > 0 ? reduxCreatorOptions : [...AUTHOR_CREATOR_OPTIONS]);
  const updatedRoleOptions = [
    { RoleID: 'All', Name: 'All' },
    ...roleOptions
  ]
  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType] || {
      selectedAuthor: [],
      selectedRole: [],
      selectedCreator: []
    }
  );

  const debounceTimer = useRef(null);

  const [selectedAuthor, setSelectedAuthor] = useState(
    normalizeToArray(filterValue.selectedAuthor)
  );
  const [selectedRole, setSelectedRole] = useState(() => {
    const initialRole = normalizeToArray(filterValue.selectedRole);
    
    // If selectedRole has all the IDs available in roleOptions, add 'All'
    if (initialRole.length > 0 && roleOptions.length > 0) {
      const allRoleIds = roleOptions.map(role => role.RoleID);
      const hasAllRoleIds = allRoleIds.every(roleId => initialRole.includes(roleId));
      
      if (hasAllRoleIds && !initialRole.includes('All')) {
        return [...initialRole, 'All'];
      }
    }
    
    return initialRole;
  });
  const [selectedCreator, setSelectedCreator] = useState(
    normalizeToArray(filterValue.selectedCreator)
  );

  // Clean up debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  // Sync local state with Redux state when Redux state changes
  useEffect(() => {
    if (reduxCreatorOptions.length > 0) {
      setCreatorOptions(reduxCreatorOptions);
    }
  }, [reduxCreatorOptions]);

  // Update Redux state and create filter chips
  const updateReduxState = (newSelectedAuthor, newSelectedRole) => {
    const sanitizedAuthorIds = normalizeToArray(newSelectedAuthor);
    const sanitizedRoleIds = normalizeToArray(newSelectedRole);

    const newValue = {
      selectedRole: sanitizedRoleIds.filter(role => role !== 'All'),
      selectedAuthor: sanitizedAuthorIds,
      selectedCreator: selectedCreator,
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    const chips = [];

    if (sanitizedAuthorIds.length > 0) {
      const selectedAuthorNames = sanitizedAuthorIds.map(authorId => {
        const author = authors.find(a => a.a_id === authorId);
        return author ? author.name : authorId;
      });
      
      const authorLabel = `Article Authors: ${selectedAuthorNames.join(', ')}`;
      
      chips.push({
        id: `${filterCategory}-${filterType}-author-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: authorLabel,
        value: { selectedAuthor: sanitizedAuthorIds }
      });
    } else {
      dispatch(resetFilter(filterCategory, filterType));
    }
    if (sanitizedRoleIds.length > 0) {
      const selectedRoleNames = sanitizedRoleIds
        .filter(roleId => roleId !== 'All')
        .map(roleId => {
          const role = roleOptions.find(r => r.RoleID === roleId);
          return role ? role.Name : roleId;
        });
      
      const roleLabel = sanitizedRoleIds.includes('All') 
        ? 'Article Roles: All' 
        : `Article Roles: ${selectedRoleNames.join(', ')}`;
      
      chips.push({
        id: `${filterCategory}-${filterType}-role-${uuidv4()}`,
        category: filterCategory,
        type: `${filterType}-Roles`,
        label: roleLabel,
        value: { selectedRole: sanitizedRoleIds }
      });
    } else {
      dispatch(resetFilter(filterCategory, `${filterType}-Roles`));
    }

    chips.forEach(chip => dispatch(addFilterChip(chip)));
  };

  const handleAuthorSelection = (selectedIds) => {
    const sanitizedIds = normalizeToArray(selectedIds);

    setSelectedAuthor(sanitizedIds);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    debounceTimer.current = setTimeout(() => {
      updateReduxState(sanitizedIds, selectedRole);
    }, 300);
  };

  const handleRoleSelection = (selectedIds) => {
    const sanitizedIds = normalizeToArray(selectedIds);
    const allRoleIds = roleOptions.map(role => role.RoleID);
    isInitialLoad.current = true;
    let newSelection;

    // Case 1: "All" is clicked
    if (sanitizedIds.includes('All')) {
      if (selectedRole.includes('All')) {
        // "All" was already selected and clicked again - unselect everything
        newSelection = sanitizedIds.filter(id => id !== 'All');
      } else {
        // "All" is newly selected - select everything
        newSelection = [...allRoleIds, 'All'];
      }
    }
    // Case 2: "All" is not in new selection but was previously selected
    else if (selectedRole.includes('All')) {
      newSelection = [];
    }
    else {
      const roleOnlySelection = sanitizedIds.filter(id => id !== 'All');

      // If all individual roles are selected, also select "All"
      if (roleOnlySelection.length === allRoleIds.length &&
        allRoleIds.every(id => roleOnlySelection.includes(id))) {
        newSelection = [...allRoleIds, 'All'];
      } else {
        newSelection = roleOnlySelection;
      }
    }

    // Update state
    setSelectedRole(newSelection);
    setSelectedCreator([]);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      updateReduxState(selectedAuthor, newSelection);
    }, 300);
  };

  const handleCreatorSelection = (selectedIds) => {
    const sanitizedIds = normalizeToArray(selectedIds);
    const selectedCreator = creatorOptions.filter(
      creator => sanitizedIds.includes(creator.value)
    );
    setSelectedCreator(sanitizedIds);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    // console.log(sanitizedIds, "sanitizedIds", selectedIds, "selectedIds qqqq");

    debounceTimer.current = setTimeout(() => {
      const chips = [];

      if (sanitizedIds.length > 0) {
        chips.push({
          id: `${filterCategory}-${filterType}-author-${uuidv4()}`,
          category: filterCategory,
          type: `${filterType}-Creator`,
          label: 'Creator: ' + selectedCreator.map(creator => creator.label).join(', '),
          value: { sanitizedIds }
        });
      } else {
        dispatch(resetFilter(filterCategory, `${filterType}-Creator`));
      }

      chips.forEach(chip => dispatch(addFilterChip(chip)));
      dispatch(setFilterValue(
        filterCategory,
        filterType,
        {
          selectedAuthor: selectedAuthor,
          selectedRole: selectedRole.filter(role => role !== 'All'),
          selectedCreator: sanitizedIds
        }
      ));
    }, 300);
  }

  const fetchCreatorOptions = useCallback(async () => {

    const response = await getApiCallSafe(
      endPoints.user.getUsersByRoles,
      { role_ids: selectedRole.filter(role => role !== 'All') }
    );
    if (response.success) {
      const apiOptions = response.data.map((user) => ({
        value: user.USERID,
        label: user.name,
      }));
      const newCreatorOptions = [...AUTHOR_CREATOR_OPTIONS, ...apiOptions];
      setCreatorOptions(newCreatorOptions);
      if(isInitialLoad.current) {
        setSelectedCreator([]);
        dispatch(resetFilter(filterCategory, `${filterType}-Creator`));
      }
    } else {
      setCreatorOptions([]);
      setSelectedCreator([]);
    }
  }, [selectedRole, dispatch, filterCategory, filterType]);

  useEffect(() => {
    if (selectedRole.length > 0) {
      fetchCreatorOptions();
    } else {
      dispatch(resetFilter(filterCategory, `${filterType}-Creator`));
      setCreatorOptions([]);
      setSelectedCreator([]);
    }
  }, [selectedRole, fetchCreatorOptions, dispatch, filterCategory, filterType]);


  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
      <Box>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={3}
        >
          Article Author
        </Typography>
        <UiComponents.ListWithCheckbox
          size="large"
          options={authors?.map((author) => ({
            value: author.a_id,
            label: author.name,
          }))}
          selectedItems={selectedAuthor}
          onSelectionChange={handleAuthorSelection}
          label="Who can view this content?"
        />
      </Box>
      <Box>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={3}
        >
          Role
        </Typography>
        <UiComponents.ListWithCheckbox
          size="large"
          options={updatedRoleOptions?.map((role) => ({
            value: role.RoleID,
            label: role.Name,
          }))}
          selectedItems={selectedRole}
          onSelectionChange={handleRoleSelection}
          label="Who can view this content?"
        />
      </Box>

      {creatorOptions.length > 0 &&
        <Box>
          <Typography
            variant="body1"
            fontWeight={700}
            sx={{ color: palette.variables.greyishBlue }}
            mb={3}
          >
            Creator
          </Typography>
          <UiComponents.ListWithCheckbox
            size="large"
            options={creatorOptions}
            selectedItems={selectedCreator}
            onSelectionChange={handleCreatorSelection}
            label="Who can view this content?"
          />
        </Box>
      }
    </Box>
  );
}

// PropTypes for type checking
AuthorSelection.propTypes = {
  authorOptions: PropTypes.array.isRequired,
  roleOptions: PropTypes.array.isRequired,
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default AuthorSelection;
