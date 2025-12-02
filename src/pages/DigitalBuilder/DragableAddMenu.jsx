import { Box, Typography } from '@mui/material';
import { PenLine, GripVertical } from 'lucide-react';
import PropTypes from 'prop-types';
import React from 'react';
import { useDrag, useDrop, DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import * as UiComponents from 'components/ui';
import palette from '../../theme/palette';

const ItemTypes = {
  LIST_ITEM: 'listItem',
};

const DraggableItem = ({ id, text, index, moveItem, hasEyeOff }) => {
  const ref = React.useRef(null);

  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.LIST_ITEM,
    item: () => ({ id, index }),
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: ItemTypes.LIST_ITEM,
    hover: (item, monitor) => {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      const hoverBoundingRect = ref.current?.getBoundingClientRect();

      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;

      const clientOffset = monitor.getClientOffset();

      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      moveItem(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const opacity = isDragging ? 0.4 : 1;
  drag(drop(ref));

  return (
    <Box
      ref={ref}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px',
        borderRadius: 1,
        marginBottom: '12px',
        cursor: 'move',
        opacity,
        backgroundColor: isDragging ? '#f5f5f5' : palette.primary[50],
        border: '1px solid #e0e0e0',
        transition: 'opacity 0.2s, background-color 0.2s',
        '&:last-child': {
          marginBottom: 0,
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <GripVertical size={20} color={palette.neutral[500]} />
        <Typography
          variant="body2"
          component="h4"
          fontWeight="400"
          letterSpacing={'-0.25px'}
          color={palette.variables.greyishBlue}
        >
          {text}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', gap: 10 }}>
        <UiComponents.CustomIconButton color="secondary">
          <PenLine size={20} />
        </UiComponents.CustomIconButton>
      </Box>
    </Box>
  );
};

const DragableAddMenu = ({ handleAddNewContent }) => {
  const [items, setItems] = React.useState([
    { id: 1, text: 'Home' },
    { id: 2, text: 'About' },
    { id: 3, text: 'Features' },
    { id: 4, text: 'Health' },
    { id: 5, text: 'Education' },
    { id: 6, text: 'Omanisation' },
  ]);

  const moveItem = (fromIndex, toIndex) => {
    const updatedItems = [...items];
    const [movedItem] = updatedItems.splice(fromIndex, 1);
    updatedItems.splice(toIndex, 0, movedItem);
    setItems(updatedItems);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <Box>
        {items.map((item, index) => (
          <DraggableItem
            key={item.id}
            id={item.id}
            text={item.text}
            index={index}
            moveItem={moveItem}
          />
        ))}
      </Box>
    </DndProvider>
  );
};

DraggableItem.propTypes = {
  id: PropTypes.number.isRequired,
  text: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  moveItem: PropTypes.func.isRequired,
};

DragableAddMenu.propTypes = {
  closePopup: PropTypes.func.isRequired,
  show: PropTypes.bool.isRequired,
  handleAddNewContent: PropTypes.func.isRequired,
};

export default DragableAddMenu;
