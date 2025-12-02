import { Box, Button } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { toast } from 'sonner';
import {
  addNewsBasket,
  deleteNewsBasket,
  getNewsBasket,
  getSections,
  updateNewsBasket,
} from '../../api/admin';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';

import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import { CustomInput, CustomSelect } from '../../components/ui';
import { PATHS } from '../../routes/routePaths';


const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'News Basket', to: PATHS.NEWS_BASKETS },
];

const dataRows = [
  {
    ns_id: 'B001',
    ns_name: 'Fruits',
    ns_info: 'Alice, Bob',
    ns_type: 'Public 1',
  },
  {
    ns_id: 'B002',
    ns_name: 'Fruits 2',
    ns_info: 'Alice, Bob 2',
    ns_type: 'Public 2',
  },
  {
    ns_id: 'B003',
    ns_name: 'Fruits 3',
    ns_info: 'Alice, Bo 3',
    ns_type: 'Public 3',
  },
];

const columns = [
  {
    label: 'Basket',
    key: 'nb_id',
    type: 'text',
    render: (value) => value.nb_id,
  },
  {
    label: 'Basket Name',
    key: 'nb_name',
    type: 'text',
    render: (value) => value.nb_name,
  },
  {
    label: 'Sections',
    key: 'nb_sections',
    type: 'text',
    render: (value) => value.nb_sections.map((section) => section.SEC_NAME).join(', '),
  },
  {
    label: 'Users',
    key: 'nb_userName',
    type: 'text',
    render: (value) => value.nb_userName,
  },
  {
    label: 'Type',
    key: 'access_type_string',
    type: 'text',
    render: (value) => value.access_type_string,
  },
];

const initialFormData = {
  name: '',
  sections: [],
};

const NewsBasket = () => {
  const [tableData, setTableData] = useState(dataRows);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const [pagination, setPagination] = useState({
    page: 1,
    per_page: 10,
    total_pages: null,
  });

  const formatData = (data) => {
    return data.map((item) => ({
      ...item,
      nb_userName: item?.nb_user?.USERNAME || '--',
    }));
  };

  const formatSectionsData = (data) => {
    return data.map((item) => ({
      value: item.SEC_ID,
      label: item.SEC_NAME,
    }));
  };

  const fetchNewsBasketData = async () => {
    setLoading(true);
    const params = {
      page: pagination?.page,
      per_page: 10,
    };
    try {
      const response = await getNewsBasket(params);
      if (response?.success) {
        const formattedData = formatData(response?.data);
        setTableData(formattedData);
        setPagination({
          total_pages: response?.pagination?.total_pages,
          page: response?.pagination?.current_page,
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSectionsData = async () => {
    try {
      const response = await getSections({});
      if (response?.success) {
        const formattedData = formatSectionsData(response?.data);
        setSections(formattedData);
      }
    } catch (error) {
      console.error('Error fetching sections data:', error);
    }
  };

  useEffect(() => {
    fetchNewsBasketData();
  }, [pagination?.page]);

  useEffect(() => {
    fetchSectionsData();
  }, []);

  const handleEdit = (item) => {
    const sectionIds = item?.nb_sections?.map((section) => ({
      value: section?.SEC_ID,
      label: section?.SEC_NAME,
    }));

    setSearchParams({ id: item?.nb_id });

    setFormData({
      name: item.nb_name || '',
      sections: sectionIds,
    });
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setSearchParams({ id: item?.nb_id });
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSearchParams({});
  };

  const handleConfirmDelete = async () => {
    const id = searchParams.get('id');
    if (!id) return;
    const payload = {
      id: id,
    };

    try {
      const response = await deleteNewsBasket(payload);

      if (response?.success) {
        setIsDeleteModalOpen(false);
        setSearchParams({});
        toast.success('News Basket deleted successfully');
        await fetchNewsBasketData();
      } else {
        console.error('Error in response:', response.message);
        toast.error(response.message || 'Failed to delete News Basket');
      }
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setSearchParams({});
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setFormData(initialFormData);
    setSearchParams({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = async () => {
    const { name, sections } = formData;
    const sectionIds = sections?.map((section) => section.value);
    const payload = {
      name: name,
      section_ids: sectionIds,
    };

    const id = searchParams.get('id');
    const apiCall = isEditing
      ? updateNewsBasket({ ...payload, id })
      : addNewsBasket(payload);

    try {
      const response = await apiCall;
      if (response?.success) {
        setIsModalOpen(false);
        setIsEditing(false);
        setSearchParams({});
        toast.success(isEditing ? 'News Basket updated successfully' :
           'News Basket added successfully');
        await fetchNewsBasketData();
        setFormData(initialFormData);
      } else {
        console.error('Error in response:', response.message);
        toast.error(response.message || 'Failed to save News Basket');
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const handlePageChange = (event, page) => {
    setPagination({ ...pagination, page });
  };

  return (
    <>
      <Header title="News Baskets" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={handleOpenModal}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <div className="">
          {loading ? (
            <div
              className="loader-container"
              style={{ textAlign: 'center', padding: '20px' }}
            >
              <CircularProgress />
            </div>
          ) : (
            <TableComponent
              columns={columns}
              data={tableData}
              hasAction={true}
              onEdit={handleEdit}
              onDelete={handleDelete}
              hasCheckbox={false}
              hasPagination={true}
              totalPages={pagination.total_pages}
              currentPage={pagination.page}
              onPageChange={(event, page) => {
                handlePageChange(event, page);
              }}
            />
          )}
        </div>
      </section>

      {/* Add New News Basket Modal */}
      <ReusableModal
        open={isModalOpen}
        title={isEditing ? 'Edit Basket' : 'Add New News Basket'}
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
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomInput
              label="Name"
              required={true}
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomSelect
              isMultiple={true}
              required={true}
              name="sections"
              label="Sections"
              value={formData.sections}
              onChange={handleInputChange}
              options={sections}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <Button
            variant="contained"
            color="primary"
            size="medium"
            onClick={handleSave}
          >
            Save
          </Button>
        </Box>
      </ReusableModal>

      {/* Delete News Basket Modal */}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete News Basket ID: ${searchParams.get(
          'id'
        )}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default NewsBasket;
