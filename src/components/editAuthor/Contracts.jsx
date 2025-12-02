import { Box, CircularProgress, Typography } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';
import TableComponent from '../common/TableComponent';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import * as UiComponents from '../ui';

const Contracts = ({ isView }) => {
  const navigate = useNavigate();
  const isSaving = false;
  const [editData, setEditData] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  const columns = [
    {
      label: 'Contract Clause',
      key: 'contractClause',
      render: (value) => value?.contractClause || 'N/A',
    },
    {
      label: 'Channel',
      key: 'channel',
      type: 'text',
      render: (value) => value?.channel || 'N/A',
    },
    {
      label: 'Section',
      key: 'section',
      render: (value) => value?.section || 'N/A',
    },

    {
      label: 'Criteria',
      key: 'criteria',
      render: (value) => value?.criteria || 'N/A',
    },
    {
      label: 'Page Number',
      key: 'pageNumber',
      render: (value) => value?.pageNumber || 'N/A',
    },
    {
      label: 'Range',
      key: 'range',
      render: (value) => value?.range || 'N/A',
    },
    {
      label: 'Order',
      key: 'order',
      render: (value) => value?.order || 'N/A',
    },
    {
      label: 'Price Per Image',
      key: 'pricePerImage',
      render: (value) => value?.pricePerImage || 'N/A',
    },
    {
      label: 'Price',
      key: 'price',
      render: (value) => value?.price,
    },
  ];

  const dummyData = [
    {
      contractClause: 'Clause 1',
      channel: 'Channel A',
      section: 'Section 1',
      criteria: 'Criteria 1',
      pageNumber: 1,
      range: 'Range 1',
      order: 1,
      pricePerImage: 10.99,
      price: 109.99,
    },
    {
      contractClause: 'Clause 2',
      channel: 'Channel B',
      section: 'Section 2',
      criteria: 'Criteria 2',
      pageNumber: 2,
      range: 'Range 2',
      order: 2,
      pricePerImage: 9.99,
      price: 99.99,
    },
    {
      contractClause: 'Clause 3',
      channel: 'Channel C',
      section: 'Section 3',
      criteria: 'Criteria 3',
      pageNumber: 3,
      range: 'Range 3',
      order: 3,
      pricePerImage: 12.99,
      price: 129.99,
    },
    {
      contractClause: 'Clause 4',
      channel: 'Channel D',
      section: 'Section 4',
      criteria: 'Criteria 4',
      pageNumber: 4,
      range: 'Range 4',
      order: 4,
      pricePerImage: 11.99,
      price: 119.99,
    },
    {
      contractClause: 'Clause 5',
      channel: 'Channel E',
      section: 'Section 5',
      criteria: 'Criteria 5',
      pageNumber: 5,
      range: 'Range 5',
      order: 5,
      pricePerImage: 10.99,
      price: 109.99,
    },
  ];

  const handleDelete = (item) => {
    setDeleteItem(item.id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    setEditData(item);
    navigate(PATHS.AUTHORS_LIST_ADD_EDIT);
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'flex-wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          color={palette.neutral[900]}
          letterSpacing="-0.5px"
        >
          Contracts
        </Typography>

        {!isView && <UiComponents.CustomButton
          variant="outlined"
          color="primary"
          //size="large"
          type="submit"
          onClick={() => {
            setIsEdit(false);
            setEditData(null);
            navigate(PATHS.AUTHORS_LIST_ADD_EDIT);
          }}
          disabled={isSaving}
          sx={{ marginBottom: '16px' }}
          startIcon={<Plus size={16} />}
        >
          Add new
        </UiComponents.CustomButton>}
      </Box>

      <Box className="author-row">
        {isSaving ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box mt={4}>
            <TableComponent
              columns={columns}
              data={dummyData}
              hasAction={isView ? false : true}
              hasCheckbox={false}
              itemsPerPage={3}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            {!isView && <ConfirmationModal
              open={isDeleteModalOpen}
              handleClose={handleCloseDeleteModal}
              title="Confirm Deletion"
              message={`Are you sure you want to delete AD Host with ID: ${deleteItem}?`}
              // confirmFunc={handleConfirmDelete}
              confirmText="Delete"
              isDeleteModal={true}
            />}
          </Box>
        )}
      </Box>
    </>
  );
};

export default Contracts;
