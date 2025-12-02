import {
  Avatar,
  Box,
  FormControl,
  ListItem,
  ListItemIcon,
  Menu,
  MenuItem,
} from '@mui/material';
import PropTypes from 'prop-types';
import { Suspense } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import useContent from '../../utils/contentManager';
import Images from '../../utils/images';
import { CustomSelect } from '../ui';

function ProfileMenu({
  doLogout,
  showProfileMenu,
  closeAllMenus,
  profileOpenMenu,
  profileAnchorEl,
  profileMenuRef,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const content = useContent();

  const downloadedLanguages = useSelector(
    (state) => state.language.downloadedLanguages
  );
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );

  const handleLanguageChange = async (event) => {
    const selectedLang = downloadedLanguages.find(
      (lang) => lang.initials.toLowerCase() === event.target.value
    );

    if (selectedLang) {
      try {
        const response = await fetch(selectedLang.languageFile);
        const translations = await response.json();
        dispatch({
          type: 'SET_LANGUAGE',
          payload: {
            currentLanguage: selectedLang.initials.toLowerCase(),
            translations: translations,
            direction: selectedLang.direction,
          },
        });

        toast.success(`Language changed to ${selectedLang.language}`);
      } catch (error) {
        console.error('Error changing language:', error);
        toast.error('Failed to change language');
      }
    }
  };
  const handleAboutClick = () => {
    navigate('/about');
  };
  const handleEditProfileClick = () => {
    navigate('/edit_profile');
  };

  return (
    <ListItem
      className="menuAvatar"
      button
      onMouseEnter={showProfileMenu}
      onMouseLeave={closeAllMenus}
    >
      <ListItemIcon>
        <Suspense
          fallback={<div style={{ width: '24px', height: '24px' }}></div>}
        >
          <Avatar alt="User Avatar" src={Images.demoUserProfile} />
        </Suspense>
      </ListItemIcon>
      <Menu
        open={profileOpenMenu}
        anchorEl={profileAnchorEl}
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
        ref={profileMenuRef}
      >
        <Box
          sx={{
            minWidth: '180px',
            padding: '8px',
          }}
          className="avtar-dropdown"
        >
          {downloadedLanguages.length > 0 && (
            <FormControl fullWidth variant="outlined" sx={{ mb: 1 }}>
              <CustomSelect
                label="Language"
                value={currentLanguage}
                onChange={handleLanguageChange}
                options={downloadedLanguages.map((lang) => ({
                  label: lang.language,
                  value: lang.initials.toLowerCase(),
                }))}
              />
            </FormControl>
          )}
          <MenuItem className="submenuItem" onClick={handleEditProfileClick}>
            <span>Edit Profile</span>
          </MenuItem>
          <MenuItem className="submenuItem" onClick={handleAboutClick}>
            <span>About</span>
          </MenuItem>
          <MenuItem className="submenuItem" onClick={doLogout}>
            <span> {content.auth.logout()}</span>
          </MenuItem>
        </Box>
      </Menu>
    </ListItem>
  );
}

ProfileMenu.propTypes = {
  handleLanguageChange: PropTypes.func.isRequired,
  doLogout: PropTypes.func.isRequired,
  showProfileMenu: PropTypes.func.isRequired,
  closeAllMenus: PropTypes.func.isRequired,
  profileOpenMenu: PropTypes.bool.isRequired,
  profileAnchorEl: PropTypes.object,
  profileMenuRef: PropTypes.object,
};

export default ProfileMenu;
