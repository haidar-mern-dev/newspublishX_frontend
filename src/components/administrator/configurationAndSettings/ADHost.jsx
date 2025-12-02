import { Box, CircularProgress } from '@mui/material';
import { Formik } from 'formik';
import { Plus } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';

import {
  getAdHosts,
  addAdHost,
  updateAdHost,
  deleteAdHost,
  showAdhostFullDetail as getAdHostById,
} from '../../../api/admin';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import {
  ADHostForm,
  breadCrumbs,
  tableColumns,
  transformToApiPayload,
  transformToFormValues,
  getInitialFormValues,
  adHostValidationSchema,
} from './adHostConfig';

const ADHost = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [initialFormValues, setInitialFormValues] = useState({});
  const [isModalLoading, setIsModalLoading] = useState(false);
  const [adHosts, setAdHosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchAdHosts = useCallback(async (pageNum = 1) => {
    try {
      setIsLoading(true);
      const res = await getAdHosts({ page: pageNum, per_page: perPage }, true);
      setAdHosts(res?.data || []);
      setTotalPages(res?.meta?.totalPages || 1);
    } catch (err) {
      console.error('Error fetching AD hosts:', err);
    } finally {
      setIsLoading(false);
    }
  }, [perPage]);

  useEffect(() => {
    fetchAdHosts(page);
  }, [page, fetchAdHosts]);

  const handleEdit = async (item) => {
    setIsEdit(true);
    setIsModalLoading(true);
    setIsModalOpen(true);
    try {
      const res = await getAdHostById({ id: item.adh_id });
      const formValues = transformToFormValues(res?.data || {});
      setInitialFormValues(formValues);
    } catch (err) {
      console.error('Error fetching host by ID:', err);
    } finally {
      setIsModalLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setInitialFormValues({});
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    setIsDeleting(true);
    try {
      await deleteAdHost({ id: deleteItem });
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
      await fetchAdHosts(page);
      toast.success('AD Host deleted successfully');
    } catch (error) {
      console.error('Error deleting host:', error);
      toast.error('Failed to delete AD Host');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Header title="AD Hosts" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsEdit(false);
            setInitialFormValues({});
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>

      {isLoading ? (
        <Box
          sx={{
            position: 'absolute',
            top: 10,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(255, 255, 255, 0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <TableComponent
          columns={tableColumns}
          data={adHosts}
          hasAction={true}
          hasCheckbox={false}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(e, value) => setPage(value)}
          onEdit={handleEdit}
          onDelete={(item) => {
            setDeleteItem(item.adh_id);
            setIsDeleteModalOpen(true);
          }}
        />
      )}

      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
        message={`Are you sure you want to delete AD Host with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
        loading={isDeleting}
      />

      <ReusableModal
        bottomPadding={true}
        open={isModalOpen}
        title={isEdit ? 'Edit AD Host' : 'Add New AD Host'}
        handleClose={handleCloseModal}
      >
        {isModalLoading ? (
          <Box
            sx={{
              width: '100%',
              minHeight: '200px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <Formik
            enableReinitialize
            initialValues={{
              ...getInitialFormValues(),
              ...initialFormValues,
            }}
            validationSchema={adHostValidationSchema}
            onSubmit={async (values) => {
              setIsSubmitting(true);
              try {
                const payload = transformToApiPayload(values);
                if (isEdit) {
                  await updateAdHost(payload);
                  toast.success('AD Host updated successfully');
                } else {
                  await addAdHost(payload);
                  toast.success('AD Host added successfully');
                }
                setIsModalOpen(false);
                fetchAdHosts(page);
              } catch (err) {
                console.error('Error saving:', err);
                toast.error('Something went wrong');
              } finally {
                setIsSubmitting(false);
              }
            }}
          >
            {({ values, errors, touched, handleChange, handleSubmit }) => (
              <ADHostForm
                values={values}
                errors={errors}
                touched={touched}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                isEdit={isEdit}
                isSubmitting={isSubmitting}
              />
            )}
          </Formik>
        )}
      </ReusableModal>
    </>
  );
};

export default ADHost;
