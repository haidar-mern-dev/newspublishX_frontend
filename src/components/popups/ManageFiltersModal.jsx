import { Box, List, ListItem, ListItemText } from '@mui/material';
import 'assets/scss/ManageFilters.scss';
import { CircleMinus, CirclePlus } from 'lucide-react';
import { useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import ReusableModal from 'components/common/ReusableModal';
import CustomButton from 'components/form/Button';

const ManageFiltersModal = ({ closePopup, openedPopup }) => {
  const [allFilters, setAllFilters] = useState([
    { id: '1', name: 'For Web Development' },
    { id: '2', name: 'My Sent Articles' },
    { id: '3', name: 'The Layout Print' },
    { id: '4', name: 'Print For Publishing' },
    { id: '5', name: 'Published On Website' },
    { id: '6', name: 'All Stories' },
    { id: '7', name: 'Stories To Be Approved' },
  ]);

  const [showFilters, setShowFilters] = useState([]);

  const addFilter = (filter) => {
    setAllFilters(allFilters.filter((item) => item.id !== filter.id));
    setShowFilters([...showFilters, filter]);
  };

  const removeFilter = (filter) => {
    setShowFilters(showFilters.filter((item) => item.id !== filter.id));
    setAllFilters([...allFilters, filter]);
  };

  const handleOnDragEnd = (result) => {
    if (!result.destination) return;
    const reorderedFilters = Array.from(showFilters);
    const [removed] = reorderedFilters.splice(result.source.index, 1);
    reorderedFilters.splice(result.destination.index, 0, removed);
    setShowFilters(reorderedFilters);
  };

  return (
    <>
      <ReusableModal
        open={openedPopup('manage_filters')}
        handleClose={() => closePopup('manage_filters')}
        title="Manage your filters"
      >
        <Box className="manageFilters">
          {/* All Filters List */}
          <Box>
            <h3>All Filters</h3>
            <List className="manageFiltersList">
              {allFilters.map((filter) => (
                <ListItem key={filter.id} button>
                  <ListItemText primary={filter.name} />
                  <CirclePlus onClick={() => addFilter(filter)} />
                </ListItem>
              ))}
            </List>
          </Box>

          {/* Show Filters List */}
          <Box className="manageFiltersBlock">
            <h3>Show Filters</h3>
            <DragDropContext onDragEnd={handleOnDragEnd}>
              <Droppable droppableId="showFilters">
                {(provided) => (
                  <List
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    style={{ minHeight: '200px' }}
                    className="manageFiltersList"
                  >
                    {showFilters.map((filter, index) => (
                      <Draggable
                        key={filter.id}
                        draggableId={filter.id}
                        index={index}
                      >
                        {(provided) => (
                          <ListItem
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              ...provided.draggableProps.style,
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                            }}
                          >
                            <ListItemText primary={filter.name} />
                            <CircleMinus
                              onClick={() => removeFilter(filter)}
                              className="removeIcon"
                            />
                          </ListItem>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </List>
                )}
              </Droppable>
            </DragDropContext>
          </Box>
        </Box>
        <Box className="modalFooter">
          <Box className="rightButtonsGroup">
            <CustomButton
              className="small-padded-bold-button"
              variant={'outlined'}
              color="error"
            >
              Reset
            </CustomButton>
            <CustomButton
              className="small-padded-bold-button"
              variant={'contained'}
            >
              Save
            </CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

export default ManageFiltersModal;
