import { ListItem, ListItemText, IconButton } from '@mui/material';
import { Delete } from 'lucide-react';
import PropTypes from 'prop-types';
import { useDrag, useDrop } from 'react-dnd';

const DraggableItem = ({ item, index, onDelete, onMove }) => {
  const [, drag] = useDrag({
    type: 'ITEM',
    item: { index },
  });

  const [, drop] = useDrop({
    accept: 'ITEM',
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        onMove(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  return (
    <ListItem
      ref={(node) => drag(drop(node))}
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid #ddd',
        cursor: 'move',
      }}
    >
      <ListItemText primary={item?.label} />
      <IconButton onClick={() => onDelete(item?.id)}>
        <Delete />
      </IconButton>
    </ListItem>
  );
};

DraggableItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onDelete: PropTypes.func.isRequired,
  onMove: PropTypes.func.isRequired,
};

export default DraggableItem; 