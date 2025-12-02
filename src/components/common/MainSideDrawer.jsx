import {
  AppBar,
  Box,
  Container,
  Toolbar,
  Typography,
} from '@mui/material';
import 'assets/scss/MainSideDrawer.scss';
import { Expand, X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { CustomIconButton } from '../ui';

const MainSideDrawer = ({
  title,
  subtitle,
  closeClick,
  children,
  additionalParentClass,
  isExpandBtn = false,
  maxWidth = '100%',
}) => {
  const [fullScreen, setFullScreen] = useState(false);
  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch({ type: 'CLOSE_ALL_DRAWERS' });
    closeClick();
  };

  return (
    <Container
      sx={{ padding: '0 !important' }}
      maxWidth={maxWidth}
      className={`mainSideDrawer fullScreen ${
        fullScreen ? 'fullScreen' : ''
      } ${additionalParentClass}`}
    >
      <AppBar
        position="static"
        color="primary"
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
      >
        <Box flexGrow={1}>
          <Toolbar>
            <Typography variant="h6">{title}</Typography>
          </Toolbar>
        </Box>
        <Box className="closeIcon">
          <X onClick={handleClose} size={20} />
        </Box>
      </AppBar>
      <div className="content">
        <Box display={'flex'} alignItems={'center'} className="titleBlock">
          <Box>
            <Typography variant="h6" mr={4}>
              {subtitle ? subtitle : null}
            </Typography>
          </Box>
          {isExpandBtn && (
            <Box>
              <CustomIconButton
                variant="primary"
                onClick={() => setFullScreen(!fullScreen)}
              >
                <Expand display={'block'} size={20} />
              </CustomIconButton>
            </Box>
          )}
        </Box>
        {children} {/* Render the nested route's element here */}
      </div>
    </Container>
  );
};

MainSideDrawer.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  closeClick: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  additionalParentClass: PropTypes.string,
  isExpandBtn: PropTypes.bool,
  maxWidth: PropTypes.string,
};

export default MainSideDrawer;
