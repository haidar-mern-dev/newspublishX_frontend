import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip, resetFilter } from '../../../../../../store/actions/filtersActions';
import palette from '../../../../../../theme/palette';
import { ARTICLE_CONTENT_FIELDS, ARTICLE_CONTENT_OPTIONS } from '../../../../../../utils/constants';
import * as UiComponents from '../../../../../ui';

const createInitialState = () => ({
  headline: { text: '', select: { label: 'All Word', value: 'all_words' } },
  content: { text: '', select: { label: 'All Word', value: 'all_words' } },
  genre: { text: '', select: { label: 'All Word', value: 'all_words' } },
});


function ContentSection({ title, values, onChange, fields, options }) {
  return (
    <>
      <Box
        sx={{ borderBottom: `1px solid ${palette.variables.greyishBlue}` }}
        mb={4}
      >
        <Typography
          variant="h6"
          fontWeight={800}
          sx={{
            color: palette.variables.greyishBlue,
          }}
          mt={4}
        >
          {title}
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
        {fields?.map((field) => {
          const { label, key } = field;
          const fieldValue = values[key];
          return (
            <Box key={key}>
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{ color: palette.variables.greyishBlue }}
                mb={2}
              >
                {label}
              </Typography>
              <UiComponents.CustomInput
                size="large"
                placeholder="Enter content..."
                value={fieldValue.text}
                onChange={(e) => onChange(key, 'text', e.target.value)}
              />
              <UiComponents.CustomSelect
                size="large"
                value={fieldValue.select}
                sx={{ mt: 2 }}
                options={options}
                onChange={(e) => onChange(key, 'select', e.target.value)}
              />
            </Box>
          );
        })}
      </Box>
    </>
  );
}

function ArticleContentSelection({
  filterCategory,
  filterType
}) {
  const dispatch = useDispatch();

  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType] || {
      includeContent: createInitialState(),
      excludeContent: createInitialState()
    }
  );

  const [includeContent, setIncludeContent] = useState(
    filterValue.includeContent || createInitialState()
  );

  const [excludeContent, setExcludeContent] = useState(
    filterValue.excludeContent || createInitialState()
  );

  const updateReduxState = useCallback(() => {
    const newValue = {
      includeContent,
      excludeContent
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    const chips = [];

    if (includeContent.headline.text) {
      chips.push({
        id: `${filterCategory}-${filterType}-include-${uuidv4()}`,
        category: filterCategory,
        type: `${filterType}-include`,
        label: `Article Headline: ${includeContent.headline.text} (Include)`,
        value: { includeContent },
      });
    }
    if (excludeContent.headline.text) {
      chips.push({
        id: `${filterCategory}-${filterType}-exclude-${uuidv4()}`,
        category: filterCategory,
        type: `${filterType}-exclude`,
        label: `Article Headline: ${excludeContent.headline.text} (Exclude)`,
        value: { excludeContent },
      });
    }
    if (includeContent.headline.tex === '') {
      dispatch(resetFilter(filterCategory, `${filterType}-include`));
    }
    if (excludeContent.headline.text === '') {
      dispatch(resetFilter(filterCategory, `${filterType}-exclude`));
    }

    chips.forEach(chip => dispatch(addFilterChip(chip)));
  }, [
    filterCategory,
    filterType,
    includeContent,
    excludeContent,
    dispatch
  ]);

  useEffect(() => {
    updateReduxState();
  }, [includeContent, excludeContent, updateReduxState]);

  const handleIncludeChange = (fieldKey, type, newValue) => {
    setIncludeContent((prev) => ({
      ...prev,
      [fieldKey]: {
        ...prev[fieldKey],
        [type]: newValue,
      },
    }));
  };

  const handleExcludeChange = (fieldKey, type, newValue) => {
    setExcludeContent((prev) => ({
      ...prev,
      [fieldKey]: {
        ...prev[fieldKey],
        [type]: newValue,
      },
    }));
  };

  return (
    <Box>
      <ContentSection
        title="Include Content"
        values={includeContent}
        onChange={handleIncludeChange}
        fields={ARTICLE_CONTENT_FIELDS}
        options={ARTICLE_CONTENT_OPTIONS}
      />

      <ContentSection
        title="Exclude Content"
        values={excludeContent}
        onChange={handleExcludeChange}
        fields={ARTICLE_CONTENT_FIELDS}
        options={ARTICLE_CONTENT_OPTIONS}
      />
    </Box>
  );
}

// PropTypes for type checking
ArticleContentSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

ContentSection.propTypes = {
  title: PropTypes.string.isRequired,
  values: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.array.isRequired,
  options: PropTypes.array.isRequired,
};

export default ArticleContentSelection;
