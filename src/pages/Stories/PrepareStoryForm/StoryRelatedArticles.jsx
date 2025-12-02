import { Box, Typography } from '@mui/material';
import { Trash2, GripVertical } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useRef, useEffect } from 'react';
import { useDrag, useDrop, DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useSelector,useDispatch } from 'react-redux';
import * as UiComponents from 'components/ui';
import { endPoints } from '../../../api/endpoints';
import { deleteApiCall, postApiCall } from '../../../api/methods';
import { fetchRelatedStories } from '../../../store/actions/dropdownActions';
import palette from '../../../theme/palette';

const ItemTypes = {
  LIST_ITEM: 'listItem',
};

const DraggableItem = ({
  id,
  text,
  index,
  issueData,
  moveItem,
  hasEyeOff,
  onToggleEyeOff,
  loading,
}) => {
  const dispatch = useDispatch();
  const { story_id } = useSelector((state) => state.common.activeIds);
  const ref = useRef(null);

  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.LIST_ITEM,
    item: () => ({ id, index }),
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: !loading,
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

  const handleDelete = async (id) => {
    try {
      await deleteApiCall(endPoints.storiesPrepare.deleteRelatedStories, {
        story_id: story_id,
        related_story_id: id,
      });
      dispatch(fetchRelatedStories(story_id));
    } catch (error) {
      console.log('error', error);
    }
  };

  return (
    <Box
      ref={ref}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        borderRadius: 1,
        backgroundColor: palette.primary[50],
        cursor: 'move',
        border: `1px solid ${palette.neutral[200]}`,
        opacity,
        transition: 'opacity 0.2s, background-color 0.2s',
        '&:hover': {
          backgroundColor: '#f5f5f5',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <UiComponents.CustomIconButton color="secondary">
          <GripVertical size={20} />
        </UiComponents.CustomIconButton>
        <Box>
          <Typography
            variant="body1"
            component="h4"
            color={palette.variables.greyishBlue}
            fontWeight={600}
          >
            {text}
          </Typography>
          <Typography
            variant="body1"
            component="p"
            color={palette.variables.greyishBlue}
          >
            {issueData}
          </Typography>
        </Box>
      </Box>
      <UiComponents.CustomIconButton
        onClick={() => handleDelete(id)}
        color="error"
      >
        <Trash2 size={20} />
      </UiComponents.CustomIconButton>
    </Box>
  );
};

const StoryRelatedArticles = ({ handleAddNewContent, loading, data }) => {
  const [items, setItems] = useState([]);
  const { story_id } = useSelector((state) => state.common.activeIds);

  useEffect(() => {
    setItems(data);
  }, [data]);

  // const [items, setItems] = useState([
  //   { A_ID: 1, A_TITLE: 'Articlesss Name 1234' },
  //   { A_ID: 2, A_TITLE: 'Article Name 1' },
  //   { A_ID: 3, A_TITLE: 'Article Name 2' },
  //   { A_ID: 4, A_TITLE: 'Article Name 3' },
  //   // ... you can remove or modify other initial items
  // ]);

  const moveItem = async (fromIndex, toIndex) => {
    const updatedItems = [...items];
    const [movedItem] = updatedItems.splice(fromIndex, 1);
    updatedItems.splice(toIndex, 0, movedItem);
    try {
      await postApiCall(endPoints.storiesPrepare.reorderRelatedStories, {
        story_id: story_id,
        related_stories: updatedItems.map((item, index) => ({
          id: item.A_ID,
          order: index + 1,
        })),
      });
      setItems(updatedItems);
    } catch (error) {
      console.log('something went wrong', error);
    }
  };

  const toggleEyeOff = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, hasEyeOff: !item.hasEyeOff } : item
      )
    );
  };
  console.log('items', items);
  return (
    <DndProvider backend={HTML5Backend}>
      <Box sx={{ py: 2 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {items?.map((item, index) => (
            <DraggableItem
              key={item.A_ID}
              id={item.A_ID}
              text={item.A_NAME}
              issueData={item.A_ISSUEDATE}
              index={index}
              moveItem={moveItem}
              hasEyeOff={item.hasEyeOff}
              onToggleEyeOff={toggleEyeOff}
              loading={loading}
            />
          ))}
        </Box>
      </Box>
    </DndProvider>
  );
};

DraggableItem.propTypes = {
  id: PropTypes.number.isRequired,
  text: PropTypes.string.isRequired,
  issueData: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  moveItem: PropTypes.func.isRequired,
  hasEyeOff: PropTypes.bool,
  onToggleEyeOff: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

StoryRelatedArticles.propTypes = {
  closePopup: PropTypes.func.isRequired,
  show: PropTypes.bool.isRequired,
  handleAddNewContent: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      A_ID: PropTypes.number.isRequired,
      A_TITLE: PropTypes.string.isRequired,
      A_ISSUEDATE: PropTypes.string.isRequired,
      // IMAGES:  images when added on list
    })
  ).isRequired,
};

export default StoryRelatedArticles;
