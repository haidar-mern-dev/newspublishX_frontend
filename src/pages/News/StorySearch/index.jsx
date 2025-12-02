import { Box, Tab, Tabs, TextField } from '@mui/material';
import { useState } from 'react';
import { useDispatch } from 'react-redux';

import MainSideDrawer from '../../../components/common/MainSideDrawer';
import useDebounce from '../../../hooks/useDebounce';

import ArchiveComponent from './components/ArchiveComponent';
import DailymotionComponent from './components/DailymotionComponent';
import EventsComponent from './components/EventsComponent';
import NewsComponent from './components/NewsComponent';
import PixabayComponent from './components/PixabayComponent';
import YouTubeComponent from './components/YouTubeComponent';

const StorySearch = () => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState(0);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
    setSearchQuery('');
  };

  const renderComponent = () => {
    switch (selectedTab) {
      case 0:
        return <NewsComponent searchQuery={debouncedSearchQuery} />;
      case 1:
        return <PixabayComponent searchQuery={debouncedSearchQuery} />;
      case 2:
        return <YouTubeComponent searchQuery={debouncedSearchQuery} />;
      case 3:
        return <DailymotionComponent searchQuery={debouncedSearchQuery} />;
      case 4:
        return <EventsComponent searchQuery={debouncedSearchQuery} />;
      case 5:
        return <ArchiveComponent searchQuery={debouncedSearchQuery} />;
      default:
        return null;
    }
  };

  const onclose = () => {
    dispatch({ type: 'CLOSE_DRAWER' });
  };

  return (
    <MainSideDrawer title="Search" closeClick={onclose}>
      <Box>
        <Tabs
          className="searchTabs"
          value={selectedTab}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
          sx={{
            borderBottom: '1px solid #DCDEE6',
          }}
        >
          <Tab label="News" />
          <Tab label="Pixabay" />
          <Tab label="YouTube" />
          <Tab label="Dailymotion" />
          <Tab label="Events" />
          <Tab label="Archive" />
        </Tabs>

        <TextField
          variant="outlined"
          fullWidth
          placeholder="Search..."
          value={searchQuery}
          onChange={handleSearchChange}
          sx={{ mb: 4 }}
        />
        {renderComponent()}
      </Box>
    </MainSideDrawer>
  );
};

export default StorySearch;
