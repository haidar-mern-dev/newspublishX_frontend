import { Box, List, ListItem, ListItemText, Paper } from '@mui/material';
import '../../assets/scss/DraggableList.scss';
import { GripVertical, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';

const DraggableList = ({ initialList, deleteItem }) => {
  const [list, setList] = useState(initialList);
  const nested = false;
  const modalRef = useRef(null);

  const getItemStyle = (isDragging, draggableStyle, offset) => {
    return {
      ...draggableStyle,
      position: isDragging ? 'absolute' : '',
      top: isDragging ? draggableStyle.top - offset.top : undefined,
      left: isDragging ? draggableStyle.left - offset.left : undefined,
    };
  };

  const findItemById = (list, id) => {
    for (const item of list) {
      if (item.f_id === id) return item;
      if (item.children && item.children.length) {
        const found = findItemById(item.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const removeItemById = (list, id) => {
    return list.filter((item) => {
      if (item.f_id === id) return false;
      if (item.children && item.children.length) {
        item.children = removeItemById(item.children, id);
      }
      return true;
    });
  };

  const insertItemAt = (list, index, newItem) => {
    return [...list.slice(0, index), newItem, ...list.slice(index)];
  };

  const findItemByDroppableId = (list, droppableId) => {
    return findItemById(list, droppableId);
  };

  const updateList = (list, source, destination, draggableId) => {
    const sourceId = parseInt(source.droppableId.split('-')[1], 10);
    const destinationId = parseInt(destination.droppableId.split('-')[1], 10);
    const itemId = parseInt(draggableId.split('-')[1], 10);

    const itemToMove = findItemByDroppableId(list, itemId);
    const newList = removeItemById(list, itemToMove.f_id);

    const destinationItem = findItemByDroppableId(newList, destinationId);

    if (!destinationItem) {
      newList.splice(destination.index, 0, itemToMove);
    } else {
      if (!destinationItem.children) destinationItem.children = [];
      destinationItem.children = insertItemAt(
        destinationItem.children,
        destination.index,
        itemToMove
      );
    }

    return [...newList];
  };

  const handleOnDragEnd = (result) => {
    if (!result.destination) return;
    const updatedList = updateList(
      [...list],
      result.source,
      result.destination,
      result.draggableId
    );
    setList(updatedList);
  };

  const renderList = (list, parentId = '') => {
    return (
      <div
        className={`parentDraggable ${
          parentId === '' ? 'mainLevel' : 'subLevel'
        }`}
        id={`droppable-${parentId}`}
      >
        <Droppable droppableId={`droppable-${parentId}`}>
          {(provided, snapshot) => (
            <Paper
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={`draggable-list ${
                snapshot.isDraggingOver ? 'is-dragging-over' : ''
              }`}
            >
              <List>
                {list.map((item, index) => (
                  <Draggable
                    key={item.f_id}
                    draggableId={`droppable-${item.f_id}`}
                    index={index}
                  >
                    {(provided, snapshot) => {
                      const offset = modalRef.current
                        ? modalRef.current.getBoundingClientRect()
                        : { top: 0, left: 0 };

                      return (
                        <ListItem
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={getItemStyle(
                            snapshot.isDragging,
                            provided.draggableProps.style,
                            offset
                          )}
                          className={`draggable-item ${
                            snapshot.isDragging ? 'dragging' : ''
                          }`}
                        >
                          <Box className="itemContent">
                            <GripVertical size={20} />
                            <ListItemText primary={item.f_name} />
                            <div className="itemActions">
                              <Trash2
                                className="deleteAction"
                                onClick={() => deleteItem(item)}
                              />
                            </div>
                          </Box>
                          {nested && renderList(item.children, item.f_id)}
                        </ListItem>
                      );
                    }}
                  </Draggable>
                ))}
                <div className="drag-placeholder">{provided.placeholder}</div>
              </List>
            </Paper>
          )}
        </Droppable>
      </div>
    );
  };

  return (
    <div ref={modalRef} className="modalRef">
      <DragDropContext onDragEnd={handleOnDragEnd}>
        {renderList(list)}
      </DragDropContext>
    </div>
  );
};

export default DraggableList;
