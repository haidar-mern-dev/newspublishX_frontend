import { Box, Drawer, Typography } from '@mui/material';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import PageManagementCard from '../../pageManagement/PageManagementCard';
import { CustomDrawer, CustomIconButton } from '../../ui';

const AllPagesModal = ({ open, handleClose }) => {
  const pageManageInitial = [
    {
      id: 1,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 2,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 3,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 4,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 5,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 6,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 7,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 8,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 9,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
    {
      id: 10,
      badgeCount: 2,
      title: 'PageTitle',
      imageUrl: '',
      status: 'active',
    },
  ];
  return (
    <Drawer anchor="top" open={open} onClose={handleClose}>
      <Box sx={{ padding: '46px 24px 24px' }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 0',
            position: 'sticky',
            top: '46px',
            zIndex: 1,
            backgroundColor: palette.background.default,
          }}
        >
          <Typography variant="h6" fontWeight={700}>
            All Pages
          </Typography>
          <CustomIconButton color="secondary" onClick={handleClose}>
            <X />
          </CustomIconButton>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            flexWrap: 'wrap',
            gap: 6,
          }}
        >
          {pageManageInitial.map((item, index) => (
            <PageManagementCard
              listStyle="grid"
              item={item}
              key={index}
              // onOptionSelect={(option) => handleOptionClick(option, item)}
            />
          ))}
        </Box>
      </Box>
    </Drawer>
  );
};

AllPagesModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default AllPagesModal;
