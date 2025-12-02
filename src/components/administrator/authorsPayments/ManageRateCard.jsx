import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  deleteRateCard,
  getRateCardList,
  storeAuthorRateCard,
  showAuthorRateCard,
  updateAuthorRateCard,
} from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';

import RateCardFormModal from './RateCardFormModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Manage Rate Card', to: PATHS.FILE_UPLOAD_EXTENSIONS },
];

const ManageRateCard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [rateCardList, setRateCardList] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    storyTypes: [],
    id: '',
  });

  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 10,
    total_pages: 1,
  });

  const columns = [
    {
      label: 'Rate Card Name',
      key: 'ap_rc_name',
      type: 'text',
      render: (value) => value?.ap_rc_name || 'N/A',
    },
    {
      label: 'Rate Card Description',
      key: 'ap_rc_description',
      type: 'text',
      render: (value) => value?.ap_rc_description || 'N/A',
    },
  ];

  const getRateCard = async () => {
    const params = {
      page: pagination.current_page,
      per_page: pagination.per_page,
    };
    try {
      const response = await getRateCardList(params);
      setRateCardList(response?.data);
      setPagination(response?.pagination);
    } catch (error) {
      console.error('Error fetching rate card list:', error);
    }
  };

  useEffect(() => {
    getRateCard();
  }, [pagination.current_page]);

  useEffect(() => {
    const deleteId = searchParams.get('delete');
    if (deleteId) {
      setIsDeleteModalOpen(true);
    }
  }, [searchParams]);

  const handleEdit = async (item) => {
    try {
      const response = await showAuthorRateCard({ id: item.ap_rc_id });
      if (response?.data) {
        const rateCardData = response.data;
        setFormData({
          name: rateCardData.ap_rc_name,
          description: rateCardData.ap_rc_description,
          storyTypes:
            rateCardData.story_types?.map((storyType) => ({
              id: storyType.id,
              price: storyType.price.toString(),
            })) || [],
          id: rateCardData.ap_rc_id,
        });
        setIsModalOpen(true);
        setSearchParams({ edit: item.ap_rc_id });
      }
    } catch (error) {
      console.error('Error fetching rate card details:', error);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSearchParams({});
    setFormData({
      name: '',
      description: '',
      storyTypes: [],
      id: '',
    });
  };

  const handleDelete = (item) => {
    setSearchParams({ delete: item.ap_rc_id });
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSearchParams({});
  };

  const handleConfirmDelete = async () => {
    const deleteId = searchParams.get('delete');
    if (!deleteId) return;

    try {
      const response = await deleteRateCard({ id: deleteId });
      if (response?.success) {
        handleCloseDeleteModal();
        getRateCard(); // Refresh the list
      }
    } catch (error) {
      console.error('Error deleting data:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async (storyTypesWithPrices) => {
    const payload = {
      name: formData.name,
      description: formData.description,
      story_types: storyTypesWithPrices.map((storyType) => ({
        id: Number(storyType.id),
        price: Number(storyType.price),
      })),
    };

    if (searchParams.get('edit')) {
      payload.id = Number(formData.id);
    }

    try {
      let response;
      if (searchParams.get('edit')) {
        response = await updateAuthorRateCard(payload);
      } else {
        response = await storeAuthorRateCard(payload);
      }
      if (response?.success) {
        getRateCard();
      }
    } catch (error) {
      console.error('Error saving rate card:', error);
    } finally {
      handleCloseModal();
    }
  };

  const handlePageChange = (event, page) => {
    setPagination({ ...pagination, current_page: page });
  };

  return (
    <>
      <Header
        title="Manage Rate Card"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setSearchParams({});
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <TableComponent
          columns={columns}
          data={rateCardList}
          hasAction={true}
          hasCheckbox={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
          pagination={pagination}
          onPageChange={handlePageChange}
        />
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message="Are you sure you want to delete this Rate Card?"
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <RateCardFormModal
        open={isModalOpen}
        onClose={handleCloseModal}
        formData={formData}
        onInputChange={handleInputChange}
        setFormData={setFormData}
        onSave={handleSave}
        isEdit={!!searchParams.get('edit')}
      />
    </>
  );
};

export default ManageRateCard;
