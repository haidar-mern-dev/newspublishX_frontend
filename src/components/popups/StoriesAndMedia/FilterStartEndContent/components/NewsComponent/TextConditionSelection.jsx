import { Box, Typography, TextField } from '@mui/material';
import { Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';

import {
  setFilterValue,
  addFilterChip,
} from '../../../../../../store/actions/filtersActions';
import * as UiComponents from '../../../../../ui';

function TextConditionSelection({
  filterCategory = 'news',
  filterType = 'textCondition',
}) {
  const dispatch = useDispatch();

  const existingFilterValue = useSelector(
    (state) => state.filters.filterValues?.[filterCategory]?.[filterType] || []
  );

  const [textConditions, setTextConditions] = useState(
    existingFilterValue.length > 0 ? existingFilterValue : []
  );

  const updateReduxState = useCallback(() => {
    dispatch(setFilterValue(filterCategory, filterType, textConditions));

    const chipId = `${filterCategory}-${filterType}-${uuidv4()}`;

    dispatch(
      addFilterChip({
        id: chipId,
        category: filterCategory,
        type: filterType,
        label: 'Text Conditions',
        value: textConditions,
      })
    );
  }, [filterCategory, filterType, textConditions, dispatch]);

  useEffect(() => {
    updateReduxState();
  }, [textConditions]);

  const addTextCondition = useCallback(() => {
    setTextConditions((prev) => [
      ...prev,
      {
        id: Date.now(),
        field1: '',
        field2: '',
      },
    ]);
  }, []);

  const handleTextChange = useCallback((id, field, value) => {
    setTextConditions((prev) =>
      prev.map((condition) =>
        condition.id === id ? { ...condition, [field]: value } : condition
      )
    );
  }, []);

  const deleteTextCondition = useCallback((id) => {
    setTextConditions((prev) =>
      prev.filter((condition) => condition.id !== id)
    );
  }, []);

  return (
    <Box>
      <UiComponents.CustomButton
        variant="outlined"
        color="primary"
        size="medium"
        fullWidth
        onClick={addTextCondition}
      >
        <Typography>Add Text Condition</Typography>
      </UiComponents.CustomButton>

      {textConditions.map((condition) => (
        <Box
          key={condition.id}
          sx={{
            display: 'flex',
            alignItems: 'center',
            mt: 2,
            gap: 2,
          }}
        >
          <TextField
            variant="outlined"
            size="small"
            fullWidth
            value={condition.field1}
            onChange={(e) =>
              handleTextChange(condition.id, 'field1', e.target.value)
            }
            placeholder="Color"
            sx={{ maxWidth: '100px' }}
          />
          <TextField
            variant="outlined"
            size="small"
            fullWidth
            value={condition.field2}
            onChange={(e) =>
              handleTextChange(condition.id, 'field2', e.target.value)
            }
            placeholder="Enter text condition"
            sx={{ flexGrow: 1 }}
          />
          <UiComponents.CustomIconButton
            color="secondary"
            size="large"
            onClick={() => deleteTextCondition(condition.id)}
          >
            <Trash2 size={16} />
          </UiComponents.CustomIconButton>
        </Box>
      ))}
    </Box>
  );
}

// PropTypes for type checking
TextConditionSelection.propTypes = {
  filterCategory: PropTypes.string,
  filterType: PropTypes.string,
};

export default TextConditionSelection;
