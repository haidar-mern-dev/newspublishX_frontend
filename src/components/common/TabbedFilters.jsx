import { Box, Tab, Tabs, Typography } from '@mui/material';
import 'assets/scss/TabbedFilters.scss';
import { EllipsisVertical } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ReusableModal from 'components/common/ReusableModal';
import DynamicForm from 'components/form/DynamicForm';
import { useFilters } from '../../hooks/useFilters';
import { CustomBadge, CustomTooltip, CustomIconButton } from '../ui';
import DraggableList from './DraggableList';

const Filters = ({ editableFilters, broadcastActiveTab }) => {
  const [updatedFilters, setUpdatedFilters] = useState([]);
  const [addEditMode, setAddEditMode] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const selectedItem = useSearchParams()[0]?.get('filter_category');

  // Use the custom hook for filters
  const {
    filters,
    fields,
    activeTab,
    updateOrder,
    deleteFilter,
    updateActiveTab,
  } = useFilters(selectedItem);

  const handleChangeItem = (event) => {
    const { name, value } = event.target;
    setEditItem((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleChange = (event, newValue) => {
    updateActiveTab(newValue);
  };

  useEffect(() => {
    broadcastActiveTab(activeTab);
  }, [activeTab, broadcastActiveTab]);

  const handleSave = (formData) => {
    setAddEditMode(false);
    setEditItem(null);
  };

  const openModal = () => {
    setIsModalOpen(true);
    if (editableFilters && updatedFilters.length === 0) {
      setUpdatedFilters(Array.from(filters));
    }
  };

  const intiateEditItem = (item) => {
    setEditItem(item);
    setAddEditMode(true);
  };
  return (
    <>
      <Box sx={{ display: 'flex', mb: 2, flexDirection: 'row' }}>
        <Box className="tabsPanel" sx={{ flexGrow: 1 }}>
          <Tabs
            aria-label="Stories filter"
            onChange={handleChange}
            scrollButtons="auto"
            className="tabsPanel"
            variant="scrollable"
            value={activeTab}
            sx={{
              maxWidth: '100%',
            }}
          >
            {filters?.map((tab, index) => (
              <Tab
                key={index}
                value={tab.f_id}
                label={
                  <div>
                    {tab.f_name} <CustomBadge size="small" label={tab.count} />
                  </div>
                }
              />
            ))}
          </Tabs>
        </Box>
        {editableFilters && (
          <>
            <Box>
              <CustomTooltip title="Manage filters">
                <CustomIconButton variant="outline" onClick={() => openModal()}>
                  <EllipsisVertical />
                </CustomIconButton>
              </CustomTooltip>
            </Box>
            {isModalOpen && (
              <ReusableModal
                open={isModalOpen}
                handleClose={() => setIsModalOpen(false)}
                title={`Manage ${selectedItem} Filters`}
              >
                {!addEditMode ? (
                  <DraggableList
                    initialList={updatedFilters}
                    setEditItem={intiateEditItem}
                    updateOrder={updateOrder}
                    deleteItem={(filter) => {
                      deleteFilter(filter.f_id);
                      setIsModalOpen(false);
                    }}
                  />
                ) : (
                  <>
                    <Typography variant="h6" gutterBottom>
                      {editItem ? 'Edit Filter' : 'Add New Filter'}
                    </Typography>
                    {fields.sections && fields.sections.length > 0 && (
                      <Box className="formPad noPad noBg">
                        <DynamicForm
                          formFields={fields}
                          handleChange={handleChangeItem}
                          initialValues={editItem}
                          onSave={handleSave}
                        />
                      </Box>
                    )}
                  </>
                )}
              </ReusableModal>
            )}
          </>
        )}
      </Box>
    </>
  );
};

Filters.propTypes = {
  editableFilters: PropTypes.bool.isRequired,
  broadcastActiveTab: PropTypes.func.isRequired,
};

export default Filters;
