import {
  Box,
  Button,
  CircularProgress,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useState, memo } from 'react';
import { getSection, getSubSection, updateStory } from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import ReusableModal from '../common/ReusableModal';
import { CustomSelect } from '../ui';

const SectionChangeModal = ({
  open,
  onClose,
  storyId,
  currentSectionId,
  currentSubSectionId,
  onSectionChange,
  forceSilentRefresh,
}) => {
  const { showError } = useError();
  const [sections, setSections] = useState([]);
  const [subsections, setSubsections] = useState([]);
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedSubSection, setSelectedSubSection] = useState('');
  const [loading, setLoading] = useState(false);
  const [sectionsLoading, setSectionsLoading] = useState(false);
  const [subsectionsLoading, setSubsectionsLoading] = useState(false);

  const fetchSections = useCallback(async () => {
    setSectionsLoading(true);
    try {
      const response = await getSection();
      if (response?.success) {
        setSections(response.data || []);
      } else {
        showError('Failed to fetch sections');
      }
    } catch (error) {
      console.error('Error fetching sections:', error);
      showError('Error fetching sections');
    } finally {
      setSectionsLoading(false);
    }
  }, [showError]);

  const fetchSubsections = useCallback(async (sectionId) => {
    setSubsectionsLoading(true);
    try {
      const response = await getSubSection({ section_id: sectionId?.value });

      if (response?.success) {
        const subsectionsData = response.data || [];

        setSubsections(subsectionsData);
        setSelectedSubSection('');
      } else {

        showError('Failed to fetch subsections');
        setSubsections([]);
      }
    } catch (error) {
      console.error('Error fetching subsections:', error);
      showError('Error fetching subsections');
      setSubsections([]);
    } finally {
      setSubsectionsLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    const currentSelecetedSection = sections.find(section => section.SEC_ID == currentSectionId);
    if (open) {
      setSelectedSection(currentSelecetedSection || '');
      setSelectedSubSection(currentSubSectionId || '');
      fetchSections();
    }
  }, [open, currentSectionId, currentSubSectionId, fetchSections]);

  useEffect(() => {
    if (selectedSection && selectedSection !== currentSectionId) {

      if (selectedSection) {
        fetchSubsections(selectedSection);
      }
    } else if (selectedSection === currentSectionId) {
      setSubsections([]);
      setSelectedSubSection(currentSubSectionId || '');
    } else {
      setSubsections([]);
      setSelectedSubSection('');
    }
  }, [selectedSection, currentSectionId, currentSubSectionId, fetchSubsections]);

  const handleSectionChange = (event) => {
    const selectedValue = event.target.value;
    setSelectedSection(selectedValue);
  };

  const handleSubSectionChange = (event) => {
    const selectedValue = event.target.value;
    setSelectedSubSection(selectedValue);
  };

  const handleSubmit = async () => {
    if (!selectedSection) {
      showError('Please select a section');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        story_id: storyId,
        section_id: selectedSection?.value,
        ...(selectedSubSection && { subsection_id: selectedSubSection?.value }),
      };

      const response = await updateStory(payload);
      if (response?.success) {
        onSectionChange({
          section: sections.find(s => s.SEC_ID === selectedSection),
          subsection: subsections.find(s => s.SUB_SEC_ID === selectedSubSection),
        });
        
        // Trigger silent refresh to update stories list
        if (forceSilentRefresh && typeof forceSilentRefresh === 'function') {
          forceSilentRefresh();
        }
        
        onClose();
      } else {
        showError(response?.message || 'Failed to update story section');
      }
    } catch (error) {
      console.error('Error updating story section:', error);
      showError('Error updating story section');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSelectedSection(currentSectionId || '');
    setSelectedSubSection(currentSubSectionId || '');
    setSubsections([]);
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title="Change Section"
      size={480}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
        {/* Section Dropdown */}
        <CustomSelect
          label="Section"
          value={selectedSection}
          onChange={handleSectionChange}
          disabled={sectionsLoading}
          loading={sectionsLoading}
          options={sections.map((section) => ({
            value: section.SEC_ID,
            label: section.SEC_NAME,
          }))}
          placeholder="Select a section"
          required
        />

        {selectedSection && subsections.length > 0 && (
          <CustomSelect
            label="Subsection"
            value={selectedSubSection}
            onChange={handleSubSectionChange}
            disabled={subsectionsLoading}
            loading={subsectionsLoading}
            options={[
              ...subsections.map((subsection) => ({
                value: subsection.subs_id,
                label: subsection.subs_name,
              })),
            ]}
            placeholder="Select a subsection"
          />
        )}


        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
          <Button onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={loading || !selectedSection}
            startIcon={loading && <CircularProgress size={16} />}
          >
            {loading ? 'Updating...' : 'Update Section'}
          </Button>
        </Box>
      </Box>
    </ReusableModal>
  );
};

SectionChangeModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  storyId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  currentSectionId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  currentSubSectionId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onSectionChange: PropTypes.func.isRequired,
  forceSilentRefresh: PropTypes.func,
};

const MemoizedSectionChangeModal = memo(SectionChangeModal, (prevProps, nextProps) => {
  // Only re-render if these specific props change
  return (
    prevProps.open === nextProps.open &&
    prevProps.storyId === nextProps.storyId &&
    prevProps.currentSectionId === nextProps.currentSectionId &&
    prevProps.currentSubSectionId === nextProps.currentSubSectionId &&
    prevProps.onClose === nextProps.onClose &&
    prevProps.onSectionChange === nextProps.onSectionChange
  );
});

export default MemoizedSectionChangeModal;
