import { Box, Drawer, Modal, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import 'assets/scss/ReusableModal.scss';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../theme/palette';
import { CustomIconButton } from '../ui';

const ReusableModal = ({
  open,
  handleClose,
  title,
  children,
  size = 720,
  extraClass,
  icon: Icon,
  iconFunction,
  showCloseIcon = true,
  bottomPadding = false,
  extraHeaderBtn,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (isMobile) {
    // Render Drawer for mobile
    return (
      <Drawer
        className={extraClass}
        anchor="bottom"
        open={open}
        onClose={handleClose}
        PaperProps={{
          className: `internalDrawer`,
          sx: {
            borderRadius: '16px 16px 0 0',
            padding: '16px',
            maxHeight: '70%',
            ...{ maxWidth: size },
          },
        }}
      >
        <Box
          className="drawerHeader"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography id="drawer-title" variant="h6" component="h2">
            {title}
          </Typography>
        </Box>
        {children}
      </Drawer>
    );
  }

  // Render Modal for larger screens
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      className={extraClass}
      slotProps={extraClass === 'login-prompt-modal' ? {
        backdrop: {
          style: {
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
          }
        }
      } : undefined}
    >
      <Box
        className="internalModal noScrollBar"
        sx={bottomPadding ? { ...{ maxWidth: size }, padding: '24px 24px 0px 24px' } : {...{ maxWidth: size }, padding: "24px"}}
      >
        <Box className="modalHeader">
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
            sx={{ display: 'flex', alignItems: 'center', gap: 4 }}
          >
            {Icon && (
              <CustomIconButton size="large">
                <Icon color={palette.neutral[500]} onClick={iconFunction} />
              </CustomIconButton>
            )}
            {title}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            {extraHeaderBtn}
            {showCloseIcon && (
              <CustomIconButton
                size="large"
                onClick={handleClose}
                sx={{ color: palette.cornflower[900] }}
              >
                <X size={20} />
              </CustomIconButton>
            )}
          </Box>
        </Box>
        {children}
      </Box>
    </Modal>
  );
};

ReusableModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  size: PropTypes.number,
  extraClass: PropTypes.string,
  icon: PropTypes.node,
  iconFunction: PropTypes.func,
  showCloseIcon: PropTypes.bool,
  bottomPadding: PropTypes.bool,
  extraHeaderBtn: PropTypes.node,
};

export default ReusableModal;
