import { Box, Container } from '@mui/material';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import {
  CustomButton,
  CustomCheckbox,
  CustomDatePicker,
  CustomTextarea,
} from '../../ui';
import { updateBroadcastMessage } from '../../../api/admin';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Broadcast Message', to: PATHS.BROADCAST_MESSAGE },
];

const BroadcastMessage = () => {
  const [formData, setFormData] = useState({
    activateBroadcastMessage: false,
    startDate: null,
    endDate: null,
    broadcastText: '',
  });

  const handleFieldChange = (event) => {
    const { name, value, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'activateBroadcastMessage' ? checked : value,
    }));
  };

  const getMessage = async () => {
    try {
      const { data, success } = await getBroadcastMessage();
      if (success) {
        setFormData({
          activateBroadcastMessage: Boolean(data?.broadcast_message_activate),
          startDate: dayjs(data?.broadcast_message_start_date),
          endDate: dayjs(data?.broadcast_message_end_date),
          broadcastText: data?.broadcast_message_text || '',
        });
      }
    } catch (error) {
      console.error('Error fetching broadcast message:', error);
    }
  };

  useEffect(() => {
    getMessage();
  }, []);

  const handleDateChange = (e, name) => {
    const date = e.target.value;
    setFormData((prev) => ({
      ...prev,
      [name]: date,
    }));
  };

  const handleUpdateSave = async () => {
    const payload = {
      activate: formData?.activateBroadcastMessage ? 1 : 0,
      start_date: dayjs(formData.startDate).format('YYYY-MM-DD HH:mm:ss'),
      end_date: dayjs(formData.endDate).format('YYYY-MM-DD HH:mm:ss'),
      text: formData.broadcastText,
    };

    try {
      const response = await updateBroadcastMessage(payload);
      if (response.success) {
        toast.success('Broadcast message updated successfully');
      } else {
        toast.error(response?.message || 'Failed to update broadcast message');
      }
    } catch (error) {
      console.error('Error updating broadcast message:', error);
      toast.error(error?.message || 'Failed to update broadcast message');
    }
  };

  return (
    <>
      <Header
        title="Broadcast Message"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />
      <Container
        className="mainConnect"
        sx={{
          padding: '24px 24px 20px',
          minHeight: '100vh',
          backgroundColor: '#e8eeff',
        }}
        maxWidth="100%"
      >
        <Box
          sx={{
            display: 'flex',
            marginTop: '0 -6px 0 ',
            width: '100%',
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ width: '70%', padding: '0 6px 16px' }}>
            <CustomCheckbox
              id="activateBroadcastMessage"
              label="Activate Broadcast Message"
              name="activateBroadcastMessage"
              checked={formData.activateBroadcastMessage}
              onChange={handleFieldChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomDatePicker
              label="Start Date"
              value={formData.startDate}
              onChange={(date) => handleDateChange(date, 'startDate')}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomDatePicker
              label="End Date"
              value={formData.endDate}
              onChange={(date) => handleDateChange(date, 'endDate')}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomTextarea
              id="broadcastText"
              label="Broadcast Text"
              name="broadcastText"
              required={true}
              value={formData.broadcastText}
              onChange={handleFieldChange}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            onClick={handleUpdateSave}
          >
            Save
          </CustomButton>
        </Box>
      </Container>
    </>
  );
};

export default BroadcastMessage;
