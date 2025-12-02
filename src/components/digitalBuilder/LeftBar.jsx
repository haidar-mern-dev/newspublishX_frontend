import {
  Box,
  FormControl,
  MenuItem,
  Select,
  IconButton,
  Stack,
} from '@mui/material';
import {
  FileStack,
  GitCompare,
  Settings,
  Component,
  LayoutTemplate,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import 'assets/scss/Form.scss';
import 'assets/scss/digitalBuilder/leftBar.scss';
import { useDispatch, useSelector } from 'react-redux';
import {
  getPages,
  getCommons,
  getChannelGlobalSettings,
  getComponents,
  getTemplateComponents,
  getChannels,
} from '../../api/digitalBuilder';
import { setSelectedChannel } from '../../store/actions/digitalBuilderActions';
import CommonsTab from './CommonsTab';
import ComponentsTab from './ComponentsTab';
import PagesTab from './PagesTab';
import SettingsTab from './SettingsTab';
import TamplateComponents from './TamplateComponenets';

const LeftBar = ({
  setSelectedPageId,
  setDocumentationModal,
  updateComponents,
}) => {
  const dispatch = useDispatch();
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  const [activeTab, setActiveTab] = useState('pages');
  const [channels, setChannels] = useState([]);
  const [pages, setPages] = useState([]);
  const [commons, setCommons] = useState([]);
  const [settings, setSettings] = useState([]);
  const [components, setComponents] = useState([]);
  const [templateComponents, setTemplateComponents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editPageMode, setEditPageMode] = useState(false);
  const [update, setUpdate] = useState(0);

  const handleChannelChange = (event) => {
    const selectedChannel = event.target.value;
    dispatch(setSelectedChannel(selectedChannel));
  };

  const fetchChannels = async () => {
    try {
      const response = await getChannels({
        channel_type: 'CMS',
      });
      setChannels(response.data || []);
    } catch (error) {
      console.error('Error fetching channels:', error);
      setChannels([]);
    }
  };

  const fetchData = async () => {
    if (!activeChannelId) return;

    setIsLoading(true);

    try {
      const [
        pagesResponse,
        commonsResponse,
        settingsResponse,
        componentsResponse,
        templateComponentsResponse,
      ] = await Promise.all([
        getPages({ channel_id: activeChannelId }),
        getCommons(),
        getChannelGlobalSettings({ channel_id: activeChannelId }),
        getComponents({ channel_id: activeChannelId }),
        getTemplateComponents(),
        
      ]);
      
      setPages(pagesResponse.data);
      setCommons(commonsResponse.data);
      setSettings(settingsResponse.data);
      setComponents(componentsResponse.data);
      updateComponents(componentsResponse.data);
      setTemplateComponents(templateComponentsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchChannels();
  }, []);

  useEffect(() => {
    fetchData();
  }, [activeChannelId, update]);
  const switchTab = (tabName) => {
    setActiveTab(tabName);
    if (tabName !== 'pages') {
      setEditPageMode(false); // 👈 reset on tab switch
    }
  };

  const fetchPages = async () => {
    if (!activeChannelId) return;
    setIsLoading(true);
    try {
      const response = await getPages({ channel_id: activeChannelId });
      setPages(response.data);
    } catch (error) {
      console.error('Failed to fetch pages:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const refetchComponents = async () => {
    try {
      const response = await getComponents();
      setComponents(response.data);
      setActiveTab('components'); // Switch to components tab after cloning
    } catch (error) {
      console.error('Failed to refetch components:', error);
    }
  };
  return (
    <>
      <Box className="leftBar">
        <Box>
          {!editPageMode && channels?.length > 0 && (
            <Box className="publicationsDropdown" sx={{ padding: '16px 12px' }}>
              <FormControl fullWidth>
                <Select
                  value={activeChannelId || ''}
                  onChange={handleChannelChange}
                >
                  {channels.map((channel) => (
                    <MenuItem key={channel.PUB_ID} value={channel.PUB_ID}>
                      {channel.PUB_NAME}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          )}
        </Box>
        <Box>
          <Stack
            className="blueBar"
            direction="row"
            justifyContent={'space-evenly'}
            alignItems="stretch"
            spacing={2}
          >
            <IconButton
              size="large"
              aria-label="comments"
              onClick={() => switchTab('pages')}
              className={activeTab === 'pages' ? 'active' : ''}
            >
              <FileStack size={20} />
            </IconButton>
            <IconButton
              size="large"
              aria-label="comments"
              onClick={() => switchTab('commons')}
              className={activeTab === 'commons' ? 'active' : ''}
            >
              <GitCompare size={20} />
            </IconButton>
            <IconButton
              size="large"
              aria-label="comments"
              onClick={() => switchTab('settings')}
              className={activeTab === 'settings' ? 'active' : ''}
            >
              <Settings size={20} />
            </IconButton>
            <IconButton
              size="large"
              aria-label="comments"
              onClick={() => switchTab('components')}
              className={activeTab === 'components' ? 'active' : ''}
            >
              <Component size={20} />
            </IconButton>
            <IconButton
              size="large"
              aria-label="comments"
              onClick={() => switchTab('template_components')}
              className={activeTab === 'template_components' ? 'active' : ''}
            >
              <LayoutTemplate size={20} />
            </IconButton>
          </Stack>
        </Box>
        {activeTab === 'pages' && (
          <PagesTab
            pages={pages}
            loading={isLoading}
            channelId={activeChannelId}
            fetchPages={fetchPages}
            setEditPageModeOn={setEditPageMode}
            setSelectedPageId={setSelectedPageId}
          />
        )}
        {activeTab === 'commons' && (
          <CommonsTab
            commons={commons}
            loading={isLoading}
            setDocumentationModal={setDocumentationModal}
          />
        )}
        {activeTab === 'settings' && (
          <SettingsTab settings={settings} loading={isLoading} />
        )}
        {activeTab === 'components' && (
          <ComponentsTab
            updateList={setUpdate}
            components={components}
            loading={isLoading}
          />
        )}
        {activeTab === 'template_components' && (
          <TamplateComponents
            components={templateComponents}
            loading={isLoading}
            refetchComponents={refetchComponents}
            setActiveTab={setActiveTab}
          />
        )}
      </Box>
    </>
  );
};

LeftBar.propTypes = {
  updateComponents: PropTypes.func,
  setSelectedPageId: PropTypes.any,
  setDocumentationModal: PropTypes.func,
};

export default LeftBar;
