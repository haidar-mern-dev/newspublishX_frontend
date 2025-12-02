import { IconButton, ListItem, ListItemButton, ListItemIcon, Typography } from "@mui/material";
import { File, Home, Settings } from "lucide-react";
import PropTypes from 'prop-types';
import { useRef } from "react";
import { useDrag, useDrop } from "react-dnd";

const DRAG_TYPE = 'PAGE_ITEM';

const DraggablePageItem = ({
  page,
  index,
  movePage,
  selectedPageId,
  setSelectedPageIdLocal,
  setEditPageMode,
  handleOpenEditPage,
  handlePageChange,
  hoveredPageId,
  setHoveredPageId,
}) => {
  const ref = useRef(null);

  const [, drop] = useDrop({
    accept: DRAG_TYPE,
    hover(dragItem, monitor) {
      if (!ref.current) return;
      const dragIndex = dragItem.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;

      const { top, bottom } = ref.current.getBoundingClientRect();
      const hoverMiddleY = (bottom - top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;

      movePage(dragIndex, hoverIndex);
      dragItem.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: DRAG_TYPE,
    item: { index },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  drag(drop(ref));

  return (
    <ListItem
      ref={ref}
      className={`listItem ${selectedPageId === page.p_id ? 'active' : ''}`}
      onClick={() => handlePageChange(page)}
      disablePadding
      onMouseEnter={() => setHoveredPageId(page.p_id)}
      onMouseLeave={() => setHoveredPageId(null)}
      secondaryAction={
        hoveredPageId === page.p_id && !page.is_layout_page && (
          <IconButton
            edge="end"
            aria-label="Edit Page"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPageIdLocal(page.p_id);
              setEditPageMode(true);
              handleOpenEditPage();
            }}
          >
            <Settings size={16} />
          </IconButton>
        )
      }
      sx={{ opacity: isDragging ? 0.5 : 1, cursor: 'move' }}
    >
      <ListItemButton>
        {page.is_layout_page ? (
          <ListItemIcon sx={{ minWidth: 'auto', mr: 2 }}>
            <Home size={16} />
          </ListItemIcon>
        ) : (
          <ListItemIcon sx={{ minWidth: 'auto', mr: 2 }}>
            <File size={16} />
          </ListItemIcon>
        )}
        <Typography variant="body2">{page.p_title}</Typography>
      </ListItemButton>
    </ListItem>
  );
};

DraggablePageItem.propTypes = {
  page: PropTypes.object,
  index: PropTypes.number,
  movePage: PropTypes.func,
  selectedPageId: PropTypes.number,
  setSelectedPageIdLocal: PropTypes.func,
  setEditPageMode: PropTypes.func,
  handleOpenEditPage: PropTypes.func,
  handlePageChange: PropTypes.func,
  hoveredPageId: PropTypes.number,
  setHoveredPageId: PropTypes.func,
};

export default DraggablePageItem;