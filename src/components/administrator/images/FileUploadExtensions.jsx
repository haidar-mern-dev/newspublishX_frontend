import { Box } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState, useMemo } from 'react';

import { useSearchParams } from 'react-router-dom';
import { 
  getFileUploadExtensions, 
  addFileUploadExtensions, 
  updateFileUploadExtensions, 
  deleteFileUploadExtensions,
  getFileUploadExtensionsById, 
  getMimeType
} from '../../../api/admin';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect,
} from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'File Upload Extensions', to: PATHS.FILE_UPLOAD_EXTENSIONS },
];

const FileUploadExtensions = () => {

  const [fileUploadExtensions, setFileUploadExtensions] = useState([]);
  const [mimeType, setMimeType] = useState([]);
  const [loading, setLoading] = useState(false);
  const initialData = {
    ext_id: null,
    ext_name: '',
    ext_mime_type: '',
    ext_forbid_on_print: false,
    ext_forbid_on_cms: false,
  }
  const [formData, setFormData] = useState(initialData);
  const { errorHandler } = useError();

  const [searchParams, setSearchParams] = useSearchParams();
  const deleteId = searchParams.get('deleteId');
  const editId = searchParams.get('editId');

  const deleteItem = useMemo(
    () => fileUploadExtensions.find((item) => String(item?.ext_id) === deleteId),
    [deleteId, fileUploadExtensions]
  );

  const isDeleteModalOpen = Boolean(deleteId);

  const isModalOpen = Boolean(editId);
  const isEditMode = editId && editId !== 'new';

  const columns = [
    {
      label: 'Extension Name',
      key: 'ext_name',
      type: 'text',
      render: (value) => value?.ext_name || 'N/A',
    },
    {
      label: 'Extension MIME Type',
      key: 'ext_mime_type',
      type: 'text',
      render: (value) => value?.ext_mime_type || 'N/A',
    },
    {
      label: 'Forbid On Print',
      key: 'ext_forbid_on_print',
      render: (value) => (value?.ext_forbid_on_print ? 'Yes' : 'No'),
    },
    {
      label: 'Forbid On CMS',
      key: 'ext_forbid_on_cms',
      render: (value) => (value?.ext_forbid_on_cms ? 'Yes' : 'No'),
    },
  ];

  const fetchFileUploadExtensions = async () => {
    setLoading(true);
    try {
      const response = await getFileUploadExtensions();
      setFileUploadExtensions(response?.data || []);
    } catch (error) {
      errorHandler(error);
    } finally {
      setLoading(false);
    }
  };


  const fetchMimeType = async () => {
    const response = await getMimeType();
    setMimeType(response?.data.map((item)=>({
      label: item.name,
      value: item.key,
    })) || []);
  }

  useEffect(() => {
    fetchFileUploadExtensions();
    fetchMimeType();
  }, []);

  const handleEdit = (item) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set('editId', item.ext_id);
      return params;
    });
  };

  const handleCloseModal = () => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.delete('editId');
      return params;
    });

    setFormData(initialData);
  };

  const handleDelete = (item) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set('deleteId', item.ext_id);
      return params;
    });
  };

  const handleCloseDeleteModal = () => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.delete('deleteId');
      return params;
    });
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    try {
      await deleteFileUploadExtensions({ id: deleteItem.ext_id });
      await fetchFileUploadExtensions();
      handleCloseDeleteModal();
    } catch (error) {
      errorHandler(error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = async () => {
    const payload = {
      name: formData.ext_name,
      mime_type: formData.ext_mime_type.value,
      forbid_on_print: formData.ext_forbid_on_print,
      forbid_on_cms: formData.ext_forbid_on_cms
    }

    if (!formData.ext_name || !formData.ext_mime_type) {
      errorHandler(new Error('Please fill in all required fields'));
      return;
    }

    setLoading(true);
    try {
      if (isEditMode) {
        await updateFileUploadExtensions({ ...payload, id: editId });
      } else {
        await addFileUploadExtensions(payload);
      }
      
      await fetchFileUploadExtensions();
      handleCloseModal();
    } catch (error) {
      errorHandler(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadDetails = async () => {
      if (!editId) return;

      if (editId === 'new') {
        setFormData(initialData);
        return;
      }

      try {
        setLoading(true);
        const response = await getFileUploadExtensionsById({ id: editId });
        const extensionData = response?.data;
        setFormData({
          ext_id: extensionData?.ext_id,
          ext_name: extensionData?.ext_name || '',
          ext_mime_type: mimeType.find((item) => item.value === extensionData?.ext_mime_type) || '',
          ext_forbid_on_print: extensionData?.ext_forbid_on_print || false,
          ext_forbid_on_cms: extensionData?.ext_forbid_on_cms || false,
        });
      } catch (error) {
        errorHandler(error);
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [editId]);

  return (
    <>
      <Header
        title="File Upload Extensions"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setSearchParams((prev) => {
              const params = new URLSearchParams(prev);
              params.set('editId', 'new');
              return params;
            });
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <TableComponent
          columns={columns}
          data={fileUploadExtensions}
          hasAction={true}
          hasCheckbox={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete file upload extension "${deleteItem?.ext_name}"?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <ReusableModal
        open={isModalOpen}
        title={
          isEditMode ? 'Edit File Upload Extension' : 'Add File Upload Extension'
        }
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
              id="ext_name"
              label="Extension Name"
              name="ext_name"
              value={formData.ext_name}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px' }}>
            <CustomSelect
              id="ext_mime_type"
              label="Extension MIME Type"
              name="ext_mime_type"
              value={formData.ext_mime_type}
              onChange={handleInputChange}
              required={true}
              options={mimeType}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomCheckbox
              label="Forbid On Print"
              name="ext_forbid_on_print"
              checked={formData.ext_forbid_on_print}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomCheckbox
              label="Forbid On CMS"
              name="ext_forbid_on_cms"
              checked={formData.ext_forbid_on_cms}
              onChange={handleInputChange}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <CustomButton
            variant="outlined"
            color="primary"
            size="medium"
            onClick={handleCloseModal}
            disabled={loading}
          >
            Cancel
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save'}
          </CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default FileUploadExtensions;

