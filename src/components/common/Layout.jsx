import StarIcon from '@mui/icons-material/Star';
import {
  Box,
  Button,
  Typography,
  CssBaseline,
  Menu,
  MenuItem,
  Link as MuiLink,
  IconButton,
} from '@mui/material';
import { ListMinus } from 'lucide-react';
import { useCallback, useEffect, useState, useRef, memo } from 'react';
import 'assets/scss/common/Layout.scss';
import { useSelector, useDispatch } from 'react-redux';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { saveNavigation, saveQuickLinks } from 'store/actions/commonActions';
import { endPoints } from '../../api/endpoints';
import { getApiCall, postApiCall } from '../../api/methods';
import { PATHS } from '../../routes/routePaths';
import DrawerMenu from './DrawerMenu';

const Layout = memo(({ children }) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const isFetched = useRef(false);
  const { navigation, key, navigationStory } = useSelector(
    (state) => state.common
  );
  const quickLinks = useSelector((state) => state.common.quickLinks.items);
  const [headerHeight, setHeaderHeight] = useState(0);
  const adsVisible = useSelector((state) => state.common.adsVisible);
  const dispatch = useDispatch();

  useEffect(() => {
    const headerHeight = document.getElementById('headerHeight');

    setHeaderHeight(headerHeight?.offsetHeight);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const fetchQuickLinks = useCallback(async () => {
    const data = await getApiCall(endPoints.navigation.quickLinkMenu);
    dispatch(saveQuickLinks({ items: data?.data }));
  }, [dispatch]);

  const handleClose = () => {
    setOpen(false);
    setAnchorEl(null);
  };
  const handleClick = (event) => {
    fetchQuickLinks();
    setOpen((prev) => !prev);
    setAnchorEl(event.currentTarget);
  };
  const fetchStoriesNavigation = useCallback(async () => {
    const response = await getApiCall(endPoints.navigation.listNavigation);
    dispatch(saveNavigation({ items: response?.data, key: 'general' }));
    fetchQuickLinks();
  }, [dispatch, fetchQuickLinks]);

  useEffect(() => {
    if (!isFetched.current && !location.pathname.includes('story/')) {
      fetchStoriesNavigation();
      isFetched.current = true;
    }
  }, [fetchStoriesNavigation, location.pathname]);

  const handleStarMenuItem = async (body) => {
    try {
      await postApiCall(endPoints.navigation.listNavigationAddStar, body);
      fetchQuickLinks();
      fetchStoriesNavigation();
      setOpen(false);
      setAnchorEl(null);
    } catch (error) {
      fetchQuickLinks();
      console.error('Failed to unlink menu item:', error);
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <DrawerMenu
        open={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        navigationItems={
          key === 'general' ? navigation.items : navigationStory.items
        }
      />
      <Box className="quickNav">
        <Button
          variant="outlined"
          size="small"
          onClick={handleClick}
          sx={{ backgroundColor: '#fff' }}
          className="navTrigger"
        >
          <ListMinus size={20} />
        </Button>
        <Menu
          elevation={10}
          open={open}
          onClose={handleClose}
          anchorEl={anchorEl}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          className="subMenu quickNavMenu"
          sx={{
            height: '400px',
            '& .MuiPaper-root': {
              borderRadius: '8px',
              padding: '0',
              pointerEvents: 'auto',
            },
          }}
        >
          <Typography
            className="quickNavHead"
            variant="small"
            component="li"
            sx={{
              textAlign: 'center',
              margin: '0 auto',
              width: '100%',
            }}
          >
            Quick links
          </Typography>
          {quickLinks?.map((link) => {
            return (
              <MenuItem className="quick-links" key={link.icon}>
                <MuiLink
                  component={RouterLink}
                  onClick={handleClose}
                  to={link.to}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  {link.label}
                </MuiLink>
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStarMenuItem({
                      menu_item: `${link.to}`,
                      star: false,
                    });
                  }}
                  edge="end"
                >
                  <StarIcon sx={{ fontSize: '16px !important' }} color="warning" />
                </IconButton>
              </MenuItem>
            );
          })}
        </Menu>
      </Box>
      <Box
        component="main"
        // style={{ paddingTop: headerHeight }}
        className={`mainContent ${adsVisible ? 'ads-visible' : ''} ${location.pathname === PATHS.DIGITAL_BUILDER ||
            location.pathname.includes('paperless')
            ? 'builder-page'
            : ''
          } ${location.pathname.includes('main_list') ? 'noLeft' : ''} ${location.pathname.includes('stories') ||
            location.pathname.includes('media') ||
            location.pathname.includes('news_list') ||
            location.pathname.match(/\/story\/\d+\/events/) ||
            location.pathname.match(/\/story\/\d+\/event_detail\/\d+/)
            ? 'new-TopBar'
            : ''
          } ${false ? 'blue-stripe' : ''}`}
        sx={{ flexGrow: 1 }}
      >
        {children}
      </Box>
    </Box>
  );
});

Layout.displayName = 'Layout';

export default Layout;
