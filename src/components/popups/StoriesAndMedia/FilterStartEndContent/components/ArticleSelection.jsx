import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import {
  setFilterValue,
  addFilterChip,
  resetFilter,
} from '../../../../../store/actions/filtersActions';
import palette from '../../../../../theme/palette';
import { ARTICLE_SEARCH_IN_OPTIONS, ARTICLE_SEARCH_OPTIONS } from '../../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../../ui';

function ArticleSelection({ selectedItem, filterCategory, filterType }) {
  const dispatch = useDispatch();
  const filterValue = useSelector(
    (state) =>
      state.filters.filterValues[filterCategory]?.[filterType] || {
        articleContent: '',
        selectedArticleOption: 'exact_word',
        excludeContent: '',
        selectedExcludeArticleOption: '',
        selectedSearchIn: 'all',
      }
  );

  const debounceTimer = useRef(null);

  const [articleContent, setArticleContent] = useState(
    filterValue.articleContent || ''
  );
  const [selectedArticleOption, setSelectedArticleOption] = useState(
    filterValue.selectedArticleOption || 'exact_word'
  );
  const [excludeContent, setExcludeContent] = useState(
    filterValue.excludeContent || ''
  );
  const [selectedExcludeArticleOption, setSelectedExcludeArticleOption] =
    useState(
      filterValue.selectedExcludeArticleOption || ''
    );
  const [selectedSearchIn, setSelectedSearchIn] = useState(
    filterValue.selectedSearchIn || { label: 'All', value: 'all' }
  );

  useEffect(() => {
    if (filterValue.selectedSearchIn) {
      setSelectedSearchIn(filterValue.selectedSearchIn);
    }
  }, [filterValue.selectedSearchIn]);

  console.log(filterValue.selectedExcludeArticleOption, "filterValue media xxxx");
  // console.log(selectedExcludeArticleOption, "selectedExcludeArticleOption xxxx");


  const updateReduxState = useCallback(() => {

    const newValue = {
      articleContent,
      selectedArticleOption,
      excludeContent,
      selectedExcludeArticleOption,
      selectedSearchIn,
    };
    
    dispatch(setFilterValue(filterCategory, filterType, newValue));

    // Create separate chips for include and exclude content
    if (articleContent) {
      dispatch(
        addFilterChip({
          id: `${filterCategory}-${filterType}-include-${uuidv4()}`,
          category: filterCategory,
          type: `${filterType}-include`,
          label: `${selectedItem === 'stories' ? 'Article' : 'Media'} ${articleContent} (Include)`,
          value: {
            content: articleContent,
            option: selectedArticleOption,
            searchIn: selectedSearchIn,
          },
        })
      );
    }
    if (excludeContent) {
      dispatch(
        addFilterChip({
          id: `${filterCategory}-${filterType}-exclude-${uuidv4()}`,
          category: filterCategory,
          type: `${filterType}-exclude`,
          label: `${selectedItem === 'stories' ? 'Article' : 'Media'} ${excludeContent} (Exclude)`,
          value: {
            content: excludeContent,
            option: selectedExcludeArticleOption,
            searchIn: selectedSearchIn,
          },
        })
      );
    }
    if (articleContent === '') {
      dispatch(resetFilter("stories", `${filterType}-include`));
    }
    if (excludeContent === '') {
      dispatch(resetFilter("stories", `${filterType}-exclude`));
    }
  }, [
    excludeContent,
    articleContent,
    selectedExcludeArticleOption,
    selectedArticleOption,
    selectedSearchIn
  ]);

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const debouncedUpdate = useCallback(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      updateReduxState();
    }, 300);
  }, [updateReduxState]);

  useEffect(() => {
    debouncedUpdate();
  }, [debouncedUpdate]);

  const handleArticleContentChange = (e) => {
    const value = e.target.value;
    setArticleContent(value);
  };

  const handleExcludeContentChange = (e) => {
    const value = e.target.value;
    setExcludeContent(value);
  };

  const handleArticleOptionChange = (e) => {
    setSelectedArticleOption(() => e.target.value);

    console.log(e.target.value, "option 1 xx");
  };

  const handleExcludeOptionChange = (e) => {
    setSelectedExcludeArticleOption(() => e.target.value);
    console.log(e.target.value, "option 2 xxxx");
  };

  const handleSearchInChange = (e) => {
    setSelectedSearchIn(() => e.target.value);
  };


  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box>
        {selectedItem === 'stories' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <UiComponents.CustomSelect
              label="Search In"
              size="large"
              options={ARTICLE_SEARCH_IN_OPTIONS}
              value={selectedSearchIn}
              onChange={handleSearchInChange}
            />
          </Box>
        )}
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box>
          <Typography
            variant="body1"
            fontWeight={700}
            sx={{ color: palette.variables.greyishBlue }}
            mb={2}
          >
            {selectedItem === 'stories' ? 'Article Content' : 'Media Content'}
          </Typography>
          <UiComponents.CustomInput
            size="large"
            placeholder="Enter content..."
            value={articleContent}
            onChange={handleArticleContentChange}
            name="articleContent"
            id={`${filterCategory}-${filterType}-articleContent`}
          />
        </Box>
        <UiComponents.CustomRadio
          options={ARTICLE_SEARCH_OPTIONS}
          onChange={handleArticleOptionChange}
          value={selectedArticleOption}
          groupStyles={{
            display: 'flex',
            flexDirection: 'row',
            gap: 2,
          }}
        />
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box>
          <Typography
            variant="body1"
            fontWeight={700}
            sx={{ color: palette.variables.greyishBlue }}
            mb={2}
          >
            {selectedItem === 'stories'
              ? 'Exclude Article Content'
              : 'Exclude Media Content'}
          </Typography>
          <UiComponents.CustomInput
            size="large"
            placeholder="Enter content..."
            value={excludeContent}
            onChange={handleExcludeContentChange}
            name="excludeContent"
            id={`${filterCategory}-${filterType}-excludeContent`}
          />
        </Box>
        <UiComponents.CustomRadio
          options={ARTICLE_SEARCH_OPTIONS}
          onChange={handleExcludeOptionChange}
          value={selectedExcludeArticleOption}
          groupStyles={{
            display: 'flex',
            flexDirection: 'row',
            gap: 2,
          }}
        />
      </Box>
    </Box>
  );
}

ArticleSelection.propTypes = {
  selectedItem: PropTypes.string.isRequired,
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default ArticleSelection;
