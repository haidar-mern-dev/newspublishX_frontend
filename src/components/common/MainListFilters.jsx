import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Stack,
} from '@mui/material';
import {
  FileText,
  FolderOpen,
  Image,
  Newspaper,
  ShoppingBag,
  Settings,
  Folder,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect, memo, useRef } from 'react';
import { useDrop, DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { endPoints } from '../../api/endpoints';
import { getApiCall, postApiCall } from '../../api/methods';
import { switchListType } from '../../store/actions/listActions';
import { openPopup } from '../../store/actions/storiesActions';
import { fetchStoriesFiltersThunk } from '../../store/actions/storiesMediaActions';
import 'assets/scss/MainListFilters.scss';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';
import { useNewsData } from '../../hooks/useNewsData';
import { useStoriesData } from '../../hooks/useStoriesData';
import { useMediaData } from '../../hooks/useMediaData';
import { useError } from '../../contexts/ErrorContext';

// Map icons
const icons = {
  Newspaper: <Newspaper size={16} />,
  FolderOpen: <FolderOpen size={16} />,
  FileText: <FileText size={16} />,
  Image: <Image size={16} />,
  ShoppingBag: <ShoppingBag size={16} />,
};

const ItemTypes = {
  NEWS_CARD: 'newsCard',
};

// Droppable ListItem component for news baskets
const DroppableListItem = ({ item, children, isNewsBasket, onDrop }) => {
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: ItemTypes.NEWS_CARD,
    drop: (draggedItem) => {
      if (onDrop) {
        onDrop(draggedItem, item);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  return (
    <div ref={isNewsBasket ? drop : null} style={{ position: 'relative' }}>
      {children}
      {isNewsBasket && isOver && canDrop && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(25, 118, 210, 0.1)',
            border: '2px dashed #1976d2',
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            pointerEvents: 'none',
          }}
        >
          <Typography variant="body2" color="primary" fontWeight="bold">
            Drop here to add to basket
          </Typography>
        </Box>
      )}
    </div>
  );
};

DroppableListItem.propTypes = {
  item: PropTypes.object.isRequired,
  children: PropTypes.node.isRequired,
  isNewsBasket: PropTypes.bool.isRequired,
  onDrop: PropTypes.func,
};

const findFirstLeafAndOpenParents = (
  data,
  leafFilter,
  handleFilterClick = () => {},
  path = [],
  find = false
) => {
  // First priority: Look specifically in "Stories" category for default item
  const selectedFilter = leafFilter ? leafFilter : 'Stories';
  if (path.length === 0) {
    const storiesCategory = data.find((item) => item.title === selectedFilter);
    if (
      storiesCategory &&
      storiesCategory.children &&
      storiesCategory.children.length > 0
    ) {
      // Look for default item in Stories category
      const defaultItem = storiesCategory.children.find(
        (child) => child.is_default === true
      );

      if (defaultItem) {
        handleFilterClick(storiesCategory.id || 0);
        return { leaf: defaultItem, path: [storiesCategory] };
      } else {
        // If no default item found, select the first item from Stories
        const firstItem = storiesCategory.children[0];
        handleFilterClick(storiesCategory.id || 0);
        return { leaf: firstItem, path: [storiesCategory] };
      }
    }
  }

  // If no Stories category found or not at top level, look for specific category and find default item in its children
  if (path.length === 0 && leafFilter) {
    const category = data.find(
      (item) => item.title === leafFilter || leafFilter === 'Stories'
    );
    if (category && category.children && category.children.length > 0) {
      const defaultItem = category.children.find(
        (child) => child.is_default === true
      );
      if (defaultItem) {
        handleFilterClick(category.id || 0);
        return { leaf: defaultItem, path: [category] };
      }
    }
  }

  // If no default item found, use existing fallback logic
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    if (
      leafFilter &&
      item.title !== leafFilter &&
      leafFilter !== 'Stories And Media'
    ) {
      if (!find) continue;
    }

    // If this item has no children and we're at top level, try the next item
    if (
      (!item.children || item.children.length === 0) &&
      path.length === 0 &&
      i < data.length - 1
    ) {
      // Check if next item has children
      const nextItem = data[i + 1];
      if (nextItem && nextItem.children && nextItem.children.length > 0) {
        // Use the next item instead
        handleFilterClick(nextItem.id || 0);

        // Get the first child of the next item to hit API
        const firstChild = nextItem.children[0];
        return { leaf: firstChild, path: [nextItem] };
      }
    }

    // Regular processing for items with no children
    if (!item.children || item.children.length === 0) {
      handleFilterClick(path[0]?.id || 0);
      return { leaf: item, path };
    }

    const result = findFirstLeafAndOpenParents(
      item.children,
      leafFilter,
      handleFilterClick,
      [...path, item],
      true
    );
    if (result) {
      if (path[0]?.id) handleFilterClick(path[0]?.id || 0);
      return result;
    }
  }
  return null;
};

const RecursiveAccordion = ({
  data,
  level = 1,
  broadcastActiveTab,
  openAccordions,
  setOpenAccordions,
  selectedFilter,
  setSelectedFilter,
  isInDigitalBuilder,
  selectedItem,
  onDrop,
}) => {
  // Function to find and select first child of next accordion
  const findAndSelectNextAccordion = (currentIndex) => {
    // Look for next accordion with children
    for (let i = currentIndex + 1; i < data.length; i++) {
      const nextItem = data[i];
      if (nextItem && nextItem.children && nextItem.children.length > 0) {
        // Open this accordion
        setOpenAccordions((prev) => [...prev, nextItem.id]);
        // Select its first child
        if (nextItem.children.length > 0) {
          broadcastActiveTab(nextItem.children[0]);
        }
        return true;
      }
    }
    return false;
  };

  return (
    <>
      {data?.map((item, index) =>
        // For level 1 (top level), always show accordion regardless of children
        // For deeper levels, only show accordion if it has children
        level === 1 || (item?.children && item?.children.length > 0) ? (
          <Accordion
            key={item.id}
            style={level !== 1 ? { paddingLeft: `${(level - 1) * 10}px` } : {}}
            className={`accordion-level-${level}`}
            expanded={openAccordions.includes(item.id)}
            onChange={() => {
              if (selectedFilter === item.id) {
                setSelectedFilter(0);
              } else {
                setSelectedFilter(item.id);
              }

              // If this is a top-level accordion with no children, try to open the next one
              if (
                level === 1 &&
                (!item.children || item.children.length === 0)
              ) {
                const foundNext = findAndSelectNextAccordion(index);

                // Only update this accordion's state if we didn't find a next one
                if (!foundNext) {
                  setOpenAccordions((prev) =>
                    prev.includes(item.id)
                      ? prev.filter((id) => id !== item.id)
                      : [...prev, item.id]
                  );
                }
              } else {
                // Regular toggle behavior for accordions with children
                setOpenAccordions((prev) =>
                  prev.includes(item.id)
                    ? prev.filter((id) => id !== item.id)
                    : [...prev, item.id]
                );
              }
            }}
          >
            <AccordionSummary
              expandIcon={
                level === 1 ? (
                  <ExpandMoreIcon sx={{ fontSize: '16px !important' }} />
                ) : null
              }
              sx={{ pl: `${(level - 1) * 10}px` }}
            >
              <ListItemIcon>
                {level === 1 ? (
                  icons[item.icon]
                ) : openAccordions.includes(item.id) ? (
                  <FolderOpen size={16} />
                ) : (
                  <Folder size={16} />
                )}
              </ListItemIcon>

              <Typography className={`typo-level-${level} pointer`}>
                {item.title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {item?.children && item?.children.length > 0 ? (
                <RecursiveAccordion
                  data={item.children}
                  level={level + 1}
                  broadcastActiveTab={broadcastActiveTab}
                  openAccordions={openAccordions}
                  setOpenAccordions={setOpenAccordions}
                  selectedFilter={selectedFilter}
                  setSelectedFilter={setSelectedFilter}
                  isInDigitalBuilder={isInDigitalBuilder}
                  selectedItem={selectedItem}
                  onDrop={onDrop}
                />
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No items found
                </Typography>
              )}
            </AccordionDetails>
          </Accordion>
        ) : (
          <DroppableListItem
            key={item.id}
            item={item}
            isNewsBasket={
              item.icon === 'ShoppingBag' ||
              item.title?.toLowerCase().includes('basket') ||
              item.type === 'news_baskets'
            }
            onDrop={onDrop}
          >
            <ListItem
              className={` pointer accordion-level-${level} listItemClickable ${
                selectedItem === item.id ? 'filter-active' : ''
              }`}
              sx={{
                pl: `${(level - 1) * 10}px`,
                pr: 0,
                backgroundColor:
                  selectedItem === item.id
                    ? palette.primary.light
                    : 'transparent',
              }}
              onClick={() => {
                broadcastActiveTab(item);
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                {item.icon && (
                  <ListItemIcon mr={1}>{icons[item.icon]}</ListItemIcon>
                )}
                <ListItemText primary={item.title} />
                {item?.count && (
                  <Box
                    sx={{
                      padding: 1,
                      fontSize: 14,
                      fontWeight: 600,
                      color: palette.primary[700],
                      backgroundColor: palette.primary[50],
                      alignItems: 'center',
                      borderRadius: 3,
                      marginRight: 2,
                    }}
                  >
                    {item?.count}
                  </Box>
                )}
              </Box>
            </ListItem>
          </DroppableListItem>
        )
      )}
    </>
  );
};
RecursiveAccordion.displayName = 'RecursiveAccordion';

RecursiveAccordion.propTypes = {
  data: PropTypes.array.isRequired,
  level: PropTypes.number,
  broadcastActiveTab: PropTypes.func.isRequired,
  openAccordions: PropTypes.array.isRequired,
  setOpenAccordions: PropTypes.func.isRequired,
  selectedFilter: PropTypes.number.isRequired,
  setSelectedFilter: PropTypes.func.isRequired,
  isInDigitalBuilder: PropTypes.bool,
  selectedItem: PropTypes.number,
  onDrop: PropTypes.func,
};

// Main Component
const MainListFilters = memo(({ isInDigitalBuilder = false }) => {
  const dispatch = useDispatch();
  const hasRefreshed = useRef(false);
  const leafFilter = useSelector((state) => state.common.selectedFilter);
  const selectedItem = useSelector((state) => state.list.activeFilterId);
  const { drawerSource } = useSelector((state) => state.storiesState);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [openAccordions, setOpenAccordions] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState(1);
  const [data, setData] = useState([]);
  const refreshFlag = useSelector((state) => state.list.refreshFilters);
  const storiesFilters = useSelector(
    (state) => state.storiesMedia.storiesFilters
  );
  const { fetchNewsList } = useNewsData();
  const { fetchStories } = useStoriesData();
  const { fetchMediaList } = useMediaData();
  const { handleApiError } = useError();

  // Drop handler function - using same logic as handleMoreIconDropdown
  const handleDrop = async (draggedItem, targetBasket) => {
    try {
      const response = await postApiCall(
        endPoints.news.addToNewsBasket,
        {
          basket_id: targetBasket.id,
          news_item_ids: [draggedItem.id],
        },
        handleApiError
      );

      if (response) {
        // refetch news - Note: fetchStories should be called from parent component
        toast.success('Added to news basket successfully!');
      }
    } catch (error) {
      console.error('Error adding news to basket:', error);
    }
  };

  const handleFilterClick = (filter) => {
    setSelectedFilter(filter);
    setOpenAccordions([filter]);
  };
  const fetchData = async () => {
    try {
      const { data } = await getApiCall(endPoints.stories.storiesFilter);
      setData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [refreshFlag]);

  // Update data when storiesFilters from store changes
  useEffect(() => {
    if (storiesFilters && storiesFilters.length > 0) {
      setData(storiesFilters);
    }
  }, [storiesFilters]);

  // Fetch storiesFilters on component mount
  useEffect(() => {
    dispatch(fetchStoriesFiltersThunk());
  }, [dispatch]);

  const broadcastActiveTab = (item) => {
    if (item.id === selectedItem) {
      // Same tab clicked - refetch data without page refresh
      if (item.type === 'news') {
        fetchNewsList();
      } else if (item.type === 'stories') {
        fetchStories();
      } else if (item.type === 'media') {
        fetchMediaList();
      }
    }
    dispatch(switchListType(item));

    // Reset the refresh flag when switching tabs
    hasRefreshed.current = false;
  };

  useEffect(() => {
    if (data?.length > 0) {
      const result = findFirstLeafAndOpenParents(
        data,
        leafFilter,
        handleFilterClick
      );
      if (result) {
        const { leaf, path } = result;
        broadcastActiveTab(leaf);

        setOpenAccordions(path.map((item) => item.id));
      }
      setFilteredData(data);
    }
  }, [data, leafFilter]);

  useEffect(() => {
    if (isInDigitalBuilder) {
      const filtered = data.filter((item) => item.title === 'Stories');
      setFilteredData(filtered);
      if (!selectedFilter) {
        setSelectedFilter(filtered[0]?.id || 0); // Select the first item by default
      }
    } else {
      if (data?.length > 0) {
        let filteredDataTemp = [];

        // if (drawerSource === 'leftBar') {
        //   // Filter out items where title is 'Stories'
        //   filteredDataTemp = data.filter((item) => item.title !== 'Stories');
        // } else
        if (drawerSource === 'linkArticles') {
          // Only show the item where title is 'Stories'
          filteredDataTemp = data.filter((item) => item.title === 'Stories');
        } else {
          // Default behavior if no filtering is needed
          filteredDataTemp = data;
        }

        // Set filtered data
        setFilteredData(filteredDataTemp);

        // Set the default selection to the first one if it's not already set
        if (!selectedFilter) {
          setSelectedFilter(filteredDataTemp[0]?.id || 0); // Select the first item by default
        }
      }
    }
  }, [data, drawerSource, selectedFilter, isInDigitalBuilder]);

  const handleSearch = (event) => {
    const term = event.target.value.toLowerCase();
    setSearchTerm(term);

    const filterData = (items) =>
      items
        .map((item) => {
          if (item.title.toLowerCase().includes(term)) {
            return item;
          }
          if (item.children) {
            const filteredChildren = filterData(item.children);
            if (filteredChildren.length > 0) {
              return { ...item, children: filteredChildren };
            }
          }
          return null;
        })
        .filter((item) => item !== null);

    setFilteredData(filterData(data));
  };

  const openPopupAction = (modalId) => {
    dispatch(openPopup(modalId));
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <Box className="listedRightFilters">
        {!isInDigitalBuilder && (
          <Box className="searchWrap">
            <Box
              className="ar-story-sch"
              sx={{ display: 'flex', alignItems: 'center', gap: 2 }}
            >
              <UiComponents.CustomSearchBar
                value={searchTerm}
                onChange={handleSearch}
              />

              {drawerSource === '' ||
                (drawerSource === null && (
                  <UiComponents.CustomIconButton
                    size="large"
                    color="secondary"
                    sx={{
                      height: '44px',
                      minWidth: '44px',
                      padding: '0',
                      border: `1px solid ${palette.neutral[200]}`,
                    }}
                    onClick={() => openPopupAction('manage_filters')}
                  >
                    <Settings />
                  </UiComponents.CustomIconButton>
                ))}
            </Box>
            <Stack direction="row" sx={{ gap: 2, flexWrap: 'wrap' }}>
              {filteredData?.map((item) => (
                <UiComponents.CustomBadge
                  label={item.title}
                  key={item.id}
                  color={selectedFilter === item.id ? 'primary' : 'secondary'}
                  onClick={() => handleFilterClick(item.id)}
                  // this one
                />
              ))}
            </Stack>
          </Box>
        )}
        <Box className="filters-list-wrap noScrollBar">
          <Box className="accordion-with-icon">
            <RecursiveAccordion
              data={filteredData}
              level={1}
              broadcastActiveTab={broadcastActiveTab}
              openAccordions={openAccordions}
              setOpenAccordions={setOpenAccordions}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
              selectedItem={selectedItem}
              onDrop={handleDrop}
            />
          </Box>
          {/* Show message if no news baskets are available */}
          {filteredData &&
            filteredData.length > 0 &&
            !filteredData.some(
              (item) =>
                item.icon === 'ShoppingBag' ||
                item.title?.toLowerCase().includes('basket') ||
                (item.children &&
                  item.children.some(
                    (child) =>
                      child.icon === 'ShoppingBag' ||
                      child.title?.toLowerCase().includes('basket')
                  ))
            ) && (
              <Box sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="body2" color="textSecondary">
                  No news baskets available for dropping news items.
                </Typography>
              </Box>
            )}
        </Box>
      </Box>
    </DndProvider>
  );
});
MainListFilters.displayName = 'MainListFilters';

MainListFilters.propTypes = {
  isInDigitalBuilder: PropTypes.bool,
};

export default MainListFilters;
