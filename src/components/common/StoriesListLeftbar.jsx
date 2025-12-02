import {
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
} from '@mui/material';

import PropTypes from 'prop-types';
import { useState } from 'react';

const StoriesListLeftbar = ({ items = [] }) => {
  const [selectedItem, setSelectedItem] = useState(null);

  // Find the object with the title "Stories"
  const storiesItem = items.find((item) => item.title === 'Stories');
  const children = storiesItem ? storiesItem.children : [];

  // Handle item click
  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  return (
    <Box>
      <Box
        style={{
          position: 'sticky',
          top: 0,
          backgroundColor: '#fff',
          padding: '10px 0',
          zIndex: 1,
        }}
      >
        <Typography variant="h6">Stories List</Typography>
      </Box>

      {items.length > 0 ? (
        <Box
          style={{
            overflowY: 'auto',
            backgroundColor: '#fff',
            paddingTop: '10px',
          }}
        >
          {items.map((child) => (
            <ListItem
              key={child.id}
              className="listItemClickable"
              sx={{ pl: 2, pr: 0 }}
              onClick={() => handleItemClick(child)} // When item is clicked
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                {child.icon && <ListItemIcon mr={1}>{child.icon}</ListItemIcon>}
                <ListItemText primary={child.title} />
              </Box>
            </ListItem>
          ))}
        </Box>
      ) : (
        <p>No stories available</p>
      )}
    </Box>
  );
};

StoriesListLeftbar.propTypes = {
  items: PropTypes.array.isRequired,
};

export default StoriesListLeftbar;
