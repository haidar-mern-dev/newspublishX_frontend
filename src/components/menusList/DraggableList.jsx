import { Box, List, ListItem, ListItemText, Paper } from '@mui/material';
import 'assets/scss/DraggableList.scss';
import { GripVertical, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import { useRef, useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';

const DraggableList = ({ initialList, deleteItem }) => {
  const [list, setList] = useState(initialList);
  const modalRef = useRef(null);

  const getItemStyle = (isDragging, draggableStyle) => {
    return {
      ...draggableStyle,
      background: isDragging ? 'lightgreen' : 'white',
      ...draggableStyle,
    };
  };

  const removeItemById = (list, id) => {
    return list.filter((item) => {
      if (item.id === id) {
        return false;
      }
      if (item.children && item.children.length) {
        item.children = removeItemById(item.children, id);
      }
      return true;
    });
  };

  const insertItemAt = (list, index, newItem) => {
    return [...list.slice(0, index), newItem, ...list.slice(index)];
  };

  const findItemById = (list, id) => {
    for (const item of list) {
      if (item.id === id) {
        return item;
      }
      if (item.children && item.children.length) {
        const found = findItemById(item.children, id);
        if (found) {
          return found;
        }
      }
    }
    return null;
  };

  const updateList = (list, source, destination, draggableId) => {
    const itemId = parseInt(draggableId.split('-')[1], 10);
    const itemToMove = findItemById(list, itemId);
    if (!itemToMove) return list;

    let newList = removeItemById(list, itemToMove.id);
    if (destination.droppableId === 'droppable-root') {
      newList = insertItemAt(newList, destination.index, itemToMove);
    } else {
      const destinationId = parseInt(destination.droppableId.split('-')[1], 10);
      const destinationItem = findItemById(newList, destinationId);
      if (destinationItem) {
        if (!destinationItem.children) {
          destinationItem.children = [];
        }
        destinationItem.children = insertItemAt(
          destinationItem.children,
          destination.index,
          itemToMove
        );
      }
    }

    return newList;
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

  const renderList = (list, parentId = 'root') => {
    return (
      <Droppable droppableId={`droppable-${parentId}`}>
        {(provided, snapshot) => (
          <Paper
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`draggable-list ${snapshot.isDraggingOver ? 'drag-over' : ''}`}
            style={{
              padding: '10px', // Consistent padding
              minHeight: '50px', // Ensure visibility and space for dropping
              backgroundColor: snapshot.isDraggingOver ? '#e3f2fd' : 'white', // Highlight during drag over
              border: list.length === 0 ? '2px dashed #ccc' : 'none', // Dashed border for empty lists
            }}
          >
            <List>
              {list && list.length > 0 ? (
                list.map((item, index) => (
                  <Draggable
                    key={item.id}
                    draggableId={`draggable-${item.id}`}
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <ListItem
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        style={getItemStyle(
                          snapshot.isDragging,
                          provided.draggableProps.style
                        )}
                        className="draggable-item"
                      >
                        <Box className="itemContent">
                          <GripVertical size={24} />
                          <ListItemText primary={item.label} />
                          <div className="itemActions">
                            <Trash2
                              className="deleteAction"
                              onClick={() => deleteItem(item)}
                            />
                          </div>
                        </Box>
                        {item.children && renderList(item.children, item.id)}
                      </ListItem>
                    )}
                  </Draggable>
                ))
              ) : (
                <div
                  className="empty-placeholder"
                  style={{ padding: '10px', textAlign: 'center' }}
                >
                  Drop items here
                </div>
              )}
              {provided.placeholder}
            </List>
          </Paper>
        )}
      </Droppable>
    );
  };

  return (
    <div ref={modalRef} className="modalRef mainLevel">
      <DragDropContext onDragEnd={handleOnDragEnd}>
        {renderList(list)}
      </DragDropContext>
    </div>
  );
};

DraggableList.propTypes = {
  initialList: PropTypes.array.isRequired,
  deleteItem: PropTypes.func.isRequired,
};

export default DraggableList;
