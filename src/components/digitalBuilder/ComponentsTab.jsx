import {
  Box,
  Typography,
  IconButton,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
} from '@mui/material';
import { CirclePlus, PencilLine } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';

import { toast } from 'sonner';
import {
  getComponentData,
  updateComponent,
  addComponent,
  componentRevisions,
} from '../../api/digitalBuilder';
import * as UiComponents from '../ui';

import { CustomTooltip } from '../ui';
import ComponentEditorModal from './ComponentEditorModal';
import ComponentSearch from './ComponentSearch';

const ComponentsTab = ({ components, loading, updateList }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filteredComponents, setFilteredComponents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [componentData, setComponentData] = useState({
    id: '',
    title: '',
    category: '',
    html: '',
    mode: 'html',
  });
  const [componentRevData, setComponentRevData] = useState([]);
  const [loadingEditorData, setLoadingEditorData] = useState(false);
  const [showComponentForm, setShowComponentForm] = useState(true);
  const [isSaving, setIsSaving] = useState(false);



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

  const handleEditClick = async (component) => {
    setIsModalOpen(true);
    setLoadingEditorData(true);
    setIsEdit(true);

    try {
      const [componentDataRes, componentRevisionsRes] = await Promise.all([
        getComponentData({ id: component.id }),
        componentRevisions({ component_id: component.id }),
      ]);

      if (componentDataRes?.success) {
        setComponentData({
          id: componentDataRes?.data?.component?.id,
          title: componentDataRes?.data?.component?.title,
          category: componentDataRes?.data?.component?.category,
          html: componentDataRes?.data?.component?.html,
          mode: componentDataRes?.data?.component?.mode || 'html',
        });
      }
      if (componentRevisionsRes?.success) {
        setComponentRevData(componentRevisionsRes?.data);
      }
    } catch (error) {
      console.error('Error fetching component data', error);
    }

    setLoadingEditorData(false);
  };

  const handleAddClick = () => {
    setComponentData({
      id: '',
      title: '',
      category: '',
      html: '',
      mode: 'html',
    });
    setIsEdit(false);
    setIsModalOpen(true);
  };
  const saveComponent = async (formData) => {
    setIsSaving(true);

    const payload = {
      ...formData,
      ...(componentData.id && {
        id: componentData.id,
        regenerate_preview: true,
        revision_comment: formData?.commit || 'Updated',
      }),
    };

    try {
      if (componentData.id) {
        await updateComponent(payload);
        toast.success('Component updated successfully!');

        // ✅ After update, refetch fresh componentData and fresh revisions
        const [newComponentDataRes, newRevisionsRes] = await Promise.all([
          getComponentData({ id: componentData.id }),
          componentRevisions({ component_id: componentData.id }),
        ]);

        // ✅ Update componentData
        if (newComponentDataRes?.success) {
          const data = newComponentDataRes.data.component;
          setComponentData({
            id: data.id,
            title: data.title,
            category: data.category,
            html: data.html,
            mode: data.mode || 'html',
          });
        }

        // ✅ Update componentRevData
        if (newRevisionsRes?.success) {
          setComponentRevData(newRevisionsRes.data || []);
        }
      } else {
        await addComponent(payload);
        toast.success('Component added successfully!');
      }

      // ✅ Always refresh main list
      updateList((prev) => prev + 1);
    } catch (error) {
      console.error('Error saving component', error);
      toast.error('Failed to save component.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    setIsModalOpen(false);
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
  const handleModuleClose = () => {
    setIsModalOpen(false);
    setShowComponentForm(true);
  };
  return (
    <>
      <Box className="leftBarHeader">
        <Typography
          variant="h3"
          display={'flex'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          Components
          <IconButton aria-label="Add Component" onClick={handleAddClick}>
            <CirclePlus size={20} />
          </IconButton>
        </Typography>
      </Box>
      
      <ComponentSearch
        categories={components?.categories?.map(cat => cat.title || cat.value)}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        onSearchChange={setSearchTerm}
      />

      <Box className="leftBarContent">
        <Box sx={{ marginTop: 3, padding: '2px 10px' }}>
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
                        <CustomTooltip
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
                              <UiComponents.CustomImage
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
                        </CustomTooltip>
                      </Box>
                      <UiComponents.CustomIconButton
                        color="secondary"
                        aria-label="comments"
                        size="large"
                        onClick={() => handleEditClick(component)}
                      >
                        <PencilLine size={20} />
                      </UiComponents.CustomIconButton>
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

      <ComponentEditorModal
        open={isModalOpen}
        isEdit={isEdit}
        showComponentForm={showComponentForm}
        loadingEditorData={loadingEditorData}
        componentData={componentData}
        revisionsData={componentRevData}
        categoryList={components?.categories}
        isSaving={isSaving}
        handleClose={handleModuleClose}
        handleSave={saveComponent}
        toggleFormRevision={() => setShowComponentForm((prev) => !prev)}
        setComponentData={setComponentData}
      />
    </>
  );
};

ComponentsTab.propTypes = {
  components: PropTypes.object.isRequired,
  loading: PropTypes.bool.isRequired,
  updateList: PropTypes.func.isRequired,
};

export default ComponentsTab;
