import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { endPoints } from '../../../../../api/endpoints';
import { getApiCall } from '../../../../../api/methods';
import { setFilterValue, addFilterChip } from '../../../../../store/actions/filtersActions';
import * as UiComponents from '../../../../ui';

function CategorySelection({ filterCategory, filterType }) {
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [category, setCategory] = useState();
  
  const dispatch = useDispatch();

  const filterValue = useSelector((state) => 
    state.filters.filterValues[filterCategory]?.[filterType] || {
      category: ''
    }
  );    

  const updateReduxState = (value) => {
    const newValue = {
      category: value
    };
    
    dispatch(setFilterValue(filterCategory, filterType, newValue));
    
    if (category) {
      const catOption = categoryOptions.find(c => c.value === Number(value?.value));
      const catLabel = catOption ? catOption.label : 'Unknown Category';
      
      dispatch(addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Category: ${catLabel}`,
        value: newValue
      }));
    }
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory(value);
    updateReduxState(value);
  };

  const fetchCategories = async () => {
    try {
      const response = await getApiCall(endPoints.media.mediaCategories);
      if (response) {
        setCategoryOptions(response.data.map((option) => ({
          label: option.img_types_name,
          value: option.img_types_id,
        })));
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (categoryOptions.length > 0) {
      const catOption = categoryOptions.find(c => c.value === Number(filterValue.category.value));
      if (catOption) {
        setCategory(catOption);
        updateReduxState(catOption);
      } else {
        setCategory('');
      }
    }
  }, [categoryOptions]);
  

  return (
    <Box>
      <UiComponents.CustomSelect
        label="Category"
        name="Category"
        value={category}
        onChange={handleCategoryChange}
        options={categoryOptions}
      />
    </Box>
  );
}

CategorySelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default CategorySelection;
