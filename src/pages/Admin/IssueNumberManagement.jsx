import { Box } from '@mui/material';
import { PenLine, Trash2 } from 'lucide-react';
import { useState } from 'react';

import GenerateIssueNumbersForm from '../../components/admin/GenerateIssueNumbersForm';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import * as UiComponents from '../../components/ui';
import { CustomButton, CustomDatePicker } from '../../components/ui';

const IssueNumberManagement = () => {
  const breadCrumbs = [
    { label: 'Dashboard', to: '/administrator' },
    { label: 'Issue Number Management', to: '/issue_number_management' },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false); // Track modal for generate issue numbers
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [formData, setFormData] = useState({
    issueNumberId: '',
    issueNumberValue: '',
    pageNumberType: '',
  });

  const handleDelete = (row) => {
    setDeleteItem(row);
    setIsDeleteModalOpen(true);
  };
  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };
  const handleConfirmDelete = () => {
    if (!deleteItem) return;

    const updatedTableData = tableData.filter(
      (item) => item.id !== deleteItem.id
    );
    setTableData(updatedTableData);

    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const tableData = [
    {
      id: 1,
      channel: 'Channel 1',
      date: '2023-05-01',
      issueNumberId: '3',
      issueNumberValue: '8',
      pageNumberType: 'Type A',
    },
    {
      id: 2,
      channel: 'Channel 2',
      date: '2023-06-01',
      issueNumberId: '56',
      issueNumberValue: '8',
      pageNumberType: 'Type B',
    },
    {
      id: 3,
      channel: 'Channel 3',
      date: '2023-07-01',
      issueNumberId: '65',
      issueNumberValue: '1',
      pageNumberType: 'Type A',
    },
    {
      id: 4,
      channel: 'Channel 4',
      date: '2023-08-01',
      issueNumberId: '2',
      issueNumberValue: '5',
      pageNumberType: 'Type C',
    },
  ];

  const columns = [
    {
      label: 'Channel',
      key: 'channel',
      type: 'text',
    },
    {
      label: 'Date',
      key: 'date',
      type: 'text',
    },
    {
      label: 'Issue Number Id',
      key: 'issueNumberId',
      type: 'text',
    },
    {
      label: 'Issue Number Value',
      key: 'issueNumberValue',
      type: 'text',
    },
    {
      label: 'Page Number Type',
      key: 'pageNumberType',
      type: 'text',
    },
    {
      label: 'Actions',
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

  const handleEdit = (row) => {
    setFormData({
      issueNumberId: row.issueNumberId,
      issueNumberValue: row.issueNumberValue,
      pageNumberType: row.pageNumberType,
    });
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = () => {
    handleCloseModal();
  };

  const handleGenerateIssueNumber = () => {
    setIsGenerateModalOpen(true);
  };

  const handleCloseGenerateModal = () => {
    setIsGenerateModalOpen(false);
  };

  return (
    <>
      <Header title="Issue Number Management" breadcrumbs={breadCrumbs} />
      <section className="privileges-box">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            alignItems: 'flex-end',
            gap: 2,
            mb: 4,
          }}
        >
          <Box>
            <UiComponents.CustomSelect
              label="Channels"
              value="channel1"
              size="large"
              options={[
                { label: 'Channel 1', value: 'channel1' },
                { label: 'Channel 2', value: 'channel2' },
                { label: 'Channel 3', value: 'channel3' },
              ]}
              minWidth={200}
            />
          </Box>
          <Box>
            <CustomDatePicker
              name="startDate"
              size="large"
              label="Start Date"
              maxwidth="240px"
              onChange={(e) => console.log(e)}
            />
          </Box>
          <Box>
            <CustomDatePicker
              name="endDate"
              size="large"
              label="End Date"
              maxwidth="240px"
              onChange={(e) => console.log(e)}
            />
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 2,
              gridColumn: 'span 3',
            }}
          >
            <CustomButton size="large">Search</CustomButton>
            <CustomButton size="large">Generate Issue Number</CustomButton>
            <CustomButton size="large" onClick={handleGenerateIssueNumber}>
              Generate Issue Numbers
            </CustomButton>
          </Box>
        </Box>

        <Box>
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={false}
          />
        </Box>
      </section>

      <ReusableModal
        open={isModalOpen}
        title={isEditing ? 'Edit Issue Number' : 'Add New Issue Number'}
        handleClose={handleCloseModal}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <UiComponents.CustomSelect
            label="Channels"
            value="channel1"
            options={[
              { label: 'Channel 1', value: 'channel1' },
              { label: 'Channel 2', value: 'channel2' },
              { label: 'Channel 3', value: 'channel3' },
            ]}
            minWidth={200}
          />
          <CustomDatePicker
            name="startDate"
            size="large"
            label="Issue Date"
            maxwidth="240px"
            onChange={(e) => console.log(e)}
          />
          <UiComponents.CustomInput
            label="Issue Number Id"
            name="issueNumberId"
            value={formData.issueNumberId}
            onChange={handleInputChange}
            fullWidth
          />
          <UiComponents.CustomInput
            label="Issue Number Value"
            name="issueNumberValue"
            value={formData.issueNumberValue}
            onChange={handleInputChange}
            fullWidth
          />
          <UiComponents.CustomSelect
            label="Page Number Type"
            value="pageNumberType"
            options={[
              { label: 'Page Type 1', value: '1' },
              { label: 'Page Type 2', value: '2' },
              { label: 'Page type  3', value: '3' },
            ]}
            minWidth={200}
          />
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, mt: 2 }}>
            <CustomButton
              variant="contained"
              color="primary"
              onClick={handleSave}
            >
              Save
            </CustomButton>
          </Box>
        </Box>
      </ReusableModal>

      <ReusableModal
        open={isGenerateModalOpen}
        title="Generate Issue Numbers"
        handleClose={handleCloseGenerateModal}
        size={{ maxWidth: '1200px' }}
      >
        <GenerateIssueNumbersForm />
      </ReusableModal>

      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Issue Number: ${deleteItem?.issueNumberId}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default IssueNumberManagement;
