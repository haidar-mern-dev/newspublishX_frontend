import { Box, Typography, TextField } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';

import { 
  setFilterValue, 
  addFilterChip,
} from '../../../../../../store/actions/filtersActions';
import palette from '../../../../../../theme/palette';
import { CONDITION_TYPE_OPTIONS } from '../../../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../../../ui';

function WordsCountSelection({ 
  filterCategory = 'news', 
  filterType = 'wordsCount' 
}) {
  const dispatch = useDispatch();

  // Retrieve existing filter values from Redux
  const existingFilterValue = useSelector((state) => 
    state.filters.filterValues?.[filterCategory]?.[filterType] || {
      conditionType: '',
      lowerValue: '',
      upperValue: ''
    }
  );



  const [conditionType, setConditionType] = useState(
    existingFilterValue.conditionType || ''
  );
  const [lowerValue, setLowerValue] = useState(
    existingFilterValue.lowerValue || (existingFilterValue.conditionType?.value === 'greaterThan' ? existingFilterValue.lowerValue : '0')
  );
  const [upperValue, setUpperValue] = useState(
    existingFilterValue.upperValue || Infinity
  );

  const updateReduxState = useCallback(() => {
    const newFilterValue = {
      conditionType,
      lowerValue,
      upperValue: conditionType.value === 'greaterThan' ? Infinity : upperValue
    };

    dispatch(setFilterValue(
      filterCategory, 
      filterType, 
      newFilterValue
    ));

    if (conditionType) {
      const chipId = `${filterCategory}-${filterType}-${uuidv4()}`;
      let chipLabel = '';
      
      switch (conditionType.value) {
        case 'greaterThan':
          chipLabel = `Words Count > ${lowerValue}`;
          break;
        case 'lessThan':
          chipLabel = `Words Count < ${upperValue}`;
          break;
        case 'inBetween':
          chipLabel = `Words Count ${lowerValue} - ${upperValue}`;
          break;
      }

      if (lowerValue || upperValue || (conditionType.value === 'inBetween' && upperValue)) {
        dispatch(addFilterChip({
          id: chipId,
          category: filterCategory,
          type: filterType,
          label: chipLabel,
          value: newFilterValue
        }));
      }
    }
  }, [
    filterCategory, 
    filterType, 
    conditionType, 
    lowerValue, 
    upperValue, 
    dispatch
  ]);

  useEffect(() => {
    updateReduxState();
  }, [conditionType, lowerValue, upperValue, updateReduxState]);

  const handleConditionTypeChange = (e) => {
    const value = e.target.value;
    setConditionType(value);
    
    // Set default values based on condition type
    if (value.value === 'greaterThan') {
      setLowerValue('0');
      setUpperValue(Infinity);
    } else if (value.value === 'lessThan') {
      setLowerValue('0');
      setUpperValue('');
    } else {
      setLowerValue('');
      setUpperValue('');
    }
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        alignItems: 'center',
        gap: 2,
      }}
    >
      {/* Condition Type Selector */}
      <Box>
        <Typography
          variant="body1"
          sx={{ color: palette.variables.greyishBlue }}
          fontWeight={700}
        >
          Condition Type
        </Typography>

        <UiComponents.CustomSelect
          options={CONDITION_TYPE_OPTIONS}
          value={conditionType}
          onChange={handleConditionTypeChange}
          size="large"
        />
      </Box>

      {/* Greater Than Condition */}
      {conditionType.value === 'greaterThan' && (
        <>
          <Typography
            variant="body1"
            sx={{ color: palette.variables.greyishBlue }}
            fontWeight={700}
          >
            Greater Than
          </Typography>
          <TextField
            variant="outlined"
            size="large"
            type="number"
            value={lowerValue}
            onChange={(e) => setLowerValue(e.target.value)}
            placeholder="Enter words count"
            sx={{ width: '100%' }}
            inputProps={{ min: 0 }}
          />
        </>
      )}

      {/* Less Than Condition */}
      {conditionType.value === 'lessThan' && (
        <>
          <Typography
            variant="body1"
            sx={{ color: palette.variables.greyishBlue }}
            fontWeight={700}
          >
            Less Than
          </Typography>
          <TextField
            variant="outlined"
            size="large"
            type="number"
            value={upperValue}
            onChange={(e) => setUpperValue(e.target.value)}
            placeholder="Enter words count"
            sx={{ width: '100%' }}
            inputProps={{ min: 0 }}
          />
        </>
      )}

      {/* In Between Condition */}
      {conditionType.value === 'inBetween' && (
        <Box sx={{ display: 'flex', gap: 2, width: '100%' }}>
          <Box sx={{ width: '100%' }}>
            <Typography
              variant="body1"
              sx={{ color: palette.variables.greyishBlue }}
              fontWeight={700}
            >
              Lower Value
            </Typography>
            <TextField
              variant="outlined"
              size="large"
              type="number"
              value={lowerValue}
              onChange={(e) => setLowerValue(e.target.value)}
              placeholder="Enter lower words count"
              sx={{ width: '100%' }}
              inputProps={{ min: 0 }}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <Typography
              variant="body1"
              sx={{ color: palette.variables.greyishBlue }}
              fontWeight={700}
            >
              Upper Value
            </Typography>
            <TextField
              variant="outlined"
              size="large"
              type="number"
              value={upperValue}
              onChange={(e) => setUpperValue(e.target.value)}
              placeholder="Enter upper words count"
              sx={{ width: '100%' }}
              inputProps={{ min: 0 }}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
}

// PropTypes for type checking
WordsCountSelection.propTypes = {
  filterCategory: PropTypes.string,
  filterType: PropTypes.string
};

export default WordsCountSelection;
