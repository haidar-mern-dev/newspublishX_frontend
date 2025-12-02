import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { endPoints } from '../../../../../api/endpoints';
import { getApiCall } from '../../../../../api/methods';
import { setFilterValue, addFilterChip } from '../../../../../store/actions/filtersActions';
import * as UiComponents from '../../../../ui';

function FlagSelection({ filterCategory, filterType }) {
  const [flagOptions, setFlagOptions] = useState([]);
  const dispatch = useDispatch();
  const debounceTimer = useRef(null);
  const [flag, setFlag] = useState();

  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType] || {
      flag: ''
    }
  );


  const flagOptionsList = flagOptions.map((option) => ({
    label: option.af_value,
    value: option.af_id,
  }));
  
  const fetchStoryFlags = async () => {
    try {
      const response = await getApiCall(endPoints.stories.getStoryFlags);
      if (response) {
        setFlagOptions(response.data);
      }
    } catch (error) {
      console.error('Error fetching story flags:', error);
    }
  };
  
  const updateReduxState = (value) => {
    const newValue = {
      flag: value
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    if (value) {
      const flagOption = flagOptions.find(f => f.af_id === value?.value);
      const flagLabel = flagOption ? flagOption.af_value : 'Unknown Flag';

      dispatch(addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Flag: ${flagLabel}`,
        value: newValue
      }));
    }
  };

  const handleFlagChange = (e) => {
    const value = e.target.value;
    setFlag(value);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      updateReduxState(value);
    }, 300);
  };

  useEffect(() => {
    if (flagOptions.length > 0) {
      console.log(flagOptions, "flagOptions xx");
      const findFlag = flagOptions.find(
        (option) => option.af_id === Number(filterValue.flag?.value)
      );

      console.log(findFlag, "findFlag ??? xx");
      if(findFlag) {
        setFlag({ label: findFlag.af_value, value: findFlag.af_id });
        updateReduxState({ label: findFlag.af_value, value: findFlag.af_id });
      } else {
        setFlag('');
      }
    }
  }, [flagOptions]);

  console.log(filterValue, "filterValue xx");
  console.log(flagOptions, "flagOptions xx");



  useEffect(() => {
    fetchStoryFlags();
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);


  return (
    <Box>
      <UiComponents.CustomSelect
        label="Flag"
        size="large"
        options={flagOptionsList}
        value={flag}
        onChange={handleFlagChange}
      />
    </Box>
  );
}

FlagSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default FlagSelection;
