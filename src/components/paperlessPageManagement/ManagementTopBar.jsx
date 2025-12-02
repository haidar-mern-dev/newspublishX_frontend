import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import { ArrowLeftToLine, ChevronLeft, ChevronRight } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import {
  CustomCheckbox,
  CustomIconButton,
  CustomSelect,
  CustomSeperator,
} from '../ui';
import ViewAllPagesModal from './ViewAllModal';

const ManagementTopBar = ({ setAllPagesModalOpen, allPagesModalOpen }) => {
  const navigate = useNavigate();
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  const handleBackClick = () => {
    setIsConfirmationModalOpen(true);
  };

  const handleConfirm = () => {
    navigate(PATHS.PAGE_MANAGEMENT);
    setIsConfirmationModalOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        className="appBar appBarOverlap"
        color="default"
        sx={{ boxShadow: 'none', borderBottom: '1px solid #ddd' }}
      >
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Box>
            <CustomIconButton
              color="secondary"
              size="large"
              onClick={handleBackClick}
            >
              <ArrowLeftToLine />
            </CustomIconButton>
          </Box>
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <CustomSelect minWidth="240px" placeholder="Section" />
              <CustomSelect minWidth="240px" placeholder="Status" />
              <CustomSelect minWidth="240px" placeholder="Annotation By" />
              <CustomCheckbox label="Deleted" />
              <CustomCheckbox label="Ads" />
            </Box>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <CustomIconButton size="large" color="secondary">
                <ChevronLeft />
              </CustomIconButton>
              <Typography variant="body2" color={palette.neutral[800]}>
                1-1/50
              </Typography>
              <CustomIconButton size="large" color="secondary">
                <ChevronRight />
              </CustomIconButton>
            </Box>
            <CustomSeperator
              width="1px"
              height="30px"
              color={palette.neutral[200]}
            />
            <ViewAllPagesModal />
          </Box>
        </Toolbar>
      </AppBar>
      <ConfirmationModal
        open={isConfirmationModalOpen}
        handleClose={() => setIsConfirmationModalOpen(false)}
        title="Are you sure you want to quit?"
        message="You will lose all the changes you made in the page."
        confirmFunc={handleConfirm}
        confirmText="Yes, Quit"
      />
    </>
  );
};

ManagementTopBar.propTypes = {
  setAllPagesModalOpen: PropTypes.func.isRequired,
  allPagesModalOpen: PropTypes.bool.isRequired,
};

export default ManagementTopBar;
