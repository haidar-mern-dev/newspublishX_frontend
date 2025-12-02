import { Box, Menu, MenuItem } from '@mui/material';
import { Globe, Copy, Paperclip } from 'lucide-react';
import PropTypes from 'prop-types';
import { PATHS } from '../../../routes/routePaths';
import { truncateText } from '../../../utils';
import CustomButton from '../../form/Button';

const GlobeMenu = ({
  anchorEl2,
  handleGlobeClick,
  handleGlobeClose,
  subStories,
  storyName,
  openPopupAction,
}) => (
  <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
    <CustomButton
      variant="text"
      color="primary"
      id="demo-customized-button"
      aria-controls={anchorEl2 ? 'demo-customized-menu' : undefined}
      aria-haspopup="true"
      aria-expanded={anchorEl2 ? 'true' : undefined}
      disableElevation
      onClick={handleGlobeClick}
      className="custom-select-action action-with-globe"
    >
      <span className="globe-icons">
        <Globe size={15} />
      </span>
      {subStories?.length > 0 ? (
        <>{truncateText(subStories[0]?.publication?.PUB_NAME, 20)}</>
      ) : (
        <>{truncateText(storyName ? storyName : 'Duplicate Story', 20)}</>
      )}
      {subStories?.length > 0 ? (
        <span className="globe-count">+{subStories?.length}</span>
      ) : (
        <span className="globe-count">1</span>
      )}
    </CustomButton>

    <Menu
      elevation={0}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      anchorEl={anchorEl2}
      open={Boolean(anchorEl2)}
      onClose={handleGlobeClose}
      sx={{
        '& .MuiPaper-root': {
          borderRadius: '4px',
          pointerEvents: 'auto',
          background: '#F5F8FF',
          border: '1px solid #DCDEE6',
        },
      }}
    >
      <MenuItem
        className="links-attachment links-copy"
        onClick={() => {
          openPopupAction('duplicate_article');
          handleGlobeClose();
        }}
      >
        <Copy size={18} />
        Create a copy
      </MenuItem>
      {subStories?.map((subStory) => (
        <MenuItem
          className="links-attachment"
          key={subStory.A_ID}
          onClick={() => {
            handleGlobeClose();
            window.location.href = `${PATHS.STORY}/${subStory.A_ID}`;
          }}
        >
          <Paperclip size={18} />
          {truncateText(subStory?.publication?.PUB_NAME, 20)}
        </MenuItem>
      ))}
    </Menu>
  </Box>
);

GlobeMenu.propTypes = {
  anchorEl2: PropTypes.object,
  handleGlobeClick: PropTypes.func.isRequired,
  handleGlobeClose: PropTypes.func.isRequired,
  subStories: PropTypes.array.isRequired,
  storyName: PropTypes.string.isRequired,
  openPopupAction: PropTypes.func.isRequired,
};

export default GlobeMenu; 