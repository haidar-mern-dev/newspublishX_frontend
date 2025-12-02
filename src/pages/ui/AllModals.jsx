import { Box, Typography } from '@mui/material';
import React, { useState } from 'react';

import Header from '../../components/common/Header';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import StoriesFilterModal from '../../components/popups/StoriesAndMedia/StoriesFilterModal';
import * as UiComponents from '../../components/ui';

const AllModals = () => {
  const [openedPopup, setOpenedPopup] = useState(false);
  const [isConfirmationModal, setIsConfirmationModal] = useState(false);
  const openStoriesFilterModal = () => {
    setOpenedPopup(true);
  };
  const closeStoriesFilterModal = () => {
    setOpenedPopup(false);
  };
  return (
    <React.Fragment>
      <Header title="All Modals" />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Box>
          <Typography variant="h5" fontWeight="600" component="h4" mb={4}>
            Stories Filter Modal
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 4,
            }}
          >
            <UiComponents.CustomButton
              variant="contained"
              onClick={openStoriesFilterModal}
            >
              Open Stories Filter Modal
            </UiComponents.CustomButton>

            <StoriesFilterModal
              closePopup={closeStoriesFilterModal}
              show={openedPopup}
            />
          </Box>
        </Box>
        <Box>
          <Typography variant="h5" fontWeight="600" component="h4" mb={4}>
            Confirmation Modal
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 4,
            }}
          >
            <UiComponents.CustomButton
              variant="contained"
              onClick={() => setIsConfirmationModal(true)}
            >
              Open Stories Filter Modal
            </UiComponents.CustomButton>

            <ConfirmationModal
              handleClose={() => setIsConfirmationModal(false)}
              open={isConfirmationModal}
              title="Delete This task"
              message="Are you sure you want to delete this task?"
              confirmFunc={() => console.log('Confirmation triggered')}
              confirmText="Delete"
            />
          </Box>
        </Box>
      </Box>
    </React.Fragment>
  );
};

export default AllModals;
