import { Box, Typography, Chip } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { endPoints } from '../../../../api/endpoints';
import { getApiCall } from '../../../../api/methods';
import { fetchDropdownData } from '../../../../store/actions/dropdownActions';
import {
  removeMultipleFilterChips,
  resetFilter,
} from '../../../../store/actions/filtersActions';
import palette from '../../../../theme/palette';
import {
  DEFAULT_FILTERS_OPTIONS,
  DeleteProperties,
  DeletePropertiesV2,
  fieldMappings,
  getRelatedChipTypes,
  MEDIA_FILTERS_OPTIONS,
  NEWS_FILTERS_OPTIONS,
  STORIES_FILTERS_OPTIONS,
} from '../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../ui';

import ArticleSelection from './components/ArticleSelection';
import AssignedSelection from './components/AssignedSelection';
import AuthorSelection from './components/AuthorSelection';
import CaptionSelection from './components/CaptionSelection';
import CategorySelection from './components/CategorySelection';
import CheckinSelection from './components/CheckinSelection';
import DateSelection from './components/DateSelection';
import FlagSelection from './components/FlagSelection';
import GroupsSelection from './components/GroupsSelection';
import LanguageSelection from './components/LanguageSelection';
import MediaTitileSelection from './components/MediaTitileSelection';
import ArticleContentSelection from './components/NewsComponent/ArticleContentSelection';
import ColorIdentifierSelection from './components/NewsComponent/ColorIdentifierSelection';
import FilterDisplaySelection from './components/NewsComponent/FilterDisplaySelection';
import NewsDateSelection from './components/NewsComponent/NewsDateSelection';
import PrioritySelection from './components/NewsComponent/PrioritySelection';
import ProviderSelection from './components/NewsComponent/ProviderSelection';
import TextConditionSelection from './components/NewsComponent/TextConditionSelection';
import ViewTypeSelection from './components/NewsComponent/ViewTypeSelection';
import WordsCountSelection from './components/NewsComponent/WordsCountSelection';
import OwnerUploadSelection from './components/OwenerUploaderSection';
import PageNumberSelection from './components/PageNumberSelection';
import PublicationSelection from './components/PublicationSelection';
import StatusSelection from './components/StatusSelection';

const FilterStartEndContent = ({ selectedItem, selectedData, formData, setFormData }) => {
  const defaultFilter =
    selectedItem === 'news'
      ? {
        value: 'news_date',
        label: 'Date',
      }
      : {
        value: 'date',
        label: 'Date',
      };

  const [selectedFilter, setSelectedFilter] = useState(defaultFilter);
  const [statusOptions, setStatusOptions] = useState([]);
  const [authorOptions, setAuthorOptions] = useState([]);
  const [roleOptions, setRoleOptions] = useState([]);
  const [pageNumber, setPageNumber] = useState([]);
  const [newsStatusOptions, setNewsStatusOptions] = useState([]);

  const selectedFilterChips = useSelector(
    (state) => state.filters.selectedFilterChips
  );

  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const dispatch = useDispatch();

  const getFilterOptions = () => {
    if (selectedItem === 'media') {
      return MEDIA_FILTERS_OPTIONS;
    } else if (selectedItem === 'stories') {
      return STORIES_FILTERS_OPTIONS;
    } else if (selectedItem === 'news') {
      return NEWS_FILTERS_OPTIONS;
    }
    return DEFAULT_FILTERS_OPTIONS;
  };

  const filterOptions = getFilterOptions();

  const fetchStatusOptions = useCallback(async () => {
    if (selectedItem === 'stories') {
      setStatusOptions(dropdownData?.statuses);
    } else if (selectedItem === 'media') {
      setStatusOptions(dropdownData?.mediaStatuses);
    } else if (selectedItem === 'news') {
      setStatusOptions(newsStatusOptions);
    }
  }, [selectedItem, dropdownData?.statuses, dropdownData?.mediaStatuses, newsStatusOptions]);

  const fetchNewsStatusOptions = useCallback(async () => {
    try {
      const response = await getApiCall(endPoints.news.getNewsStatus);
      setNewsStatusOptions(response?.data);
    } catch (error) {
      console.error('Error fetching news status options:', error);
    }
  }, []);

  const fetchRoleOptions = useCallback(async () => {
    try {
      const response = await getApiCall(endPoints.admin.getRoles);
      setRoleOptions(response?.data);
    } catch (error) {
      console.error('Error fetching role options:', error);
    }
  }, []);

  const fetchAuthorOptions = useCallback(async () => {
    try {
      const response = await getApiCall(endPoints.storiesPrepare.allowedAuthors);
      setAuthorOptions(response?.data);
    } catch (error) {
      console.error('Error fetching author options:', error);
    }
  }, []);

  useEffect(() => {
    if (dropdownData?.statuses?.length === 0) {
      dispatch(fetchDropdownData());
    } else {
      fetchStatusOptions();
      setPageNumber(dropdownData?.pageNumbers);
    }
  }, [
    dropdownData?.statuses?.length,
    dropdownData?.pageNumbers,
    selectedItem,
    dispatch,
    newsStatusOptions,
    fetchStatusOptions,
  ]);

  useEffect(() => {
    if (dropdownData?.authors.length === 0) {
      fetchAuthorOptions();
      // setAuthorOptions(dropdownData?.authors)sdf;
    }
    if (roleOptions.length === 0) {
      fetchRoleOptions();
      fetchNewsStatusOptions();
    }
    // else {


    // }
  }, [roleOptions.length, dropdownData?.authors.length]);


  const handleDeleteChip = (chip) => {
    console.log(chip, selectedItem, "chip xxxx");
    console.log(formData, "formData xxxx");

    // Get all related chip types for this component
    const relatedChipTypes = getRelatedChipTypes(chip.type);

    // Find all chips that belong to the same component
    const relatedChips = selectedFilterChips.filter(existingChip =>
      existingChip.category === selectedItem &&
      relatedChipTypes.includes(existingChip.type)
    );

    // Get IDs of all related chips to remove
    const chipIdsToRemove = relatedChips.map(relatedChip => relatedChip.id);

    // Remove all related chips at once
    if (chipIdsToRemove.length > 0) {
      dispatch(removeMultipleFilterChips(chipIdsToRemove));
    }

    // Reset all related filter types
    relatedChipTypes.forEach(chipType => {
      dispatch(resetFilter(selectedItem, chipType));
    });

    // Clean up formData based on all related chip types
    const updatedFormData = { ...formData };

    // Get field names to remove based on all related chip types
    const getFieldNamesToRemove = (chipType) => {
      return fieldMappings[chipType] || [];
    };

    // Collect all field names to remove from all related chip types
    const allFieldNamesToRemove = relatedChipTypes.reduce((acc, chipType) => {
      const fieldNames = getFieldNamesToRemove(chipType);
      return [...acc, ...fieldNames];
    }, []);

    // Remove duplicates
    const uniqueFieldNamesToRemove = [...new Set(allFieldNamesToRemove)];

    // Remove properties that match the field names from formData
    if (updatedFormData.properties && Array.isArray(updatedFormData.properties)) {
      updatedFormData.properties = updatedFormData.properties.filter(property =>
        !uniqueFieldNamesToRemove.includes(property.fp_field_name)
      );
    }

    // Get deleted properties list from DeleteProperties function for all related chip types
    const allDeletedProperties = relatedChipTypes.reduce((acc, chipType) => {
      const deletedProps = DeleteProperties(chipType, selectedItem);
      return [...acc, ...deletedProps];
    }, []);

    // Remove duplicates
    const uniqueDeletedProperties = [...new Set(allDeletedProperties)];

    // Accumulate with existing deleted_properties instead of overwriting
    const existingDeletedProperties = updatedFormData.deleted_properties || [];
    const combinedDeletedProperties = [...existingDeletedProperties, ...uniqueDeletedProperties];
    const finalDeletedProperties = [...new Set(combinedDeletedProperties)];

    // Add deleted_properties to form data
    updatedFormData.deleted_properties = finalDeletedProperties;

    // Update formData with cleaned up version
    setFormData(updatedFormData);
  };

  // Function to remove fields from deleted_properties when they are re-added
  const removeFromDeletedProperties = useCallback((chipType, category) => {
    // Get the fields that would be deleted for this chip type
    const fieldsToRemoveFromDeleted = DeletePropertiesV2(chipType, category);

    // Update formData to remove these fields from deleted_properties
    if (formData.deleted_properties && Array.isArray(formData.deleted_properties)) {
      const updatedDeletedProperties = formData.deleted_properties.filter(
        field => !fieldsToRemoveFromDeleted.includes(field)
      );

      setFormData({
        ...formData,
        deleted_properties: updatedDeletedProperties
      });
    }
  }, [formData, setFormData]);

  // Monitor selectedFilterChips changes to remove fields from deleted_properties when re-added
  useEffect(() => {
    const currentChips = selectedFilterChips.filter(chip => chip.category === selectedItem);
    // Get all chip types that are currently active
    const activeChipTypes = currentChips.map(chip => chip.type);
    // Remove any fields from deleted_properties that correspond to active chips
    activeChipTypes.forEach(chipType => {
      removeFromDeletedProperties(chipType, selectedItem);
    });
  }, [selectedFilterChips, selectedItem]);

  const renderFilterContent = () => {
    switch (selectedFilter.value) {
      case 'date':
        return (
          <DateSelection
            selectedItem={selectedItem}
            filterCategory={selectedItem}
            filterType="date"
            selectedData={selectedData}
          />
        );
      case 'content':
        return (
          <ArticleSelection
            selectedItem={selectedItem}
            filterCategory={selectedItem}
            filterType="content"
          />
        );
      case 'publication_section':
        return (
          <PublicationSelection
            publications={dropdownData?.channels}
            sections={dropdownData?.sections}
            filterCategory={selectedItem}
            filterType="publication_section"
          />
        );
      case 'media_title':
        return (
          <MediaTitileSelection
            filterCategory={selectedItem}
            filterType="media_title"
          />
        );
      case 'status':
        return (
          <StatusSelection
            statusOptions={statusOptions}
            filterCategory={selectedItem}
            filterType="status"
          />
        );
      case 'article_author':
        return (
          <AuthorSelection
            authorOptions={authorOptions}
            roleOptions={roleOptions}
            filterCategory={selectedItem}
            filterType="article_author"
          />
        );
      case 'assigned_to':
        return (
          <AssignedSelection
            roleOptions={roleOptions}
            filterCategory={selectedItem}
            filterType="assigned_to"
          />
        );
      case 'language':
        return (
          <LanguageSelection
            filterCategory={selectedItem}
            filterType="language"
          />
        );
      case 'story_flag':
        return (
          <FlagSelection
            filterCategory={selectedItem}
            filterType="story_flag"
          />
        );
      case 'groups':
        return (
          <GroupsSelection filterCategory={selectedItem} filterType="groups" />
        );
      case 'checkin_checkout':
        return (
          <CheckinSelection
            roleOptions={roleOptions}
            filterCategory={selectedItem}
            filterType="checkin_checkout"
          />
        );
      case 'page_numbers':
        return (
          <PageNumberSelection
            pageNumberOptions={pageNumber}
            filterCategory={selectedItem}
            filterType="page_numbers"
          />
        );
      case 'owner_upload':
        return (
          <OwnerUploadSelection
            filterCategory={selectedItem}
            filterType="owner_upload"
          />
        );
      case 'caption':
        return (
          <CaptionSelection
            filterCategory={selectedItem}
            filterType="caption"
          />
        );
      case 'category':
        return (
          <CategorySelection
            filterCategory={selectedItem}
            filterType="category"
          />
        );
      case 'news_date':
        return (
          <NewsDateSelection
            filterCategory={selectedItem}
            filterType="news_date"
          />
        );
      case 'view_type':
        return (
          <ViewTypeSelection
            filterCategory={selectedItem}
            filterType="view_type"
          />
        );
      case 'provider':
        return (
          <ProviderSelection
            filterCategory={selectedItem}
            filterType="provider"
          />
        );
      case 'article_content':
        return (
          <ArticleContentSelection
            filterCategory={selectedItem}
            filterType="article_content"
          />
        );
      case 'priority':
        return (
          <PrioritySelection
            filterCategory={selectedItem}
            filterType="priority"
          />
        );
      case 'filter_display':
        return (
          <FilterDisplaySelection
            filterCategory={selectedItem}
            filterType="filter_display"
          />
        );
      case 'text_condition':
        return (
          <TextConditionSelection
            filterCategory={selectedItem}
            filterType="text_condition"
          />
        );
      case 'words_count':
        return (
          <WordsCountSelection
            filterCategory={selectedItem}
            filterType="words_count"
          />
        );
      case 'color_identifier':
        return (
          <ColorIdentifierSelection
            filterCategory={selectedItem}
            filterType="color_identifier"
          />
        );
      default:
        return null;
    }
  };

  const handleFilterChange = (e) => {
    setSelectedFilter(e.target.value);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* Display selected filter chips */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        {selectedFilterChips
          .filter((chip) => chip.category === selectedItem)
          .map((chip) => (
            <Chip
              key={chip.id}
              label={chip.label}
              variant="outlined"
              onDelete={() => handleDeleteChip(chip)}
            />
          ))}
      </Box>

      <Box>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={2}
        >
          Filter
        </Typography>
        <UiComponents.CustomSelect
          size="large"
          options={filterOptions}
          value={selectedFilter}
          onChange={handleFilterChange}
        />
      </Box>
      {renderFilterContent()}
    </Box>
  );
};

FilterStartEndContent.propTypes = {
  selectedItem: PropTypes.string.isRequired,
  selectedData: PropTypes.object,
  formData: PropTypes.object,
  setFormData: PropTypes.func,
};

export default FilterStartEndContent;
