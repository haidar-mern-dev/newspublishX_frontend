import { Box } from '@mui/material';
import 'assets/scss/PageTracker.scss';
import 'assets/scss/common/Layout.scss';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from 'components/common/Header';
import AdsTab from '../../components/publishWindow/AdsTab';
import Filters from '../../components/publishWindow/Filters';
import PageLibrariesTab from '../../components/publishWindow/PageLibrariesTab';
import StoriesTab from '../../components/publishWindow/StoriesTab';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const PublishWindow = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const getFiltersFromParams = () => {
    const channel_id = searchParams.get('channel_id');
    const section_id = searchParams.get('section_id');
    const page = searchParams.get('page');
    const status = searchParams.get('status');
    const users = searchParams.get('users');
    const authors = searchParams.get('authors');
    const storyflag = searchParams.get('storyflag');
    const date = searchParams.get('date');
    
    return {
      channel_id: channel_id ? parseInt(channel_id) : null,
      section_id: section_id ? parseInt(section_id) : null,
      page: page ? parseInt(page) : null,
      status: status ? parseInt(status) : null,
      users: users ? parseInt(users) : null,
      authors: authors ? parseInt(authors) : null,
      storyflag: storyflag ? parseInt(storyflag) : null,
      date: date || null,
    };
  };

  const updateFilters = (newFilters) => {
    const updatedParams = new URLSearchParams(searchParams);
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value === null || value === '') {
        updatedParams.delete(key);
      } else {
        // Handle both primitive values and objects with .value property
        const paramValue = typeof value === 'object' && value.value !== undefined ? value.value : value;
        updatedParams.set(key, paramValue);
      }
    });
    
    // Update URL
    setSearchParams(updatedParams);
  };

  const breadcrumbs = [
    { label: 'Print', to: PATHS.PRINT },
    { label: 'Publish Window', to: '' },
  ];

  const publishTabs = [
    {
      id: 'Stories',
      label: 'Stories',
      content: (
        <>
          <StoriesTab />
        </>
      ),
    },
    {
      id: 'Page Libraries',
      label: 'Page Libraries',
      content: (
        <>
          <PageLibrariesTab />
        </>
      ),
    },
    {
      id: 'Ads',
      label: 'Ads',
      content: (
        <>
          <AdsTab />
        </>
      )
    },
  ];

  const [activeTab, setActiveTab] = useState(publishTabs[0].id);

  return (
    <>
      <Header
        customClass="publish-window-header"
        title="Publish Window"
        breadcrumbs={breadcrumbs}
      ></Header>

      <Box className="publish-window-outer">
        <Filters 
          filters={getFiltersFromParams()} 
          updateFilters={updateFilters} 
        />

        <Box>
          {/* Tabs  */}
          <Box
            className="calenderFilterbtn"
            sx={{
              display: 'flex',

              '& > *': {
                borderBottom: '1px solid #DCDEE6',
                borderRadius: '0',
                width: '100%',
                display: 'flex',
                justifyContent: 'space-evenly',
              },
            }}
          >
            <Box>
              {publishTabs.map((tab) => (
                <UiComponents.CustomButton
                  key={tab.id}
                  variant="text"
                  size="medium"
                  className={activeTab === tab.id ? 'active' : ''}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </UiComponents.CustomButton>
              ))}
            </Box>
            {/* Tabs  */}
          </Box>

          {/* Tab Content */}
          <Box className="publish-tab-content">
            {publishTabs.map((tab) => (
              <div
                key={tab.id}
                className="tab-panel"
                style={{ display: activeTab === tab.id ? 'block' : 'none' }}
              >
                {tab.content}
              </div>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default PublishWindow;
