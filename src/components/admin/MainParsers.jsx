import { Box, Button } from '@mui/material';
import { PenLine, Trash2 } from 'lucide-react';
import { useState } from 'react';

import ReusableModal from '../common/ReusableModal';
import TableComponent from '../common/TableComponent';
import * as UiComponents from '../ui';

const MainParsers = () => {
  // State to manage modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    provider: '',
    country: '',
    language: '',
    channel: '',
    keyword: '',
    process: '',
  });

  // Dummy data for the table
  const tableData = [
    {
      name: 'AFP Images',
      type: 'xml',
      provider: 'AFP_Images',
      language: 'English',
      lastParse: 'NA',
      process: 0,
    },
    {
      name: 'AFP_Text',
      type: 'xml',
      provider: 'AFP',
      language: 'English',
      lastParse: 'NA',
      process: 0,
    },
    {
      name: 'AFP_sports',
      type: 'xml',
      provider: 'AFP_Sports',
      language: 'Arabic',
      lastParse: 'NA',
      process: 0,
    },
    {
      name: 'AFP Graphics',
      type: 'xml',
      provider: 'AFP_Graphics',
      language: 'English',
      lastParse: 'NA',
      process: 0,
    },
    // Add more dummy rows if needed
  ];

  // Column configuration for the table
  const columns = [
    {
      label: 'Name',
      key: 'name',
      type: 'text',
    },
    {
      label: 'Type',
      key: 'type',
      type: 'text',
    },
    {
      label: 'Provider',
      key: 'provider',
      type: 'text',
    },
    {
      label: 'Language',
      key: 'language',
      type: 'text',
    },
    {
      label: 'Last Parse',
      key: 'lastParse',
      type: 'text',
    },
    {
      label: 'Process',
      key: 'process',
      type: 'text',
    },
    {
      label: 'Action',
      key: 'actions',
      render: (row) => (
        <>
          <UiComponents.CustomIconButton aria-label="Edit Issue">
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

  return (
    <Box sx={{ padding: 3 }}>
      {/* New Parser Button */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '20px',
        }}
      >
        <Button variant="contained" color="primary" onClick={handleOpenModal}>
          New Parser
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

      {/* Modal for adding new parser */}
      <ReusableModal
        open={isModalOpen}
        title="Add New Parser"
        handleClose={handleCloseModal}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <UiComponents.CustomInput
            label="Parser Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            fullWidth
          />

          <UiComponents.CustomSelect
            label="Type"
            value={formData.type}
            options={[
              { label: 'XML', value: 'xml' },
              { label: 'JSON', value: 'json' },
            ]}
            name="type"
            onChange={handleInputChange}
            minWidth={200}
          />

          <UiComponents.CustomSelect
            label="Provider"
            value={formData.provider}
            options={[
              { label: 'AFP', value: 'AFP' },
              { label: 'Reuters', value: 'Reuters' },
            ]}
            name="provider"
            onChange={handleInputChange}
            minWidth={200}
          />

          <UiComponents.CustomSelect
            label="Country"
            value={formData.country}
            options={[
              { label: 'USA', value: 'USA' },
              { label: 'India', value: 'India' },
            ]}
            name="country"
            onChange={handleInputChange}
            minWidth={200}
          />

          <UiComponents.CustomSelect
            label="Language"
            value={formData.language}
            options={[
              { label: 'English', value: 'English' },
              { label: 'Arabic', value: 'Arabic' },
            ]}
            name="language"
            onChange={handleInputChange}
            minWidth={200}
          />

          <UiComponents.CustomSelect
            label="Channel"
            value={formData.channel}
            options={[
              { label: 'Channel 1', value: 'channel1' },
              { label: 'Channel 2', value: 'channel2' },
            ]}
            name="channel"
            onChange={handleInputChange}
            minWidth={200}
          />

          <UiComponents.CustomSelect
            label="Keyword"
            value={formData.keyword}
            options={[
              { label: 'Keyword 1', value: 'keyword1' },
              { label: 'Keyword 2', value: 'keyword2' },
            ]}
            name="keyword"
            onChange={handleInputChange}
            minWidth={200}
          />

          <UiComponents.CustomSelect
            label="Process"
            value={formData.process}
            options={[
              { label: 'Process 1', value: 'process1' },
              { label: 'Process 2', value: 'process2' },
            ]}
            name="process"
            onChange={handleInputChange}
            minWidth={200}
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

export default MainParsers;
