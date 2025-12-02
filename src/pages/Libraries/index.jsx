import { Box, Container } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';

import Header from 'components/common/Header';

import LibrariesFilter from '../../components/libraries/LibrariesFilter';
import LibrariesRightPanel from '../../components/libraries/LibrariesRightPanel';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import LibrariesItem from '../../components/popups/Libraries/LibrariesItem';
import LibrariesUploadModal from '../../components/popups/Libraries/LibrariesUploadModal';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const Libraries = () => {
  const breadcrumbs = [
    { label: 'Print', to: PATHS.STORIES_LIST },
    { label: 'Libraries', to: PATHS.TEMPLATES },
  ];
  const [librariesInfoToggle, setLibrariesInfoToggle] = useState(false);

  const [librariesUploadModal, setLibrariesUploadModal] = useState(false);
  const [selectedLibrary, setSelectedLibrary] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    console.log(selectedLibrary);
  };

  return (
    <>
      <Header title="Libraries" breadcrumbs={breadcrumbs}>
        <Box>
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            startIcon={<Plus size={16} />}
            // onClick={() => setLibrariesUploadModal(true)}
          >
            Sync To Preview Server
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            startIcon={<Plus size={16} />}
            onClick={() => {
              setLibrariesUploadModal(true);
              setIsEdit(false);
            }}
          >
            Upload
          </UiComponents.CustomButton>
        </Box>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <Box display="flex">
            <Box width={'100%'}>
              <LibrariesFilter
                setLibrariesUploadModal={setLibrariesUploadModal}
              />
              <Box className="templates-cards">
                <LibrariesItem
                  setLibrariesInfoToggle={setLibrariesInfoToggle}
                  setIsDeleteModalOpen={setIsDeleteModalOpen}
                  setLibrariesUploadModal={setLibrariesUploadModal}
                  setSelectedLibrary={setSelectedLibrary}
                  setIsEdit={setIsEdit}
                />
              </Box>
            </Box>
            {librariesInfoToggle && (
              <Box className="ai-right-box">
                <LibrariesRightPanel
                  setLibrariesInfoToggle={setLibrariesInfoToggle}
                  setLibrariesUploadModal={setLibrariesUploadModal}
                  setIsEdit={setIsEdit}
                />
              </Box>
            )}
          </Box>
        </>
      </Container>

      {librariesUploadModal && (
        <LibrariesUploadModal
          open={librariesUploadModal}
          isEdit={isEdit}
          handleClose={() => setLibrariesUploadModal(false)}
        />
      )}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Library with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default Libraries;
