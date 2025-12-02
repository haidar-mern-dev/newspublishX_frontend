import { Box } from '@mui/material';
import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { postponeStory } from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';

const PublishPostponeModal = ({
  open,
  onClose,
  selectedStoryIds,
  onConfirm = () => {},
}) => {
  const dispatch = useDispatch();
  const { handleApiError, showSuccess, showError } = useError();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);

  const [action, setAction] = useState('publish');
  const [postponeDate, setPostponeDate] = useState(dayjs().add(1, 'day'));
  const [postponeStatus, setPostponeStatus] = useState('');
  const [usedForPage, setUsedForPage] = useState('');
  const [storyFlag, setStoryFlag] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch dropdown data if not already loaded
  useEffect(() => {
    if (dropdownData.channels.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);

  const handleReset = () => {
    setAction('publish');
    setPostponeDate(dayjs().add(1, 'day'));
    setUsedForPage();
  };

  const handleSubmit = async () => {
    if (!selectedStoryIds || selectedStoryIds.length === 0) {
      showError('No stories selected');
      return;
    }

    if (action === 'postpone' && !postponeDate) {
      showError('Please select a postpone date');
      return;
    }

    setLoading(true);

    const payload = {
      postpone_to: new Date(postponeDate).toISOString(),
      used_for_page: usedForPage.value,
      status_id: postponeStatus.value,
      story_flag: storyFlag.value,
      story_ids: selectedStoryIds,
    };

    const response = await postponeStory(payload, handleApiError);
    if (response?.success) {
      showSuccess(`Stories ${action}ed successfully`);
      onConfirm();
      handleClose();
    }
    setLoading(false);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const handlePublishDateChange = (e) => {
    const date = e.target.value;
    setPostponeDate(date);
  };

  const handleUsedForPageChange = (e) => {
    const value = e.target.value;
    setUsedForPage(value);
  };

  const handleStatusChange = (e) => {
    const value = e.target.value;
    setPostponeStatus(value);
  };

  const handleStoryFlagChange = (e) => {
    const value = e.target.value;
    setStoryFlag(value);
  };

  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title="Publish/Postpone Stories"
      size={{ maxWidth: '450px' }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <UiComponents.CustomDatePicker
          label="Postpone Until"
          value={postponeDate}
          onChange={handlePublishDateChange}
          minDate={dayjs()}
        />

        <UiComponents.CustomSelect
          label="Used For Page"
          value={usedForPage}
          onChange={handleUsedForPageChange}
          options={
            dropdownData.pageNumbers?.map((page) => ({
              value: page.value,
              label: page.title,
            })) || []
          }
        />

        <UiComponents.CustomSelect
          label="Status"
          value={postponeStatus}
          onChange={handleStatusChange}
          options={
            dropdownData.statuses?.map((status) => ({
              value: status.STA_ID,
              label: status.STA_NAME,
            })) || []
          }
        />

        <UiComponents.CustomSelect
          label="Story Flag"
          value={storyFlag}
          onChange={handleStoryFlagChange}
          options={
            dropdownData.storyFlag?.map((flag) => ({
              value: flag.af_id,
              label: flag.af_value,
            })) || []
          }
        />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
        <UiComponents.CustomButton
          label="Publish"
          onClick={handleSubmit}
          loading={loading}
          type="submit"
        >
          Publish / Postpone
        </UiComponents.CustomButton>
      </Box>
    </ReusableModal>
  );
};

PublishPostponeModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  selectedStoryIds: PropTypes.array.isRequired,
  onConfirm: PropTypes.func,
};

export default PublishPostponeModal;
