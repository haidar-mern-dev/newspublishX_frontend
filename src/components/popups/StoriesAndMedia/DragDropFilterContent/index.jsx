import { Box, CircularProgress, Typography } from '@mui/material';
import {
  Plus,
  Eye,
  Star,
  PenLine,
  Trash2,
  EyeOff,
  GripVertical,
} from 'lucide-react';
import PropTypes from 'prop-types';
import React from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useSelector, useDispatch } from 'react-redux';
import {
  setEditManageStoriesFilters,
  setFilterContent,
} from '../../../../store/actions/storiesMediaActions';
import palette from '../../../../theme/palette';
import * as UiComponents from '../../../ui';

const ItemTypes = {
  LIST_ITEM: 'listItem',
};

const DraggableItem = ({
  id,
  text,
  item,
  index,
  moveItem,
  isVisible,
  onToggleEyeOff,
  handleOperation,
  isDefault,
  handleStarOperation,
  handleAddNewContent,
  disableDragDrop,
}) => {
  const ref = React.useRef(null);
  const dispatch = useDispatch();
  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.LIST_ITEM,
    item: { id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: !disableDragDrop, // <-- Use prop here
  });

  const [, drop] = useDrop({
    accept: ItemTypes.LIST_ITEM,
    hover: (draggedItem) => {
      if (!ref.current) return;
      const dragIndex = draggedItem.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;

      moveItem(dragIndex, hoverIndex, draggedItem);
      draggedItem.index = hoverIndex;
    },
    canDrop: !disableDragDrop, // <-- Use prop here
  });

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
        cursor: 'grab',
        opacity: isDragging ? 0.6 : 1,
        backgroundColor: isDragging ? '#fafafa' : palette.primary[50],
        border: '1px solid #e0e0e0',
        mb: 1,
        transition: 'all 0.2s ease',
        '&:hover': {
          backgroundColor: palette.primary[100],
          transform: 'translateY(-1px)',
          boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {!disableDragDrop && (
          <GripVertical size={20} color={palette.neutral[500]} />
        )}
        <Typography
          variant="body2"
          component="h4"
          fontWeight="600"
          color={palette.variables.greyishBlue}
        >
          {text}
        </Typography>
      </Box>

      {/* Action buttons */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <UiComponents.CustomIconButton
          color="secondary"
          onClick={() => onToggleEyeOff(item, id, !isVisible)}
          title={isVisible ? 'Hide' : 'Show'}
        >
          {isVisible ? (
            <Eye size={20} />
          ) : (
            <EyeOff color={palette.error[500]} size={20} />
          )}
        </UiComponents.CustomIconButton>

        <UiComponents.CustomIconButton
          color="secondary"
          onClick={() => handleStarOperation(item, id, !isDefault)}
          title={isDefault ? 'Unset Default' : 'Set Default'}
        >
          {isDefault ? (
            <Star
              size={20}
              color={palette.warning[500]}
              fill={palette.warning[500]}
            />
          ) : (
            <Star size={20} />
          )}
        </UiComponents.CustomIconButton>
        <UiComponents.CustomIconButton color="secondary">
          <PenLine
            onClick={() => {
              handleAddNewContent(true); // this is edit value
              console.log(item, "item xx");
              dispatch(setEditManageStoriesFilters(item));
            }}
            size={20}
          />
        </UiComponents.CustomIconButton>
        {item.can_delete &&
          <UiComponents.CustomIconButton
            color="secondary"
            onClick={() => handleOperation('delete', id)}
            title="Delete"
          >
            <Trash2 size={20} />
          </UiComponents.CustomIconButton>
        }
      </Box>
    </Box>
  );
};

const DragDropFilterContent = ({
  handleAddNewContent,
  selectedItem,
  handleAddModification,
  loading,
  disableDragDrop = false,
}) => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.storiesMedia.filterContent);

  const moveItem = (fromIndex, toIndex, draggedItem) => {
    const updatedItems = [...items];
    const [movedItem] = updatedItems.splice(fromIndex, 1);
    updatedItems.splice(toIndex, 0, movedItem);

    dispatch(setFilterContent(updatedItems));
  };

  const toggleEyeOff = (item, id, isVisible) => {
    const { properties, ...rest } = item;
    console.log(item, "item xx 123");
    dispatch(
      setFilterContent(
        items.map((i) =>
          i.id === id ? { ...i, is_visible: isVisible }
            : i
        )
      )
    );
    handleOperation('eye', item.id,
      {
        ...rest, is_visible: isVisible,
        access_roles: item?.access_roles ? item?.access_roles.map(role => role.RoleID) : [],
        filter_type: item?.filter_type || 'TEXT',
        access_type: item?.access_type ? item?.access_type : 'PRIVATE'
      }
    );
  };

  const handleStarOperation = (item, id, isDefault) => {
    const currentDefaultItem = items.find((i) => i.is_default === true);
    const isDefaultItem = currentDefaultItem?.id === item?.id;
    const { properties, ...rest } = item;

    // If trying to set an already default item as default, return early
    if (isDefaultItem && isDefault) return;

    // If setting as default and there's already a default item, unset it first
    if (isDefault && currentDefaultItem && !isDefaultItem) {
      dispatch(
        setFilterContent(
          items.map((i) =>
            i.id === currentDefaultItem.id
              ? { ...currentDefaultItem, is_default: false }
              : i.id === id ? { ...i, is_default: isDefault }
                : i
          )
        )
      );
    } else {
      // For unsetting default or setting default when no current default exists
      dispatch(
        setFilterContent(
          items.map((i) =>
            i.id === id ? { ...i, is_default: isDefault } : i
          )
        )
      );
    }

    handleOperation('start', item.id, {
      ...rest,
      is_default: isDefault,
    });
  };

  const handleOperation = async (operation, id, payload) => {
    if (operation === 'delete') {
      const updatedItems = items.filter((item) => item.id !== id);
      handleAddModification('delete', { id });
      dispatch(setFilterContent(updatedItems));
    }
    else if (operation === 'start') {
      handleAddModification('edit', {
        ...payload,
        order: payload.order || 0,
        // properties: originalItem?.properties || {},
        id,
      });
    }
    else if (operation === 'eye') {
      handleAddModification('edit', {
        ...payload,
        order: payload.order || 0,
        id,
      });
    }
    else if (operation === 'edit') {
      const originalItem = items.find((item) => item.id === id);
      const updatedItems = items.map((item) =>
        item.id === id ? { ...item, ...payload } : item
      );

      handleAddModification('edit', {
        ...payload,
        order: payload.order || 0,
        properties: originalItem?.properties || {},
        id,
      });

      dispatch(setFilterContent(updatedItems));
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <Box sx={{ p: 2 }}>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            mb: 3,
            alignItems: 'center',
          }}
        >
          <Typography fontWeight="700" variant="h6">
            {selectedItem?.title}
          </Typography>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            startIcon={<Plus size={16} />}
            onClick={() => handleAddNewContent(false)}
          >
            Add New
          </UiComponents.CustomButton>
        </Box>

        {/* List */}
        <Box
          sx={{
            backgroundColor: palette.primary[50],
            border: '1px solid #e0e0e0',
            borderRadius: 1,
            maxHeight: '350px',
            overflowY: 'auto',
            p: 1,
          }}
        >
          {console.log(items, "main items xx")}
          {loading ? (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '120px',
              }}
            >
              <CircularProgress />
            </Box>
          ) : items.length > 0 ? (
            items.map((item, index) => (
              <DraggableItem
                key={item.id}
                id={item.id}
                item={item}
                text={item.title}
                index={index}
                moveItem={moveItem}
                isVisible={item.is_visible}
                onToggleEyeOff={toggleEyeOff}
                handleOperation={handleOperation}
                isDefault={item.is_default}
                handleStarOperation={handleStarOperation}
                handleAddNewContent={handleAddNewContent}
                disableDragDrop={true}
              />
            ))
          ) : (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100px',
              }}
            >
              <Typography variant="body2" color={palette.neutral[500]}>
                No Data Available
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </DndProvider>
  );
};

DraggableItem.propTypes = {
  id: PropTypes.number.isRequired,
  text: PropTypes.string.isRequired,
  item: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  moveItem: PropTypes.func.isRequired,
  isVisible: PropTypes.bool,
  onToggleEyeOff: PropTypes.func.isRequired,
  handleOperation: PropTypes.func.isRequired,
  isDefault: PropTypes.bool,
  handleStarOperation: PropTypes.func.isRequired,
  handleAddNewContent: PropTypes.func.isRequired,
  disableDragDrop: PropTypes.bool,
};

DragDropFilterContent.propTypes = {
  handleAddNewContent: PropTypes.func.isRequired,
  selectedItem: PropTypes.shape({
    id: PropTypes.number,
    title: PropTypes.string,
  }),
  handleAddModification: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  disableDragDrop: PropTypes.bool,
};

export default DragDropFilterContent;
