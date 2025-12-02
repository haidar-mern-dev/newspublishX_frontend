import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getSectionManagement, deleteSectionManagement, reorderSectionManagement, sectionModificationTime } from '../../../api/admin';
import { fetchPublications, updateSectionChannels } from '../../../api/sectionsManagement';
import { PATHS } from '../../../routes/routePaths';
import { setDropdownChannelsList } from '../../../store/actions/dropdownActions';
import { toggleItem } from '../../../utils/tableUtils';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomSelect } from '../../ui';
import AddActionModal from './sectionsManagementModal/AddActionModal';
import AddEditModal from './sectionsManagementModal/AddEditModal';
import CustomFieldsModal from './sectionsManagementModal/CustomFieldsModal';
import MergeSectionModal from './sectionsManagementModal/MergeSectionModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Sections Management', to: PATHS.SECTIONS_MANAGEMENT },
];

const SectionsManagement = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { channels } = useSelector((state) => state.dropdown.dropdownData);
  
  const [loading, setLoading] = useState(false);
  const [params, setParams] = useState({
    per_page: 30,
    page: 1,
    channel_id: null,
  });
  const [pagination, setPagination] = useState([]);
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [addEditCustomFields, setAddEditCustomFieldsModalOpen] =
    useState(false);
  const [isAddEditCustomFields, setIsAddEditCustomFields] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isMergeModalOpen, setIsMergeModalOpen] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [selectedChannelFilter, setSelectedChannelFilter] = useState(null);
  const [updatingSections, setUpdatingSections] = useState(new Set());

  const debounceTimerRef = useRef({});

  // Fetch channels on component mount
  const fetchChannels = useCallback(async () => {
    if (channels?.length === 0) {
      const res = await fetchPublications();
      if (res?.success) {
        dispatch(setDropdownChannelsList(res?.data));
      }
    }
  }, [channels, dispatch]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const response = await getSectionManagement(params);
    console.log('response', response);
    if (response.success) {
      setTableData(response.data);
      setPagination(response.pagination);
    } else {
      toast.error('Unable to fetch section management data');
    }
    setLoading(false);
  }, [params]);

  const fetchDataSilent = useCallback(async () => {
    const response = await getSectionManagement(params);

    if (response.success) {
      setTableData(response.data);
      setPagination(response.pagination);
    } else {
      console.error('Unable to fetch section management data silently');
    }
  }, [params]);


  const debouncedUpdateChannels = useCallback((sectionId, selectedChannels) => {
    if (debounceTimerRef.current[sectionId]) {
      clearTimeout(debounceTimerRef.current[sectionId]);
    }

    // Add section to updating set
    setUpdatingSections(prev => new Set([...prev, sectionId]));

    // Set new timer
    debounceTimerRef.current[sectionId] = setTimeout(async () => {
      try {
        const channelIds = selectedChannels.map(channel => channel.value);
        const response = await updateSectionChannels({
          id: sectionId,
          publication_ids: channelIds
        });

        if (response?.success) {
          // Update local state to reflect the change (already updated optimistically)
          setTableData(prevData =>
            prevData.map(item =>
              item.SEC_ID === sectionId
                ? { ...item, publications: selectedChannels }
                : item
            )
          );
          // Silently refetch data to ensure consistency (no loading spinner)
          fetchDataSilent();
        } else {
          toast.error('Failed to update section channels');
          // Revert the optimistic update on failure (no loading spinner)
          fetchDataSilent();
        }
      } catch (error) {
        console.error('Error updating channels:', error);
        toast.error('Failed to update section channels');
        // Revert the optimistic update on error (no loading spinner)
        fetchDataSilent();
      } finally {
        // Remove section from updating set
        setUpdatingSections(prev => {
          const newSet = new Set(prev);
          newSet.delete(sectionId);
          return newSet;
        });
      }
    }, 300); // Reduced to 300ms for better responsiveness
  }, [fetchDataSilent]);

  const handleChannelChange = useCallback((sectionId, selectedChannels) => {
    if (!sectionId || !Array.isArray(selectedChannels)) return;

    // Optimistic update - immediately update the UI
    setTableData(prevData =>
      prevData.map(item =>
        item.SEC_ID === sectionId
          ? { ...item, publications: selectedChannels }
          : item
      )
    );

    // Debounced API call to persist the changes
    debouncedUpdateChannels(sectionId, selectedChannels);
  }, [debouncedUpdateChannels]);

  const ChannelDropdownCell = useCallback(({ section }) => {
    const isUpdating = updatingSections.has(section?.SEC_ID);

    const channelOptions = (channels || []).map((channel) => ({
      value: channel.PUB_ID,
      label: channel.PUB_NAME,
    }));

    const currentChannels = (section?.publications || []).map((pub) => ({
      value: pub.PUB_ID,
      label: pub.PUB_NAME,
    }));

    return (
      <CustomSelect
        value={currentChannels}
        onChange={(e) => handleChannelChange(section?.SEC_ID, e.target.value)}
        options={channelOptions}
        isMultiple={true}
        placeholder="Channels"
        size="small"
        fullWidth={false}
        minWidth="200px"
        showSelectAll={false}
        searchable={true}
        hideSelectedValues={true}
        allowClear={false}
        loading={!channels || channels.length === 0 || isUpdating}
        disabled={!channels || channels.length === 0 || isUpdating}
      />
    );
  }, [channels, handleChannelChange, updatingSections]);

  ChannelDropdownCell.propTypes = {
    section: PropTypes.shape({
      SEC_ID: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      publications: PropTypes.arrayOf(
        PropTypes.shape({
          PUB_ID: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
          PUB_NAME: PropTypes.string,
        })
      ),
    }).isRequired,
  };

  const columns = useMemo(() => [
    {
      label: 'Section ID',
      key: 'SEC_ID',
      type: 'text',
      render: (value) => value?.SEC_ID || 'N/A',
    },
    {
      label: 'Color',
      key: 'SEC_COLOR',
      type: 'customHtml',
      render: (value) => {
        return (
          <Box
            sx={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: value?.SEC_COLOR,
              display: 'inline-block',
            }}
          />
        );
      },
    },
    {
      label: 'Section',
      key: 'SEC_NAME',
      type: 'text',
      render: (value) => value?.SEC_NAME || 'N/A',
    },
    {
      label: 'Secondary Language Translation ',
      key: 'SEC_INFO ',
      type: 'text',
      render: (value) => value?.SEC_INFO || 'N/A',
    },
    {
      label: 'Section Xml Name',
      key: 'SECTION_XML_NAME',
      type: 'text',
      render: (value) => value?.SECTION_XML_NAME || 'N/A',
    },

    {
      label: "Channels",
      key: "Channel",
      type: 'custom',
      render: (value) => <ChannelDropdownCell section={value} />,
    },

    {
      label: 'Reference',
      key: 'sec_reference',
      render: (value) => value?.sec_reference || 'N/A',
    },
    {
      label: 'Order',
      key: 'SEC_ORDER',
      type: 'number',
      render: (value) => value?.SEC_ORDER || 0,
    },
    {
      label: 'Description',
      key: 'SEC_DESCRIPTION',
      render: (value) => value?.SEC_DESCRIPTION || 'N/A',
    },
  ], []);

  const handleDelete = (item) => {
    setItemId(item.SEC_ID);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItemId(null);
  };


  // Fetch channels only once on mount
  useEffect(() => {
    fetchChannels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch data when params change
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Cleanup timers and updating state on unmount
  useEffect(() => {
    const currentTimers = debounceTimerRef.current;
    return () => {
      Object.values(currentTimers).forEach(timer => {
        if (timer) clearTimeout(timer);
      });
      setUpdatingSections(new Set());
    };
  }, []);

  const handleConfirmDelete = async () => {
    if (!itemId) return;
    const res = await deleteSectionManagement({ id: itemId });
    if (res?.success) {
      toast.success('Section deleted successfully');
      fetchData();
    } else {
      toast.error('Failed to delete section');
    }
    setItemId(null);
    setIsDeleteModalOpen(false);
  };

  const allIds = useMemo(() => tableData.map((item) => item.SEC_ID), [tableData]);

  const channelFilterOptions = useMemo(() => [
    { value: null, label: 'All Channels' },
    ...(channels || []).map((channel) => ({
      value: channel.PUB_ID,
      label: channel.PUB_NAME,
    }))
  ], [channels]);

  const handleReorder = async () => {
    setLoading(true);
    const response = await reorderSectionManagement();
    if (response?.success) {
      toast.success('Sections reordered successfully');
      fetchData();
    } else {
      toast.error('Failed to reorder sections');
    }
    setLoading(false);
  };

  const handleSectionModifyTime = async (id) => {
    setLoading(true);
    const response = await sectionModificationTime({ id });
    if (response?.success) {
      toast.success('Section modified time updated successfully');
      fetchData();
    } else {
      toast.error('Failed to update section modified time');
    }
    setLoading(false);
  }


  return (
    <>
      <Header
        title="Sections Management"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            onClick={() => {
              handleReorder();
            }}
          >
            Reorder All Sections
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            onClick={() => {
              if (selectedItems?.length < 2) {
                toast.error('Please select at least two section to merge');
              } else {
                setIsMergeModalOpen(true);
              }
            }}
          >
            Merge sections
          </CustomButton>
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
              setItemId(null)
              setAddEditModalOpen(true);
            }}
          >
            Add New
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
        <Box>
          <Box>
          <Box sx={{ maxWidth: '350px', marginBottom: '10px' }}>
            <CustomSelect
              value={selectedChannelFilter}
              onChange={(e) => {
                const selectedValue = e.target.value;
                setSelectedChannelFilter(selectedValue);
                setParams(prev => ({
                  ...prev,
                  channel_id: selectedValue?.value || null,
                  page: 1 // Reset to first page when filter changes
                }));
              }}
              options={channelFilterOptions}
              placeholder="Filter by Channel"
              size="medium"
              fullWidth={true}
              allowClear={true}
              showSelectAll={false}
              searchable={true}
              loading={!channels || channels.length === 0}
            />
          </Box>
          </Box>
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={true}
            hasCheckbox={true}
            authorIsActive={true}
            authorIsActiveFunction={(item) => {
              handleSectionModifyTime(item.SEC_ID)
            }}
            activateTitle="Update time stamp"
            onEdit={(item) => {
              setIsEdit(true);
              setItemId(item.SEC_ID)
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
              // Navigate to subsections management for this section
              navigate(PATHS.SUBSECTIONS_MANAGEMENT.replace(':parentId', item.SEC_ID));
            }}

            onCheckboxChange={(e, item) =>
              toggleItem(e, item.SEC_ID, selectedItems, setSelectedItems, allIds)
            }
            selectedItems={selectedItems}
            isSectionTable={true}
            checkedIDtype={'SEC_ID'}
            currentPage={params.page}
            totalPages={pagination?.total_pages}
            onPageChange={(event, page) => {
              event.preventDefault();
              console.log('page', page);
              setParams({ ...params, page });
            }}
            itemsPerPage={pagination?.per_page}
            totalItems={pagination?.total_items}
          />
          </Box>
      }

      {isDeleteModalOpen &&
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Section with ID: ${itemId}?`}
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
          id={itemId}
          fetchData={fetchData}
        />
      }
      {actionModalOpen &&
        <AddActionModal
          isModalOpen={actionModalOpen}
          setIsModalOpen={setActionModalOpen}
        />
      }
      {addEditCustomFields &&
        <CustomFieldsModal
          isEdit={isAddEditCustomFields}
          isModalOpen={addEditCustomFields}
          setIsModalOpen={setAddEditCustomFieldsModalOpen}
        />
      }
      {isMergeModalOpen &&
        <MergeSectionModal
          isModalOpen={isMergeModalOpen}
          setIsModalOpen={setIsMergeModalOpen}
          data={tableData.filter((item) => selectedItems.includes(item.SEC_ID))}
          fetchData={fetchData}
        />
      }
      {/* <WpModal isModalOpen={actionModalOpen} setIsModalOpen={setActionModalOpen} /> */}
    </>
  );
};

export default SectionsManagement;
