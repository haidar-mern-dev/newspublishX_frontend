import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip, resetFilter } from '../../../../../store/actions/filtersActions';
import palette from '../../../../../theme/palette';
import { UPLOADED_BY_OPTIONS } from '../../../../../utils/constants/StoriesConstants';
import { useUserManagementAPI } from '../../../../administrator/users/UserManagementApi';
import * as UiComponents from '../../../../ui';

function OwnerUploaderSection({
  filterCategory,
  filterType
}) {

  const dispatch = useDispatch();

  const { fetchUserList } = useUserManagementAPI(dispatch);
  const { users = [] } = useSelector((state) => state.dropdown.dropdownData);

  const [updatedOwnerList, setUpdatedOwnerList] = useState(UPLOADED_BY_OPTIONS);
  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType] || {
      owner: '',
      uploadedBy: ''
    }
  );

  const debounceTimer = useRef(null);

  const [owner, setOwner] = useState(filterValue?.owner || '');
  const [uploadedBy, setUploadedBy] = useState('');

  useEffect(() => {
    if (users?.length === 0)
      fetchUserList()
    else {
      const newOwnerList = [
        ...UPLOADED_BY_OPTIONS,
        ...users.map((user) => ({
          value: String(user.USERID),
          label: user.name
        }))
      ];
      setUpdatedOwnerList(newOwnerList);

      const checkUploadedBy = newOwnerList.find(
        (option) => option?.value === filterValue?.uploaded_by?.value
      );
      setUploadedBy(checkUploadedBy || '');
    }
  }, [users])

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const updateReduxState = (value, type) => {
    const newValue = {
      owner: `${type === 'owner' ? value : owner}`,
      uploadedBy: `${type === 'uploadedBy' ? value.value : uploadedBy.value}`
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    const chips = [];

    if (owner.trim() !== '' && type === 'owner' && value !== '') {
      chips.push({
        id: `${filterCategory}-${filterType}-owner-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Owner: ${value}`,
        value: { owner }
      });
    }
    if (value === '') {
      dispatch(resetFilter(filterCategory, filterType));
    }

    chips.forEach(chip => dispatch(addFilterChip(chip)));
  };

  const handleOwnerChange = (e) => {
    const value = e.target.value;
    setOwner(value);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      updateReduxState(value, 'owner');
    }, 300);
  };

  const handleUploadedByChange = (e) => {
    const value = e.target.value;
    setUploadedBy(value);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      updateReduxState(value, 'uploadedBy');
    }, 300);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={2}
        >
          Owner
        </Typography>
        <UiComponents.CustomInput
          size="large"
          placeholder="Enter Owner"
          value={owner}
          onChange={(e) => handleOwnerChange(e)}
        />
      </Box>
      <Box>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={2}
        >
          Uploaded By
        </Typography>
        <UiComponents.CustomSelect
          size="large"
          options={updatedOwnerList}
          value={uploadedBy}
          onChange={handleUploadedByChange}
        />
      </Box>
    </Box>
  );
}

OwnerUploaderSection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default OwnerUploaderSection;
