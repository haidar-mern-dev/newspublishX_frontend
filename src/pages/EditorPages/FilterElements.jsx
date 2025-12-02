import React, { useEffect, useReducer, useState } from 'react';

import 'assets/scss/Form.scss';
import 'assets/scss/StoryDetails.scss';
import 'assets/scss/digitalBuilder/EditWidget.scss';
import 'assets/scss/digitalBuilder/MenuList.scss';
import 'assets/scss/digitalBuilder/SectionSelector.scss';
import { useSelector } from 'react-redux';

import {
  getAuthors,
  getMenu,
  getRelatedSections,
  getRelatedSubsections,
  getSubSection,
  getSubsectionChild,
} from '../../api/digitalBuilder';
import FilterUI from '../../components/digitalBuilder/FilterUI';
import {
  fetchDropdownData,
  searchInOPtions,
  sortByOPtions,
  titleRadioOptions,
} from '../../utils/dropdownUtils';
import { defaultFieldVisibility } from '../../utils/filterDefaults';
import {
  dropdownDataReducer,
  getFieldVisibility,
} from '../../utils/filterVisibility';
import PropTypes from 'prop-types';

import styles from './EditWidget.module.scss';

const FilterElements = ({ selectedType, values, onFilterChange }) => {
  const [dropdownData, dispatch] = useReducer(dropdownDataReducer, {
    section: [],
    menu: [],
    latestNews: [],
  });
  const [selectedSubsection, setSelectedSubsection] = useState([]);
  const [subsectionOptions, setSubsectionOptions] = useState([]);
  const [selectedSections, setSelectedSections] = useState([]);
  const [selectedSubsections, setSelectedSubsections] = useState([]);
  const [selectedChildSubsection, setSelectedChildSubsection] = useState([]);
  const [childSubsectionOptions, setChildSubsectionOptions] = useState([]);
  const [multiSelectSbusectionOptions, setMultiSelectSbusectionOptions] =
    useState([]);

  const [fieldVisibility, setFieldVisibility] = useState(
    defaultFieldVisibility
  );
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  useEffect(() => {
    setFieldVisibility({
      ...defaultFieldVisibility,
      ...getFieldVisibility(selectedType),
    });
  }, [selectedType]);

  //Fetch data in base of required dropdown
  const fetchRequiredData = async () => {
    try {
      if (fieldVisibility.section) {
        const section = await fetchDropdownData('section', getRelatedSections, {
          channel_id: activeChannelId,
        });
        const mappedSections = section.map((item) => ({
          value: item.SEC_ID,
          label: item.SEC_NAME,
        }));
        dispatch({ type: 'section', payload: mappedSections });
      }
      if (fieldVisibility.article_author) {
        const article_author = await fetchDropdownData(
          'article_author',
          getAuthors,
          { channel_id: activeChannelId }
        );
        const mappedArticalAuthors = article_author.map((item) => ({
          value: item.a_id,
          label: item.name,
        }));
        dispatch({ type: 'article_author', payload: mappedArticalAuthors });
      }
      if (fieldVisibility.menu_id) {
        const menu_id = await fetchDropdownData('menu_id', getMenu, {
          channel_id: activeChannelId,
        });
        const mappedMenu = menu_id.map((item) => ({
          value: item.m_id,
          label: item.m_name,
        }));
        dispatch({ type: 'menu', payload: mappedMenu });
      }
    } catch (error) {
      console.error('Error fetching dropdown data:', error);
    }
  };
  useEffect(() => {
    fetchRequiredData();
  }, [fieldVisibility]);

  useEffect(() => {
    if (values?.moreSection?.value) {
      const fetchSubsections = async () => {
        try {
          const subsections = await getSubSection({
            section_id: values.moreSection.value,
          });

          if (subsections.success) {
            const mappedSubsections = subsections.data.map((item) => ({
              value: item.subs_id,
              label: item.subs_name,
              ...item,
            }));

            setSubsectionOptions(mappedSubsections);
          }
        } catch (error) {
          console.error('Error fetching subsections:', error);
        }
      };

      fetchSubsections();
    }
  }, [values.moreSection]);

  useEffect(() => {
    if (values.moreSubsection) {
      const fetchChildSubsectionsForSelectedSubsections = async () => {
        try {
          const childSubsections = await getSubsectionChild({
            channel_id: activeChannelId,
            parent_ids: [values.moreSubsection.subs_id],
          });
          if (childSubsections.success) {
            const mappedChildSubsections = childSubsections.data.map(
              (item) => ({
                value: item.subs_id,
                label: item.subs_name,
                subsectionId: item.section_id,
                ...item,
              })
            );
            setChildSubsectionOptions(mappedChildSubsections);
          }
        } catch (error) {
          console.error('Error fetching child subsections:', error);
        }
      };

      fetchChildSubsectionsForSelectedSubsections();
    }
  }, [values.moreSubsection]);

  const handleSectionSelection = async (selectedIds) => {
    onFilterChange('section', selectedIds);

    if (selectedIds && selectedIds.length > 0) {
      try {
        const subsectionsResponse = await getRelatedSubsections({
          section_ids: selectedIds,
          channel_id: activeChannelId,
        });
        if (subsectionsResponse.success) {
          const subsectionsData = subsectionsResponse.data.map((item) => ({
            value: item.subs_id,
            label: item.subs_name,
          }));

          setMultiSelectSbusectionOptions(subsectionsData);
        }
      } catch (error) {
        console.error('Error fetching subsections:', error);
      }
    } else {
      setMultiSelectSbusectionOptions([]);
    }
  };
  const handleAuthorSelection = (selectedIds) => {
    onFilterChange('articleAuthor', selectedIds);
  };
  const handleSubsectionSelection = (selectedIds) => {
    onFilterChange('subSection', selectedIds);
  };
  const handleAccessControlSection = (selectedIds) => {
    onFilterChange('accessControlSection', selectedIds);
  };

  return (
    <FilterUI
      fieldVisibility={fieldVisibility}
      selectedChildSubsection={selectedChildSubsection}
      selectedSubsection={selectedSubsection}
      selectedAuthor={values.articleAuthor}
      multiSelectSbusectionOptions={multiSelectSbusectionOptions}
      handleAuthorSelection={handleAuthorSelection}
      handleSectionSelection={handleSectionSelection}
      handleSubsectionSelection={handleSubsectionSelection}
      subsectionOptions={subsectionOptions}
      handleAccessControlSection={handleAccessControlSection}
      styles={styles}
      dropdownData={dropdownData}
      sortByOPtions={sortByOPtions}
      searchInOPtions={searchInOPtions}
      titleRadioOptions={titleRadioOptions}
      values={values}
      onFilterChange={onFilterChange}
      childSubsectionOptions={childSubsectionOptions}
    />
  );
};

FilterElements.propTypes = {
  selectedType: PropTypes.string.isRequired,
  values: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default FilterElements;
