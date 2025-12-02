import { Box, Button } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';

const Header = ({
  title,
  breadcrumbs,
  isBackButton = false,
  children,
  customClass = '',
}) => {
  const navigate = useNavigate();
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
  return (
    <AppBar position="fixed" className={`${customClass} appBar`}>
      <Toolbar style={{ padding: '12px 24px' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Breadcrumbs breadcrumpsData={breadcrumbs} />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              marginTop: '4px',
              gap: '12px',
            }}
          >
            {isBackButton && (
              <Button
                onClick={() => navigate(-1)}
                variant="contained"
                color="primary"
                size="small"
                aria-label="go-back"
                sx={{
                  width: '24px',
                  height: '24px',
                  minWidth: '24px',
                  padding: '0',
                  borderRadius: '50%',
                }}
              >
                {currentLanguage === 'ar' ? (
                  <ChevronRight size={18} />
                ) : (
                  <ChevronLeft size={18} />
                )}
              </Button>
            )}
            <h1>{title}</h1>
          </Box>
        </Box>
        <Box className="appBarRight">{children}</Box>
      </Toolbar>
    </AppBar>
  );
};

Header.propTypes = {
  title: PropTypes.string.isRequired,
  breadcrumbs: PropTypes.arrayOf(PropTypes.object),
  children: PropTypes.node,
  isBackButton: PropTypes.bool,
};

export default Header;
