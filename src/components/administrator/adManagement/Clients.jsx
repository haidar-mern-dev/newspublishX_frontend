import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { getAdClients, addAdClient, editAdClient, deleteAdClient } from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomSelect, CustomButton, CustomInput } from '../../ui';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Clients', to: PATHS.CLIENT },
];

const initialFormData = {
  id: '',
  name: '',
  location: undefined,
  email: '',
  tel1: '',
  tel2: '',
  mobile: '',
  fax1: '',
  fax2: '',
  website: undefined,
  address: '',
  translation: '',
  contact_person: '',
  discount: undefined,
};

const Clients = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tableData, setTableData] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const columns = [
    {
      label: 'Company Name',
      key: 'c_company_name',
      type: 'text',
      render: (value) => value?.c_company_name || 'N/A',
    },
    {
      label: 'Company Location',
      key: 'c_company_location',
      type: 'text',
      render: (value) => value?.c_company_location || 'N/A',
    },
    {
      label: 'Tel',
      key: 'c_tel1',
      type: 'text',
      render: (value) => value?.c_tel1 || 'N/A',
    },
    {
      label: 'Fax',
      key: 'c_fax1',
      type: 'text',
      render: (value) => value?.c_fax1 || 'N/A',
    },
    {
      label: 'Contact Person',
      key: 'c_contact_person',
      type: 'text',
      render: (value) => value?.c_contact_person || 'N/A',
    },
    {
      label: 'Email',
      key: 'c_email',
      type: 'text',
      render: (value) => value?.c_email || 'N/A',
    },
    {
      label: 'Discount',
      key: 'c_discount',
      type: 'number',
      render: (value) => value?.c_discount || 'N/A',
    },
  ];

  const refetchData = async () => {
    setLoading(true);
    try {
      const response = await getAdClients(params);
      if (response.success) {
        setTableData(response.data);
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error('Error fetching table data: API response failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      id: item.c_id || '',
      name: item.c_company_name || '',
      location: item.c_company_location || 0,
      email: item.c_email || '',
      tel1: item.c_tel1 || '',
      tel2: item.c_tel2 || '',
      mobile: item.c_mobile || '',
      fax1: item.c_fax1 || '',
      fax2: item.c_fax2 || '',
      website: item.c_website || '',
      address: item.c_address || '',
      contact_person: item.c_contact_person || '',
      discount: item.c_discount || 0,
    });
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.c_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    const payload = {
      id: deleteItem,
    };

    try {
      const response = await deleteAdClient(payload);
      if (response.success) {
        refetchData();
        toast.success('Client deleted successfully');
      }
    } catch (error) {
      console.error('Error deleting data:', error);
      toast.error('Unable to delete Client');
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    const newPayload = {
      ...formData,
      location: formData.location?.value || "",
    }
    try {
      if (!isEdit) {
        const response = await addAdClient(newPayload);
        if (response.success) {
          setParams({
            per_page: 10,
            page: 1,
          });
        }
      } else {
        const response = await editAdClient(newPayload);
        if (response.success) {
          refetchData();
        }
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error(`Unable to Add/Edit Ad type`);
      console.log(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    refetchData();
  }, [params]);

  return (
    <>
      <Header title="Clients" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsEdit(false);
            setFormData(initialFormData);
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>

      {loading ? <div
        className="loader-container"
        style={{ textAlign: 'center', padding: '20px' }}
      >
        <CircularProgress />
      </div> : <TableComponent
        columns={columns}
        data={tableData}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
        hasPagination={true}
        currentPage={params.page}
        totalPages={pagination?.total_pages}
        onPageChange={(event, page) => {
          event.preventDefault();
          setParams({ ...params, page });
        }}
        itemsPerPage={pagination?.per_page}
        totalItems={pagination?.total_items}
      />}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Client with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Client' : 'Add Client'}
        handleClose={handleCloseModal}
      >
        <Box
          sx={{
            display: 'flex',
            marginTop: '0 -6px 0 ',
            width: '100%',
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="name"
              label="Company Name"
              name="name"
              required={true}
              value={formData.name}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomSelect
              label="Location"
              name="location"
              required={true}
              isMultiple={false}
              value={formData.location}
              onChange={handleInputChange}
              options={[{ value: "National", label: 'National' }, { value: "Regional", label: 'Regional' }, { value: "International", label: 'International' }, { value: "Local", label: 'Local' }]}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="address"
              label="Address"
              name="address"
              required={true}
              value={formData.address}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="web"
              label="Website"
              name="website"
              value={formData.website}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="mobile"
              label="Mobile"
              name="mobile"
              required={true}
              value={formData.mobile}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="tel1"
              label="Tel.1"
              name="tel1"
              required={true}
              value={formData.tel1}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="tel2"
              label="Tel.2"
              name="tel2"
              required={true}
              value={formData.tel2}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="email"
              label="Email"
              name="email"
              type="email"
              required={true}
              value={formData.email}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="discount"
              label="Discount"
              name="discount"
              type='number'
              required={true}
              value={formData.discount}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="fax1"
              label="Fax 1"
              name="fax1"
              required={true}
              value={formData.fax1}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="fax2"
              label="Fax 2"
              name="fax2"
              required={true}
              value={formData.fax2}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="contact_person"
              label="Contact Person"
              name="contact_person"
              required={true}
              value={formData.contact_person}
              onChange={handleInputChange}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            type="submit"
            onClick={handleSave}
          >
            Save
          </CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default Clients;
