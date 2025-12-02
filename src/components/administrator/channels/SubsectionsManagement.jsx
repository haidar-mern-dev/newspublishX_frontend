import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { toast } from 'sonner';
import { getSubSection, deleteSubSection, subSectionModificationTime } from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import { parseSectionParam } from '../../../utils/dateFormat';
import { toggleItem } from '../../../utils/tableUtils';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';

import AddActionModal from './sectionsManagementModal/AddActionModal';
import AddEditModal from './sectionsManagementModal/AddEditModal';
import CustomFieldsModal from './sectionsManagementModal/CustomFieldsModal';

const SubsectionsManagement = () => {
  const { parentId } = useParams();
  const navigate = useNavigate();

  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [addEditCustomFields, setAddEditCustomFieldsModalOpen] = useState(false);
  const [isAddEditCustomFields, setIsAddEditCustomFields] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);

  // Generate breadcrumbs based on parentId depth
  const generateBreadcrumbs = useCallback((parentId) => {
    const breadcrumbs = [
      { label: 'Settings', to: PATHS.ADMIN_PAGE },
      { label: 'Sections Management', to: PATHS.SECTIONS_MANAGEMENT },
    ];

    // Add breadcrumb for current subsection level
    breadcrumbs.push({
      label: `Subsections (Parent: ${parentId})`,
      to: `${PATHS.SUBSECTIONS_MANAGEMENT.replace(':parentId', parentId)}`,
    });

    return breadcrumbs;
  }, []);

  const breadCrumbs = generateBreadcrumbs(parentId);

  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);

  const [params, setParams] = useState({
    per_page: 30,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const columns = useMemo(() => [
    {
      label: 'Sub Section ID',
      key: 'subs_id',
      type: 'text',
      render: (value) => value?.subs_id || 'N/A',
    },
    {
      label: 'Sub Section Name',
      key: 'subs_name',
      type: 'text',
      render: (value) => value?.subs_name || 'N/A',
    },
    {
      label: 'Sub Section Info',
      key: 'sub_info',
      type: 'text',
      render: (value) => value?.sub_info || 'N/A',
    },
    {
      label: 'Sub Section Display ID',
      key: 'subs_disp_id',
      type: 'text',
      render: (value) => value?.subs_disp_id || 0,
    },
    {
      label: 'Reference',
      key: 'subs_reference',
      type: 'text',
      render: (value) => value?.subs_reference || 'N/A',
    },
    {
      label: 'Sub Section Order',
      key: 'subs_order',
      type: 'number',
      render: (value) => value?.subs_order || 0,
    },
    {
      label: 'Sub Section Description',
      key: 'subs_description',
      type: 'text',
      render: (value) => value?.subs_description || 'N/A',
    },
    {
      label: 'Image URL',
      key: 'subs_image_url',
      type: 'text',
      render: (value) => value?.subs_image_url || 'N/A',
    },
    {

      label: 'Upload File',
      key: 'file',
      type: 'file',
      render: (value) =>
        value?.file ? (
          <img
            src={value.file}
            alt="Uploaded"
            style={{ width: 50, height: 35, objectFit: 'cover', borderRadius: 4 }}
          />
        ) : (
          'No file'
        ),
    },
  ], []);


  const handleDelete = useCallback((item) => {
    setItemId(item.subs_id);
    setIsDeleteModalOpen(true);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    setIsDeleteModalOpen(false);
    setItemId(null);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!itemId) return;

    const response = await deleteSubSection({
      id: itemId,
    });
    if (response.success) {
      toast.success('Subsection deleted successfully');
      fetchData();
    } else {
      toast.error('Failed to delete subsection');
    }
    setIsDeleteModalOpen(false);
    setItemId(null);
  }, []);

  const handleNavigateToNestedSubsection = useCallback((subsectionId) => {
    const newParentId = parentId ? `${parentId}-${subsectionId}` : `${subsectionId}`;
    navigate(PATHS.SUBSECTIONS_MANAGEMENT.replace(':parentId', newParentId));
  }, [parentId, navigate]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const { section_id, parent_id } = parseSectionParam(parentId);
    const updatedParams = { ...params };
    updatedParams.section_id = section_id;
    if (typeof parent_id !== 'undefined') {
      updatedParams.parent_id = parent_id;
    }
    const response = await getSubSection(updatedParams);

    if (response.success) {
      setTableData(response.data);
      setPagination(response.pagination);
    } else {
      toast.error('Unable to fetch subsection data');
    }
    setLoading(false);
  }, []);

  const handleSubSection = useCallback(async (id) => {
    setLoading(true);
    const response = await subSectionModificationTime({ id: id });
    if (response.success) {
      toast.success('Subsection modified successfully');
      fetchData();
    } else {
      toast.error('Failed to modify subsection');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [params]);

  const allIds = useMemo(() => tableData.map((item) => item.subs_id), [tableData]);

  return (
    <>
      <Header
        title={`Subsections Management (Parent: ${parentId})`}
        breadcrumbs={breadCrumbs}
        isBackButton={true}
        onBackClick={() => {
          // Navigate back to parent level or sections management
          const parentLevels = parentId.split('-');
          if (parentLevels.length === 1) {
            navigate(PATHS.SECTIONS_MANAGEMENT);
          } else {
            const parentParentId = parentLevels.slice(0, -1).join('-');
            navigate(PATHS.SUBSECTIONS_MANAGEMENT.replace(':parentId', parentParentId));
          }
        }}
      >
        <Box sx={{ display: 'flex', gap: '8px' }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            onClick={() => {
              setIsAddEditCustomFields(false);
              setAddEditCustomFieldsModalOpen(true);
            }}
          >
            Custom fields
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Plus size={16} />}
            onClick={() => {
              setIsEdit(false);
              setAddEditModalOpen(true);
            }}
          >
            Add New Subsection
          </CustomButton>
        </Box>
      </Header>
      {
        loading ? <div
          className="loader-container"
          style={{ textAlign: 'center', padding: '20px' }}
        >
          <CircularProgress />
        </div> :
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={true}
            hasCheckbox={true}
            authorIsActive={true}
            authorIsActiveFunction={(item) => {
              handleSubSection(item.subs_id)
            }}
            onEdit={(item) => {
              setItemId(item.subs_id);
              setIsEdit(true);
              setAddEditModalOpen(true);
            }}
            onDelete={handleDelete}
            isSetting={true}
            isSettingFunction={() => {
              setIsAddEditCustomFields(false);
              setAddEditCustomFieldsModalOpen(true);
            }}
            isAdd={true}
            isAddFunction={(item) => {
              // Navigate to nested subsection
              handleNavigateToNestedSubsection(item.subs_id);
            }}
            onCheckboxChange={(e, item) =>
              toggleItem(e, item.subs_id, selectedItems, setSelectedItems, allIds)
            }
            selectedItems={selectedItems}
            checkedIDtype="subs_id"
            isSectionTable={true}
            currentPage={params.page}
            totalPages={pagination?.total_pages}
            onPageChange={(event, page) => {
              event.preventDefault();
              setParams({ ...params, page });
            }}
            itemsPerPage={pagination?.per_page}
            totalItems={pagination?.total_items}
          />
      }

      {isDeleteModalOpen &&
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Sub Section with ID: ${itemId}?`}
          confirmFunc={handleConfirmDelete}
          confirmText="Delete"
          isDeleteModal={true}
        />
      }

      {addEditModalOpen &&
        <AddEditModal
          isEdit={isEdit}
          isModalOpen={addEditModalOpen}
          setIsModalOpen={setAddEditModalOpen}
          parentId={parentId}
          isSubsection={true}
          id={itemId}
          fetchData={fetchData}
        />
      }

      {actionModalOpen &&
        <AddActionModal
          isModalOpen={actionModalOpen}
          setIsModalOpen={setActionModalOpen}
          parentId={parentId}
          isSubsection={true}
        />
      }

      {addEditCustomFields &&
        <CustomFieldsModal
          isEdit={isAddEditCustomFields}
          isModalOpen={addEditCustomFields}
          setIsModalOpen={setAddEditCustomFieldsModalOpen}
          parentId={parentId}
          isSubsection={true}
        />
      }
    </>
  );
};

export default SubsectionsManagement; 