import { Box } from '@mui/material';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

import SearchSideDrawer from '../../../components/common/SearchSideDrawer';
import { PATHS } from '../../../routes/routePaths';

import ArchiveComponent from './components/ArchiveComponent';
import DailymotionComponent from './components/DailymotionComponent';
import EventsComponent from './components/EventsComponent';
import NewsComponent from './components/NewsComponent';
import PixabayComponent from './components/PixabayComponent';
import YouTubeComponent from './components/YouTubeComponent';

const StorySearch = () => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState(1);
  const { story_id } = useParams();
  const StoryItems = useSelector((state) => state.common.navigationStory.items);
  const navigate = useNavigate();

  const filteredStoryItems = StoryItems?.find(
    (item) => item.label === 'Search'
  );

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleTabChange = (newValue) => {
    setSelectedTab(newValue);
    setSearchQuery('');
  };

  const renderComponent = () => {
    switch (selectedTab) {
      case 1:
        return <NewsComponent searchQuery={searchQuery} />;
      case 2:
        return (
          <PixabayComponent
            searchQuery={searchQuery}
            setSearchQuery={handleSearchChange}
          />
        );
      case 3:
        return (
          <YouTubeComponent
            searchQuery={searchQuery}
            setSearchQuery={handleSearchChange}
          />
        );
      case 4:
        return <DailymotionComponent searchQuery={searchQuery} />;
      case 5:
        return <EventsComponent searchQuery={searchQuery} />;
      case 6:
        return <ArchiveComponent searchQuery={searchQuery} />;
      default:
        return null;
    }
  };

  const onclose = () => {
    dispatch({ type: 'CLOSE_DRAWER' });
    navigate(`${PATHS.STORY}/${story_id}`);
  };

  return (
    <SearchSideDrawer
      title="Search"
      closeClick={onclose}
      handleTabChange={handleTabChange}
      storyItems={filteredStoryItems}
      tabIndex={selectedTab}
      maxWidth="1440px"
    >
      <Box>{renderComponent()}</Box>
    </SearchSideDrawer>
  );
};

export default StorySearch;
