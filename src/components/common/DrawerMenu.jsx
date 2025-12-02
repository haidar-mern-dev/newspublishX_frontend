import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import * as Icons from 'lucide-react';
import { Settings } from 'lucide-react';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import smallLogo from 'assets/icons/smallLogo.svg';
import { logout } from 'store/actions/authActions';
import { endPoints } from '../../api/endpoints';
import { getApiCall, postApiCall } from '../../api/methods';
import i18n from '../../i18n';
import { PATHS } from '../../routes/routePaths';
import { openSelectedFilter, saveNavigation } from '../../store/actions/commonActions';
import { STORY_EDITOR_URL } from '../../utils/constants';
import { MENU_ITEMS } from '../../utils/constants/common';
import AIPanelModal from '../popups/AIPanelModal';
import AnalyticsModal from '../popups/AnalyticsModal';
import HelpModal from '../popups/Help';
import ProfileMenu from '../profile';
import { CustomImage } from '../ui';
import AIPanel from './AIPanel';
import Analytics from './Analytics';

const DrawerMenu = ({ navigationItems }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const navigationKey = useSelector((state) => state.common.key);
  const activeIds = useSelector((state) => state.common.activeIds);
  const story_id = activeIds.story_id;

  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [profileOpenMenu, setProfileOpenMenu] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [AIPanelOpen, setAIPanelOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mouseOverMenu, setMouseOverMenu] = useState(false);
  const [mouseOverSubMenu, setMouseOverSubMenu] = useState(false);
  const menuRef = useRef(null);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const menuElement = menuRef.current;
      const subMenuElement = document.querySelector('.MuiMenu-paper');

      const isOverMenu = menuElement?.contains(event.target);
      const isOverSubMenu = subMenuElement?.contains(event.target);

      if (!isOverMenu && !isOverSubMenu) {
        setOpenMenu(null);
        setMenuAnchorEl(null);
        setMouseOverMenu(false);
        setMouseOverSubMenu(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        closeAllMenus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileMenuRef]);

  const renderIcon = (iconName) => {
    const IconComponent = Icons[iconName];
    return IconComponent ? (
      <IconComponent color="white" />
    ) : (
      <Icons.Settings color="white" />
    );
  };

  const handleHelpClick = () => {
    setHelpOpen(true);
  };

  const handleMenuItemClick = useCallback(
    (event, item) => {
      const screenHeight = window.screen.height;
      const windowWidth = 400; // Set your desired width
      const windowHeight = screenHeight; // Full screen height
      event.stopPropagation();
      if (item?.link_type === 'DRAWER') {
        openRelevantDrawer(item);
      }
      else if (item?.to === "/ai_help") {
        handleHelpClick();
        return;
      }
      else if (item.to && item.to !== '') {
        let path = item.to;
        if (item?.link_type === 'POPUP') {
          openPopUp(item);
          if (path.includes('upload_popup')) {
            return;
          }
        }

        if (path.includes('publish_window')) {
          window.open(
            path,
            '_blank',
            `width=${windowWidth},height=${windowHeight}`
          );
          return;
        }

        if (path.includes('{story_id}') && story_id) {
          path = path.replace('{story_id}', story_id);
        }

        navigate(path);
        closeAllMenus();
      }
      dispatch(
        openSelectedFilter(item.label === 'New Story' ? 'Stories' : item.label)
      );
    },
    [navigate, openMenu, story_id]
  );

  const openRelevantDrawer = (item) => {
    const source = 'leftBar';
    if (item.to.endsWith('/WebStoryEditor/index.html')) {
      window.open(STORY_EDITOR_URL, '_blank');
    } else {
      dispatch({
        type: 'OPEN_DRAWER',
        payload: { drawerType: item.label, source: source },
      });
    }
  };

  const openPopUp = (item) => {
    dispatch({ type: 'OPEN_POPUP', payload: item.label });
  };

  const fetchStoriesNavigation = useCallback(async () => {
    const response = await getApiCall(endPoints.navigation.listNavigation);
    dispatch(saveNavigation({ items: response?.data, key: 'general' }));
  }, [dispatch]);

  const handleStarMenuItem = async (body) => {
    try {
      setLoading((prev) => !prev);
      await postApiCall(endPoints.navigation.listNavigationAddStar, body);
      fetchStoriesNavigation();
    } catch (error) {
      fetchStoriesNavigation();
      setLoading((prev) => !prev);
      console.error('Failed to star menu item:', error);
    }
  };

  // Close all menus
  const closeAllMenus = () => {
    setOpenMenu(null);
    setMenuAnchorEl(null);
    setProfileOpenMenu(false);
    setProfileAnchorEl(null);
    dispatch({ type: 'CLOSE_DRAWER' });
  };

  // Render Submenu Items
  const renderSubMenuItems = (sections, parentMenuLabel) => {
    return sections.map((section) => (
      <Box key={section.id} className="submenuSection">
        <MenuItem disabled className="submenuTitle">
          {section.title}
        </MenuItem>
        {section.items &&
          section.items.map((subItem) => {
            return (
              <Box
                key={subItem.id}
                className="submenuItemWrapper"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  position: 'relative',
                  '&:hover .starButton': {
                    visibility: 'visible',
                    opacity: 1,
                  },
                }}
              >
                <MenuItem
                  onClick={(event) => {
                    handleMenuItemClick(event, subItem);
                  }}
                  className="submenuItem"
                  sx={{ flex: 1 }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ListItemText primary={subItem.label} />
                    {(parentMenuLabel === 'Print' || MENU_ITEMS.includes(subItem.label)) && (
                      <Box
                        sx={{
                          bgcolor: 'orange',
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                        }}
                      />
                    )}
                  </Box>
                  <ListItemIcon
                    sx={{
                      visibility: 'hidden', // Initially hidden
                      opacity: 0, // Smooth transition
                      transition: 'visibility 0.2s, opacity 0.2s',
                    }}
                    className="starButton"
                  >
                    <IconButton
                      onClick={(e) => {
                        e.stopPropagation();
                        subItem.is_starred = !subItem.is_starred;
                        handleStarMenuItem({
                          menu_item: `${subItem.to}`,
                          star: subItem.is_starred,
                        });
                      }}
                      edge="end"
                    >
                      {subItem.is_starred ? (
                        <StarIcon sx={{ fontSize: '16px !important' }} color="primary" />
                      ) : (
                        <StarBorderIcon sx={{ fontSize: '16px !important' }} />
                      )}
                    </IconButton>
                  </ListItemIcon>
                </MenuItem>
              </Box>
            );
          })}
      </Box>
    ));
  };

  const handleMenuMouseEnter = useCallback((event, item) => {
    if (item.sections?.length > 0) {
      setMouseOverMenu(true);
      setMenuAnchorEl(event.currentTarget);
      setOpenMenu(item.id);
    }
  }, []);

  const handleMenuMouseLeave = useCallback(() => {
    setMouseOverMenu(false);
    if (!mouseOverSubMenu) {
      setOpenMenu(null);
      setMenuAnchorEl(null);
    }
  }, [mouseOverSubMenu]);

  const handleSubMenuMouseEnter = useCallback(() => {
    setMouseOverSubMenu(true);
  }, []);
  const handleSubMenuMouseLeave = useCallback(() => {
    setMouseOverSubMenu(false);
    if (!mouseOverMenu) {
      setOpenMenu(null);
      setMenuAnchorEl(null);
    }
  }, [mouseOverMenu]);

  const drawerContent = () => (
    <List className="menuList" ref={menuRef}>
      {navigationItems?.map((item) => (
        <ListItem
          key={item.id}
          className="menuButton"
          sx={{ position: 'relative' }}
          onClick={(e) => handleMenuItemClick(e, item)}
          onMouseEnter={(e) => handleMenuMouseEnter(e, item)}
          onMouseLeave={handleMenuMouseLeave}
        >
          <ListItemIcon>
            {renderIcon(item.icon) || <Settings color="white" />}
          </ListItemIcon>
          <ListItemText primary={item.label} />

          {item.sections && (
            <Menu
              anchorEl={menuAnchorEl}
              open={openMenu === item.id}
              onClose={closeAllMenus}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              className="subMenu"
              MenuListProps={{
                onMouseEnter: handleSubMenuMouseEnter,
                onMouseLeave: handleSubMenuMouseLeave,
                sx: {
                  pointerEvents: 'auto',
                  '& .MuiMenuItem-root': {
                    minWidth: '180px',
                  },
                },
              }}
              sx={{
                pointerEvents: 'none',
                '& .MuiPaper-root': {
                  padding: '0',
                  pointerEvents: 'auto',
                  zIndex: 1400,
                },
              }}
              slotProps={{
                paper: {
                  sx: {
                    zIndex: 1400,
                  },
                },
              }}
            >
              {renderSubMenuItems(item.sections, item.label)}
            </Menu>
          )}
        </ListItem>
      ))}
    </List>
  );

  const handleLanguageChange = (lng) => {
    const { value } = lng;
    i18n.changeLanguage(value);
    localStorage.setItem('appLanguage', value);
    closeAllMenus();
  };

  // Profile Menu Handlers
  const showProfileMenu = (event) => {
    setProfileAnchorEl(event.currentTarget);
    setProfileOpenMenu(true);
  };

  const doLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      {isMobile ? (
        navigationKey !== 'story' && (
          <Drawer
            anchor="bottom"
            open
            variant="permanent"
            className="drawerMenu"
          >
            <Box sx={{ padding: 2 }}>{drawerContent()}</Box>
          </Drawer>
        )
      ) : location.pathname === PATHS.DIGITAL_BUILDER ? (
        ''
      ) : (
        <Drawer
          className="drawerMenu"
          variant="permanent"
          open
          sx={{
            width: '84px',
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: '84px',
              transition: 'width 0.3s',
              overflowX: 'hidden',
            },
          }}
        >
          <Box
            className="smallLogo"
            onClick={() => {
              navigate(PATHS.STORIES_LIST);
            }}
          >
            <CustomImage src={smallLogo} alt="Small Logo" />
          </Box>
          <Box className="menuItems">{drawerContent()}</Box>
          <Box className="menuFooter">
            <AIPanel setAIPanelOpen={setAIPanelOpen} />
            <Analytics setAnalyticsOpen={setAnalyticsOpen} />
            <ProfileMenu
              handleLanguageChange={handleLanguageChange}
              doLogout={doLogout}
              showProfileMenu={showProfileMenu}
              closeAllMenus={closeAllMenus}
              profileOpenMenu={profileOpenMenu}
              profileAnchorEl={profileAnchorEl}
              profileMenuRef={profileMenuRef}
            />
          </Box>
        </Drawer>
      )}
      {analyticsOpen && (
        <AnalyticsModal
          open={analyticsOpen}
          onClose={() => setAnalyticsOpen(false)}
        />
      )}
      {AIPanelOpen && (
        <AIPanelModal
          open={AIPanelOpen}
          onClose={() => setAIPanelOpen(false)}
        />
      )}

      {
        helpOpen && (
          <HelpModal
            open={helpOpen}
            onClose={() => setHelpOpen(false)}
          />
        )
      }
    </>
  );
};

DrawerMenu.propTypes = {
  navigationItems: PropTypes.array.isRequired,
};

export default DrawerMenu;
