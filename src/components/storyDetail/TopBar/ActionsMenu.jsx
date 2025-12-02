import { Box, Menu, MenuItem, CircularProgress } from '@mui/material';
import { ChevronDown } from 'lucide-react';
import PropTypes from 'prop-types';
import CustomButton from '../../form/Button';

const ActionsMenu = ({
  anchorEl,
  handleClick,
  handleClose,
  storyActions,
  actionLoading,
  handleClickAction,
}) => (
  <Box
    sx={{
      flexGrow: 1,
      display: 'flex',
      justifyContent: 'center',
      marginLeft: '10px',
    }}
  >
    <CustomButton
      variant="text"
      color="primary"
      id="demo-customized-button"
      aria-controls={anchorEl ? 'demo-customized-menu' : undefined}
      aria-haspopup="true"
      aria-expanded={anchorEl ? 'true' : undefined}
      disableElevation
      onClick={handleClick}
      className="custom-select-action"
      endIcon={<ChevronDown />}
    >
      Select Actions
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
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={handleClose}
      sx={{
        '& .MuiPaper-root': {
          borderRadius: '4px',
          pointerEvents: 'auto',
          border: '1px solid #DCDEE6',
        },
      }}
    >
      {actionLoading ? (
        <MenuItem
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '200px',
          }}
        >
          <CircularProgress size={20} />
        </MenuItem>
      ) : (
        storyActions?.map((action) => (
          <MenuItem
            key={action.id}
            onClick={() => handleClickAction(action)}
            disableRipple
          >
            {action.label}
          </MenuItem>
        ))
      )}
    </Menu>
  </Box>
);

ActionsMenu.propTypes = {
  anchorEl: PropTypes.object,
  handleClick: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  storyActions: PropTypes.array.isRequired,
  actionLoading: PropTypes.bool.isRequired,
  handleClickAction: PropTypes.func.isRequired,
};

export default ActionsMenu; 