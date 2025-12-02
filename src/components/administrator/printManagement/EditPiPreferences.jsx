import {
  Grid,
  Typography,
  Divider,
  Box,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { useModalState } from '../../../hooks/useModalState';
import { usePiPreferences } from '../../../hooks/usePiPreferences';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import QuickNavigation from '../../ui/CustomQuickNavigation';

import MenuSection from './components/MenuSection';
import PreferenceSection from './components/PreferenceSection';
import TagsSection from './components/TagsSection';
import AddEditModal from './piPreferenceModal/AddEditModal';
import { 
  menuItemsData, 
  tableColumns, 
  tableDummyData, 
  navItemsData,
  preferenceSections 
} from './piPreferencesData';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Pi Preferences', to: PATHS.PLUGINS_PREFERENCES },
  { label: 'Edit' },
];

const EditPiPreferences = () => {
  const navigate = useNavigate();
  
  // Custom hooks for form and modal state management
  const {
    formik,
    menuData,
    formData,
    handleMenuDataChange,
    handleFormDataChange,
  } = usePiPreferences();

  const {
    isDeleteModalOpen,
    deleteItem,
    editPrint,
    printModal,
    openDeleteModal,
    closeDeleteModal,
    openEditModal,
    openAddModal,
    closePrintModal,
    handleConfirmDelete,
  } = useModalState();

  return (
    <>
      <Header title="Edit Pi Preferences" breadcrumbs={breadCrumbs}>
        <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <CustomButton
            color="primary"
            type="submit"
            disabled={formik.isSubmitting}
            onClick={formik.handleSubmit}
          >
            {formik.isSubmitting ? 'Saving...' : 'Save'}
          </CustomButton>
          <CustomButton
            variant="outlined"
            onClick={() => navigate(PATHS.PLUGINS_PREFERENCES)}
          >
            Cancel
          </CustomButton>
        </Box>
      </Header>

      <Grid container spacing={8}>
        <Grid item xs={4}>
          <QuickNavigation title="Quick Navigation" items={navItemsData} />
        </Grid>
        
        <Grid item xs={8}>
          <Box sx={{ position: 'relative', height: '80vh', overflowY: 'auto' }}>
            <form onSubmit={formik.handleSubmit}>
              <MenuSection
                formik={formik}
                menuData={menuData}
                menuItems={menuItemsData}
                onMenuDataChange={handleMenuDataChange}
              />

              <TagsSection
                columns={tableColumns}
                data={tableDummyData}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
                onAddNew={openAddModal}
              />

              <Typography
                variant="h6"
                className="sectionTitle"
                sx={{ marginBottom: '8px' }}
                id="preferences"
              >
                Manage Plugin Preferences
              </Typography>
              <Divider sx={{ margin: '12px 0px' }} />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {preferenceSections.map((section) => (
                  <PreferenceSection
                    key={section.id}
                    section={section}
                    formData={formData}
                    onFormDataChange={handleFormDataChange}
                  />
                ))}
              </Box>
            </form>
          </Box>
        </Grid>
      </Grid>

      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={closeDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Pi Preference with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />

      <AddEditModal
        isEdit={editPrint}
        isModalOpen={printModal}
        setIsModalOpen={closePrintModal}
      />
    </>
  );
};

export default EditPiPreferences; 