import { ListItem, ListItemText } from '@mui/material';
import PropTypes from 'prop-types';

function AIPanel({ setAIPanelOpen }) {
  return (
    <ListItem sx={{ color: 'orange' }} className="menuButton" onClick={() => setAIPanelOpen(true)}>
      <ListItemText primary="AI" />
    </ListItem>
  );
}

AIPanel.propTypes = {
  setAIPanelOpen: PropTypes.func.isRequired,
};

export default AIPanel;