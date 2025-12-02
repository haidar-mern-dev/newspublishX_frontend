import { Box, InputAdornment } from '@mui/material';
import { Search } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import useDebounce from '../../hooks/useDebounce';
import * as UiComponents from '../ui';

const ComponentSearch = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange, 
  onSearchChange 
}) => {
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 500);

  useEffect(() => {
    onSearchChange(debouncedSearchValue);
  }, [debouncedSearchValue, onSearchChange]);

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <Box className="leftBarHeader">
      <Box >
        <UiComponents.CustomSelect
          id="category"
          name="category"
          placeholder="All Categories"
          size="small"
          variant="outlined"
          value={selectedCategory}
          onChange={onCategoryChange}
          options={categories?.map((cat) => ({
            value: cat,
            label: cat,
          })) || []}
          sx={{ minWidth: 120 }}
        />
        <UiComponents.CustomInput
          id="search"
          name="search"
          placeholder="Search components..."
          size="small"
          variant="outlined"
          value={searchValue}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search size={16} />
              </InputAdornment>
            ),
          }}
          sx={{ flexGrow: 1 }}
        />
      </Box>
    </Box>
  );
};

ComponentSearch.propTypes = {
  categories: PropTypes.array,
  selectedCategory: PropTypes.string,
  onCategoryChange: PropTypes.func.isRequired,
  onSearchChange: PropTypes.func.isRequired,
};

export default ComponentSearch; 