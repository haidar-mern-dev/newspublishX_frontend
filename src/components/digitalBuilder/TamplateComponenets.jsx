import {
  Box,
  Typography,
  IconButton,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
  InputAdornment,
} from '@mui/material';
import { Copy, Search } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { cloneTemplateComponent } from '../../api/digitalBuilder';
import useDebounce from '../../hooks/useDebounce';
import * as UiComponents from '../ui';

const TamplateComponents = ({
  components,
  loading,
  refetchComponents,
  setActiveTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filteredComponents, setFilteredComponents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const [searchInput, setSearchInput] = useState('');
  const debouncedSearchTerm = useDebounce(searchInput, 500);

  useEffect(() => {
    setSearchTerm(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  const handleChange = (e) => {
    setSearchInput(e.target.value);
  };

  useEffect(() => {
    if (components && components.components) {
      let filtered = components.components;
      if (selectedCategory) {
        filtered = filtered.filter(
          (component) => component.category === selectedCategory.value
        );
      }

      if (searchTerm) {
        filtered = filtered.filter((component) =>
          component.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setFilteredComponents(filtered);
    }
  }, [selectedCategory, searchTerm, components]);

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleCopyClick = async (component) => {
    try {
      await cloneTemplateComponent({ id: component.id });
      toast.success('Copied component successfully');
      refetchComponents();
      setActiveTab('components');
    } catch (error) {
      console.error('Error cloning component', error);
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }
  return (
    <>
      <Box className="leftBarHeader">
        <Typography
          variant="h3"
          display={'flex'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          Template Components
        </Typography>
      </Box>
      <Box sx={{ margin: '8px' }}>
        <UiComponents.CustomInput
          placeholder="Search"
          variant="outlined"
          onChange={handleChange}
          size="small"
          sx={{ p: 0 }}
          startAdornment={
            <InputAdornment>
              <Search size={20} />
            </InputAdornment>
          }
        />
      </Box>
      <Box sx={{ margin: '12px' }}>
        <UiComponents.CustomSelect
          label="Select Category"
          id="categorySelect"
          value={selectedCategory}
          onChange={handleCategoryChange}
          isMultiple={false}
          options={components?.categories?.map((category) => ({
            value: category.value,
            label: category.value === '' ? 'Other' : category.title,
          }))}
          placeholder="Select Category"
        />
      </Box>

      <Box className="leftBarContent">
        <Box sx={{ marginTop: 3, padding: '10px' }}>
          <List>
            {filteredComponents.length > 0 ? (
              filteredComponents.map((component) => (
                <ListItem key={component.id} disablePadding>
                  <ListItemButton>
                    <Box
                      width="100%"
                      display="flex"
                      justifyContent="space-between"
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          flexDirection: 'column',
                          width: '100px',
                        }}
                      >
                        <UiComponents.CustomTooltip
                          componentsProps={{
                            tooltip: { className: 'bigImageTooltip' },
                          }}
                          placement="right"
                          title={
                            <div
                              className="bigTooltipImage"
                              style={{
                                marginLeft: '100px',
                              }}
                            >
                              <img
                                src={`https://latest-np.layoutworkflows.com/backup/page_builder/new_builder_previews/${component.id}.png`}
                                alt={component.title}
                                style={{
                                  maxHeight: '200px',
                                }}
                              />
                            </div>
                          }
                        >
                          <img
                            src={`https://latest-np.layoutworkflows.com/backup/page_builder/new_builder_previews/${component.id}.png`}
                            alt={component.title}
                            style={{
                              width: '100px',
                              height: '100px',
                              border: '10px',
                              marginRight: '10px',
                              objectFit: 'contain',
                            }}
                          />
                          <Typography
                            sx={{
                              overflowWrap: 'break-word',
                            }}
                            width="100%"
                          >
                            {component.title}
                          </Typography>
                        </UiComponents.CustomTooltip>
                      </Box>

                      <IconButton
                        edge="end"
                        aria-label="Edit Component"
                        onClick={() => handleCopyClick(component)}
                      >
                        <Copy size={20} />
                      </IconButton>
                    </Box>
                  </ListItemButton>
                </ListItem>
              ))
            ) : (
              <Typography>No components found for this category</Typography>
            )}
          </List>
        </Box>
      </Box>
    </>
  );
};

TamplateComponents.propTypes = {
  components: PropTypes.shape({
    components: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        title: PropTypes.string,
        category: PropTypes.string,
      })
    ),
    categories: PropTypes.arrayOf(
      PropTypes.shape({
        value: PropTypes.string,
        title: PropTypes.string,
      })
    ),
  }),
  loading: PropTypes.bool,
  refetchComponents: PropTypes.func,
  setActiveTab: PropTypes.func,
};

export default TamplateComponents;
