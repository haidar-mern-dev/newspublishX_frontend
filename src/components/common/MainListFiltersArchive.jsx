import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
} from '@mui/material';
import {
  FolderOpen,
  Image,
  ShoppingBag,
  FileChartColumnIncreasing,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { useState, memo, useEffect } from 'react';
import 'assets/scss/MainListFilters.scss';
import { useDispatch } from 'react-redux';
import { setStoryArchiveBreadcrumb } from '../../store/actions/storyArchiveActions';
import { CustomSearchBar } from '../ui';

const dummyMenu = [
  {
    key: 'filters',
    label: 'Filters',
    Icon: FileChartColumnIncreasing,
  },
  {
    key: 'lightbox',
    label: 'Lightbox',
    Icon: Image,
  },
  {
    key: 'storages',
    label: 'Storages',
    Icon: Image,
    children: [
      {
        key: 'images',
        label: 'Images',
        Icon: FolderOpen,
        children: [
          {
            key: 'textFilterSample',
            label: 'Text Filter Sample English',
            Icon: FolderOpen,
          },
          {
            key: 'forWebTeam1',
            label: 'For Web Team 1',
            Icon: FolderOpen,
          },
        ],
      },
      {
        key: 'textFilter',
        label: 'Text Filter Sample English',
        Icon: FolderOpen,
      },
      {
        key: 'forWebTeam',
        label: 'For Web Team',
        Icon: FolderOpen,
      },
    ],
  },
  {
    key: 'baskets',
    label: 'Baskets',
    Icon: ShoppingBag,
  },
];

const MainListFiltersArchive = memo(() => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openKeys, setOpenKeys] = useState({});       
  const [selectedPath, setSelectedPath] = useState([]);
  const dispatch = useDispatch();
  const toggleKey = key =>
    setOpenKeys(ok => ({ ...ok, [key]: !ok[key] }));

  // recursive renderer
  const renderItems = (items, parents = []) =>
    items.map(item => {
      const { key, label, Icon, children } = item;
      const isOpen = !!openKeys[key];
      const depth = parents.length;

      return (
        <Box key={key}>
          <ListItemButton
            onClick={() => {
              if (children) {
                toggleKey(key);
              } else {
                setSelectedPath([...parents, label]);
                 dispatch(setStoryArchiveBreadcrumb([...parents, label]))
              }
            }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              px: 2,
              py: 1,
              pl: 2 + depth * 2,
              mb: 1,
            }}
          >
            <ListItemIcon sx={{ minWidth: 24 }}>
              <Icon size={18} />
            </ListItemIcon>

            <ListItemText
              primary={label}
              primaryTypographyProps={{ fontSize: 14 }}
            />

            {children && (
              <>
                <Box
                  component="span"
                  sx={{
                    flex: 20,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    mx: 1,
                    alignSelf: 'center',
                  }}
                />
                {isOpen ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </>
            )}
          </ListItemButton>

          {children && (
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              <List disablePadding>
                {renderItems(children, [...parents, label])}
              </List>
            </Collapse>
          )}
        </Box>
      );
    });

  useEffect(() => {
    dispatch(setStoryArchiveBreadcrumb(['Storages', 'Images', 'Text Filter Sample English']));
  }, []);

  return (
    <Box className="listedRightFilters" >
      <Box sx={{ height: '100vh', backgroundColor: '#fff' }}>
        <Box className="searchWrap">
          <CustomSearchBar
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </Box>
        <Box
          component="nav"
          sx={{
            bgcolor: 'background.paper',
            pt: 1,
          }}
        >
          <List disablePadding>
            {renderItems(dummyMenu)}
          </List>
        </Box>
      </Box>

    </Box>
  );
});

MainListFiltersArchive.displayName = 'MainListFiltersArchive';
export default MainListFiltersArchive;
