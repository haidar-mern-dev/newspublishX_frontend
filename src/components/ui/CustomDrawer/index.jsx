import { Box, Drawer, Typography } from '@mui/material';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import * as UiComponents from '../index';

const CustomDrawer = (props) => {
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );

  const {
    title,
    open,
    handleClose,
    children,
    align = currentLanguage === 'ar' ? 'left' : 'right',
    maxWidth = '400px',
    variant = 'temporary',
  } = props;

  const wrapper = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };
  return (
    <Drawer anchor={align} open={open} onClose={handleClose} variant={variant}>
      <div className="drawerMain filterDrawer" style={{ maxWidth: maxWidth }}>
        <Box className="filter-top-event" sx={wrapper}>
          <Typography
            className="formSectionTitle"
            variant="h5"
            fontWeight={700}
            letterSpacing="-0.5px"
          >
            {title}
          </Typography>

          <UiComponents.CustomIconButton size="large" onClick={handleClose}>
            <X />
          </UiComponents.CustomIconButton>
        </Box>
        {children}
      </div>
    </Drawer>
  );
};

CustomDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  align: PropTypes.string,
  title: PropTypes.string.isRequired,
  maxWidth: PropTypes.string,
  variant: PropTypes.string,
};

export default CustomDrawer;
