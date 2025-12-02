import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip, resetFilter } from '../../../../../store/actions/filtersActions';
import palette from '../../../../../theme/palette';
import { normalizeToArray } from '../../../../../utils/storiesMediaUtils/storiesUtils';
import * as UiComponents from '../../../../ui';

function StatusSelection({ statusOptions, filterCategory, filterType }) {
  const dispatch = useDispatch();

  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType] || {
      selectedStatus: []
    }
  );
  console.log(statusOptions, "statusOptions xxxxx");
  

  const statusOptionList = statusOptions?.map((status) => ({
    value: status?.IMG_STA_ID || status?.STA_ID || status?.ns_id,
    label: status?.IMG_STA_NAME || status?.STA_NAME || status?.ns_name,
  }));

  console.log(filterValue, statusOptions, "filterValue rfvtgb xxxxx");

  useEffect(() => {
    let findStatus = [];
    if (filterValue?.selectedStatus?.value) {
      console.log(filterValue?.selectedStatus?.value, "filterValue?.selectedStatus?.value xxxxx");
      
      // Normalize the value to always be an array
      const normalizedValue = normalizeToArray(filterValue.selectedStatus.value);
      
      findStatus = statusOptions
        ?.filter((status) => {
          const statusId = status?.IMG_STA_ID || status?.STA_ID || status?.ns_id;
          return normalizedValue.some(selected =>
            selected === statusId ||
            selected === String(statusId) ||
            selected === Number(statusId)
          );
        })
        .map((status) => ({
          value: status?.IMG_STA_ID || status?.STA_ID || status?.ns_id,
          label: status?.IMG_STA_NAME || status?.STA_NAME || status?.ns_name,
        }));
    }
    console.log(findStatus, "findStatus xxxxx");
    setSelectedStatus(findStatus || []);
    if (findStatus.length > 0)
      dispatch(
        addFilterChip({
          id: `${filterCategory}-${filterType}-status-${uuidv4()}`,
          category: filterCategory,
          type: `${filterType}`,
          label: `Statuses: ${findStatus.map(s => s.label).join(', ')}`,
          value: { selectedStatus: findStatus },
        })
      );

  }, []);


  const [selectedStatus, setSelectedStatus] = useState(
    []
  );

  const updateReduxState = (value) => {
    let newValue;
    if (filterCategory === 'news') {
      newValue = {
        news_status: value
      };
    } else {
      newValue = {
        selectedStatus: value
      };
    }
    dispatch(setFilterValue(filterCategory, filterType, newValue));

    // Create filter chips for each selected status
    const normalizedValue = normalizeToArray(value);
    if (normalizedValue.length > 0) {

      const sectionLabels = normalizedValue.map(section => section.label);
      dispatch(addFilterChip({
        id: `${filterCategory}-${filterType}-${selectedStatus.value}-${uuidv4()}`,
        category: filterCategory,
        type: `${filterType}`,
        label: `Statuses: ${sectionLabels.join(', ')}`,
        value: { selectedStatus: [selectedStatus] }
      }));
    } else {
      dispatch(resetFilter(filterCategory, filterType));
    }
  };



  const handleStatusChange = (e) => {
    const value = e.target.value;
    setSelectedStatus(value);
    updateReduxState(value);
  };

  return (
    <Box>
      <Typography
        variant="body1"
        fontWeight={700}
        sx={{ color: palette.variables.greyishBlue }}
        mb={3}
      >
        Statuses
      </Typography>
      <UiComponents.CustomSelect
        size="large"
        options={statusOptionList}
        value={selectedStatus}
        onChange={handleStatusChange}
        isMultiple={true}
        placeholder="Select statuses"
      />
    </Box>
  );
}

StatusSelection.propTypes = {
  statusOptions: PropTypes.array.isRequired,
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default StatusSelection;
