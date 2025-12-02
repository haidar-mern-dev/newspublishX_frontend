import { Box, Typography, List, ListItem, ListItemText, Divider } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { mergeStories } from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import ReusableModal from '../common/ReusableModal';
import { CustomButton, CustomInput } from '../ui';
import * as UiComponents from '../ui';

const MergeStoriesModal = ({
  open,
  onClose,
  selectedStoryIds,
  onConfirm = () => {},
}) => {
  const dispatch = useDispatch();
  const { handleApiError, showSuccess, showError } = useError();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  
  const [mergedTitle, setMergedTitle] = useState('');
  const [selectedChannel, setSelectedChannel] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [mergedStoriesStatus, setMergedStoriesStatus] = useState('');
  const [keepOldImages, setKeepOldImages] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch dropdown data if not already loaded
  useEffect(() => {
    if (dropdownData.channels.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);

  const handleReset = () => {
    setMergedTitle('');
    setSelectedChannel('');
    setSelectedSection('');
    setSelectedStatus('');
    setMergedStoriesStatus('');
    setKeepOldImages(false);
  };

  const handleChannelChange = (e) => {
    setSelectedChannel(e.target.value);
  };

  const handleSectionChange = (e) => {
    setSelectedSection(e.target.value);
  };

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
  };

  const handleMergedStatusChange = (e) => {
    setMergedStoriesStatus(e.target.value);
  };

  const handleKeepImagesChange = (e) => {
    setKeepOldImages(e.target.checked);
  };

  const handleSubmit = async () => {
    if (!selectedStoryIds || selectedStoryIds.length < 2) {
      showError('Please select at least 2 stories to merge');
      return;
    }

    if (!selectedChannel) {
      showError('Please select a channel');
      return;
    }

    if (!selectedSection) {
      showError('Please select a section');
      return;
    }

    if (!selectedStatus) {
      showError('Please select a status');
      return;
    }

    if (!mergedStoriesStatus) {
      showError('Please select merged stories status');
      return;
    }

    setLoading(true);
    
    const payload = {
      story_ids: selectedStoryIds,
      channel_id: selectedChannel.value,
      section_id: selectedSection.value,
      status: selectedStatus.value,
      merged_stories_status: mergedStoriesStatus.value,
      Keep_old_images_linked: keepOldImages,
    };

    const response = await mergeStories(payload, handleApiError);
    
    if (response?.success) {
      showSuccess(`${selectedStoryIds.length} stories merged successfully`);
      handleClose();
      onConfirm();
    }
    
    setLoading(false);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title="Merge Stories"
      size={{ maxWidth: '500px' }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="body" color="text.secondary">
          Total stories to merge: {selectedStoryIds?.length || 0}
        </Typography>

        <UiComponents.CustomSelect
          label="Channel"
          value={selectedChannel}
          onChange={handleChannelChange}
          options={
            dropdownData.channels?.map((channel) => ({
              value: channel.PUB_ID,
              label: channel.PUB_NAME,
            })) || []
          }
          fullWidth
        />

        <UiComponents.CustomSelect
          label="Section"
          value={selectedSection}
          onChange={handleSectionChange}
          options={
            dropdownData.sections?.map((section) => ({
              value: section.SEC_ID,
              label: section.SEC_NAME,
            })) || []
          }
          fullWidth
        />

        <UiComponents.CustomSelect
          label="Status"
          value={selectedStatus}
          onChange={handleStatusChange}
          options={
            dropdownData.statuses?.map((status) => ({
              value: status.STA_ID,
              label: status.STA_NAME,
            })) || []
          }
          fullWidth
        />

        <UiComponents.CustomSelect
          label="Merged Stories Status"
          value={mergedStoriesStatus}
          onChange={handleMergedStatusChange}
          options={
            dropdownData.statuses?.map((status) => ({
              value: status.STA_ID,
              label: status.STA_NAME,
            })) || []
          }
          fullWidth
        />

        <UiComponents.CustomCheckbox
          label="Keep old images linked"
          checked={keepOldImages}
          onChange={handleKeepImagesChange}
        />

        <Box
          sx={{
            bgcolor: 'warning.light',
            p: 2,
            borderRadius: 1,
            border: '1px solid',
            borderColor: 'warning.main',
          }}
        >
          <Typography variant="body2" color="warning.dark">
            <strong>Warning:</strong> Merging stories will combine all selected
            stories into one new story. The original stories will be archived
            after successful merge. This action cannot be undone.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 1,
            mt: 2,
          }}
        >

          <Box sx={{ display: 'flex', gap: 1 }}>
            <CustomButton
              variant="outlined"
              onClick={handleReset}
              disabled={loading}
              color="error"
            >
              Reset
            </CustomButton>

            <CustomButton
              variant="contained"
              onClick={handleSubmit}
              disabled={
                loading || 
                !selectedChannel ||
                !selectedSection ||
                !selectedStatus ||
                !mergedStoriesStatus
              }
              color="warning"
            >
              {loading ? 'Merging...' : 'Merge Stories'}
            </CustomButton>
          </Box>
        </Box>
      </Box>
    </ReusableModal>
  );
};

MergeStoriesModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  selectedStoryIds: PropTypes.array.isRequired,
  onConfirm: PropTypes.func,
};

export default MergeStoriesModal; 