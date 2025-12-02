import { Box, Button } from '@mui/material';
import { PenLine, Trash2 } from 'lucide-react';
import { useState } from 'react';

import ReusableModal from '../common/ReusableModal';
import TableComponent from '../common/TableComponent';
import * as UiComponents from '../ui';

const Providers = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    info: '',
    time: '',
    notes: '',
    enable: 'yes', // For radio button (yes/no)
  });

  const tableData = [
    {
      provider: 'Reuters',
      firstStoryReceived: '2025-03-29 00:00:22',
      lastStoryReceived: '2025-04-04 16:14:13',
    },
    {
      provider: 'AFP',
      firstStoryReceived: '2025-03-29 00:04:12',
      lastStoryReceived: '2025-04-04 16:12:43',
    },
    {
      provider: 'DPA',
      firstStoryReceived: '2020-10-09 09:10:13',
      lastStoryReceived: '2020-10-09 09:10:13',
    },
    {
      provider: 'NNA',
      firstStoryReceived: '0000-00-00 00:00:00',
      lastStoryReceived: '0000-00-00 00:00:00',
    },
  ];

  // Column configuration for the table
  const columns = [
    {
      label: 'Provider',
      key: 'provider',
      type: 'text',
    },
    {
      label: 'First Story Received',
      key: 'firstStoryReceived',
      type: 'text',
    },
    {
      label: 'Last Story Received',
      key: 'lastStoryReceived',
      type: 'text',
    },
    {
      label: 'Action',
      key: 'actions',
      render: (row) => (
        <>
          <UiComponents.CustomIconButton aria-label="Edit Provider">
            <PenLine
              color="#838799"
              size={18}
              onClick={() => handleEdit(row)}
            />
          </UiComponents.CustomIconButton>
          <UiComponents.CustomIconButton
            aria-label="delete"
            className="deleteAction"
          >
            <Trash2
              color="#FF4953"
              size={20}
              onClick={() => handleDelete(row)}
            />
          </UiComponents.CustomIconButton>
        </>
      ),
    },
  ];

  // Functions to open and close the modal
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Function to handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Function to handle form submission (save)
  const handleSave = () => {
    handleCloseModal(); // Close modal after save
  };

  // Function to handle Edit (Dummy for now)
  const handleEdit = (row) => {
    console.log('Editing:', row);
  };

  // Function to handle Delete (Dummy for now)
  const handleDelete = (row) => {
    console.log('Deleting:', row);
  };

  return (
    <Box sx={{ padding: 3 }}>
      {/* New Provider Button */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '20px',
        }}
      >
        <Button variant="contained" color="primary" onClick={handleOpenModal}>
          New Provider
        </Button>
      </Box>

      {/* Table Component */}
      <TableComponent
        columns={columns}
        data={tableData}
        hasAction={false}
        hasCheckbox={false}
        hasPagination={false}
      />

      {/* Modal for adding new provider */}
      <ReusableModal
        open={isModalOpen}
        title="Add New Provider"
        handleClose={handleCloseModal}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <UiComponents.CustomInput
            label="Provider Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            fullWidth
          />

          {/* Info Input */}
          <UiComponents.CustomInput
            label="Provider Info"
            name="info"
            value={formData.info}
            onChange={handleInputChange}
            fullWidth
          />

          <UiComponents.CustomSelect
            label="Time"
            value={formData.time}
            options={[
              { label: 'DB Time', value: 'dbTime' },
              { label: 'Provider Time', value: 'providerTime' },
            ]}
            name="time"
            onChange={handleInputChange}
            minWidth={200}
          />

          <UiComponents.CustomTextarea
            label="Notes"
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            fullWidth
            minRows={4}
          />

          <UiComponents.CustomRadio
            label="Enable"
            name="enable"
            options={[
              { value: 'yes', label: 'Yes' },
              { value: 'no', label: 'No' },
            ]}
            value={formData.enable}
            onChange={handleInputChange}
            groupStyles={{ flexDirection: 'row' }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
            <UiComponents.CustomButton
              variant="outlined"
              color="secondary"
              onClick={handleCloseModal}
            >
              Cancel
            </UiComponents.CustomButton>
            <UiComponents.CustomButton
              variant="contained"
              color="primary"
              onClick={handleSave}
            >
              Save
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </Box>
  );
};

export default Providers;
