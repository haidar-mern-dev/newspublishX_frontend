import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { endPoints } from '../../../../../api/endpoints';
import { getApiCallSafe } from '../../../../../api/methods';
import {
  setFilterValue,
  addFilterChip,
  resetFilter,
} from '../../../../../store/actions/filtersActions';
import palette from '../../../../../theme/palette';
import { ADDITIONAL_PUBLICATION_OPTIONS } from '../../../../../utils/constants';
import * as UiComponents from '../../../../ui';

function PublicationSelection({
  publications,
  sections,
  filterCategory,
  filterType,
}) {
  const dispatch = useDispatch();
  const isInitialLoad = useRef(false);

  const filterValue = useSelector(
    (state) =>
      state.filters.filterValues[filterCategory]?.[filterType] || {
        selectedPublication: '',
        selectedSection: '',
      }
  );

  const combinedPublicationOptions = [
    ...ADDITIONAL_PUBLICATION_OPTIONS,
    ...publications.map((publication) => ({
      value: publication?.PUB_ID,
      label: publication?.PUB_NAME,
    })),
  ];

  const [selectionOptions, setSelectionOptions] = useState(sections.map((section) => ({
    value: section?.SEC_ID,
    label: section?.SEC_NAME,
  })));

  const findPublication = combinedPublicationOptions?.find(
    (publication) =>
      publication.value === filterValue.selectedPublication?.value
  );

  const [selectedSection, setSelectedSection] = useState([]);

  const [selectedPublication, setSelectedPublication] = useState(
    findPublication || ''
  );

  useEffect(() => {
    if (filterValue) {
      setSelectedPublication(filterValue.selectedPublication || '');

      const findSection = sections
        ?.filter((section) =>
          filterValue?.selectedSection?.value?.includes(String(section?.SEC_ID))
        )
        .map((section) => ({
          value: section?.SEC_ID,
          label: section?.SEC_NAME,
        }));
      setSelectedSection(findSection || []);
      const newValue = {
        selectedPublication: filterValue.selectedPublication || '',
        selectedSection: findSection || [],
      };
      let pubLabel = '';
      const pubOption = combinedPublicationOptions.find(
        (p) =>
          p.value ===
          filterValue?.selectedPublication?.value
      );
      pubLabel = pubOption ? pubOption.label : null;
      if (pubLabel)

        dispatch(
          addFilterChip({
            id: `${filterCategory}-${filterType}-pub-${uuidv4()}`,
            category: filterCategory,
            type: filterType,
            label: `${pubLabel ? `Publication: ${pubLabel}` : 'Publication'}`,
            value: newValue,
          })
        );
      if (findSection.length > 0)
        dispatch(
          addFilterChip({
            id: `${filterCategory}-${filterType}-sec-${uuidv4()}`,
            category: filterCategory,
            type: `${filterType}-sec`,
            label: `Sections (Publication): ${findSection.map(s => s.label).join(', ')}`,
            value: newValue,
          })
        );
    }
  }, []);

  // Update Redux state
  const updateReduxState = (
    newPub = selectedPublication,
    newSection = selectedSection
  ) => {
    const newValue = {
      selectedPublication: newPub,
      selectedSection: newSection,
    };
    let pubLabel = '';

    dispatch(setFilterValue(filterCategory, filterType, newValue));
    if (newPub) {
      const pubOption = combinedPublicationOptions.find(
        (p) => p.value === (typeof newPub === 'object' ? newPub.value : newPub)
      );
      pubLabel = pubOption ? pubOption.label : 'Unknown Publication';

      dispatch(
        addFilterChip({
          id: `${filterCategory}-${filterType}-pub-${uuidv4()}`,
          category: filterCategory,
          type: filterType,
          label: `${pubLabel ? `Publication: ${pubLabel}` : 'Publication'}`,
          value: newValue,
        })
      );
    }

    // Handle multiple sections
    if (newSection && Array.isArray(newSection) && newSection.length > 0) {
      const sectionLabels = newSection.map((section) => {
        const sectionOption = selectionOptions.find(
          (s) =>
            s.value === (typeof section === 'object' ? section.value : section)
        );
        return sectionOption ? sectionOption.label : 'Unknown Section';
      });

      dispatch(
        addFilterChip({
          id: `${filterCategory}-${filterType}-sec-${uuidv4()}`,
          category: filterCategory,
          type: `${filterType}-sec`,
          label: `Sections (Publication): ${sectionLabels.join(', ')}`,
          value: newValue,
        })
      );
    } else {
      dispatch(resetFilter("stories", "publication_section-sec"));
    }
  };

  const handlePublicationChange = (e) => {
    const newPublication = e.target.value;
    isInitialLoad.current = true;
    setSelectedPublication(newPublication);
    updateReduxState(newPublication, selectedSection);
  };

  const handleSectionChange = (e) => {
    const newSection = e.target.value;
    setSelectedSection(newSection);
    updateReduxState(selectedPublication, newSection);
  };

  const fetchSections = async (shouldResetSections = true) => {
    // Check if selectedPublication is from ADDITIONAL_PUBLICATION_OPTIONS
    const isAdditionalOption = ADDITIONAL_PUBLICATION_OPTIONS.some(
      option => option.value === selectedPublication.value
    );
    
    const response = await getApiCallSafe(
      endPoints.stories.getSection,
      { channel_id: isAdditionalOption ? [] : [selectedPublication.value] }
    );
    if (response.success) {
      // Only reset sections if it's not the initial load or if explicitly requested
      if (shouldResetSections) {
        setSelectionOptions(response.data.map((section) => ({
          value: section?.SEC_ID,
          label: section?.SEC_NAME,
        })));
        setSelectedSection([]);
        updateReduxState(selectedPublication, []);
        dispatch(resetFilter("stories", "publication_section-sec"));
      }
    } else {
      toast.error('Something went wrong while fetching sections');
    }
  };

  useEffect(() => {
    if (selectedPublication) {
      // Don't reset sections during initial load when editing
      const shouldResetSections = isInitialLoad.current;
      fetchSections(shouldResetSections);
    }
  }, [selectedPublication]);

  return (
    <>
      <Box>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={2}
        >
          Publication
        </Typography>
        <UiComponents.CustomSelect
          size="large"
          options={combinedPublicationOptions}
          value={selectedPublication}
          onChange={handlePublicationChange}
        />
      </Box>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="body1"
          fontWeight={700}
          sx={{ color: palette.variables.greyishBlue }}
          mb={2}
        >
          Section
        </Typography>

        <UiComponents.CustomSelect
          size="large"
          options={selectionOptions}
          value={selectedSection}
          placeholder="Select"
          onChange={handleSectionChange}
          isMultiple={true}
        />
      </Box>
    </>
  );
}

PublicationSelection.propTypes = {
  publications: PropTypes.array.isRequired,
  sections: PropTypes.array.isRequired,
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default PublicationSelection;