import { Box, Card, CircularProgress, Grid, InputAdornment, Pagination } from '@mui/material';
import { Plus, Search, X } from 'lucide-react';
import PropTypes from "prop-types";
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from 'components/common/Header';
import { getDailyMotionList, getProviderUiConfig, getVideoStreamData } from '../../api/videoStream';
import { CustomButton, CustomInput, CustomSelect } from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import useDebounce from '../../hooks/useDebounce';
import { PATHS } from '../../routes/routePaths';

import VideoAddEditModal from './VideoStreamComponent/DailyMotionAddEdit';
import VideoStreamCard from './VideoStreamComponent/VideoStreamCard';
import VideoStreamDetails from './VideoStreamComponent/VideoStreamDetails';

const VideoStream = ({ upload = false, isStory = false }) => {
  const [uploadModal, setUploadModal] = useState(upload);
  const [editModal, setEditModal] = useState(false);
  const [channelList, setChannelList] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState('');
  const [videoStreamData, setVideoStreamData] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('created_at');
  const [searchValue, setSearchValue] = useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchValue, 500);
  const [providerUiConfig, setProviderUiConfig] = useState(null);
  const {handleApiError} = useError();
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 15,
    total_items: 0,
    total_pages: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const breadcrumbs = [
    { label: 'Publish', to: PATHS.PRINT },
    { label: 'Video Stream', to: '' },
  ];

  const SORT_BY_OPTIONS = [
    { value: 'recent', label: 'Recent' },
    { value: 'trending', label: 'Trending' },
    { value: 'old', label: 'Old' },
    { value: 'random', label: 'Random' },
  ];

  const fetchChannelList = async () => {
    const response = await getDailyMotionList();
    if(response.success){
      setChannelList(
        response.data.map((item) => ({
          value: item.id,
          label: item.title,
        }))
      );
    }
  }

  const fetchVideoStreamData = async (page = 1) => {
    setIsLoading(true);
    try {
      const payload = {
        page,
        limit: pagination.per_page,
        search: searchParams.get('search'),
        sort: sortBy?.value,
      };
      if (selectedChannel) {
        payload.channel = selectedChannel?.value;
      }
      const response = await getVideoStreamData(payload);
      if(response.success){
        setVideoStreamData(response.data);
        setPagination(response.pagination);
      } else {
        handleApiError?.(response);
      }
    } catch (error) {
      handleApiError?.(error);
    } finally {
      setIsLoading(false);
    }
  }

  const fetchProviderUiConfig = async () => {
    const response = await getProviderUiConfig(handleApiError);
    if(response.success){
      setProviderUiConfig(response.data);
    }
  }


  useEffect(() => {
    fetchChannelList();
    fetchVideoStreamData();
    fetchProviderUiConfig();
  }, []);

  useEffect(() => {
    if (debouncedSearch) {
      setSearchParams({ search: debouncedSearch });
    } else {
      setSearchParams({});
    }
  }, [debouncedSearch]);

  useEffect(() => {
    fetchVideoStreamData(1);
  }, [searchParams.get('search'), selectedChannel, sortBy]);

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, current_page: page }));
    fetchVideoStreamData(page);
  };

  const handleChannelChange = (e) => {
    setSelectedChannel(e.target.value);
  };

  const handleSortByChange = (e) => {
    setSortBy(e.target.value);
  };


  return (
    <>
      {!isStory && (
        <Header title="Video Stream" breadcrumbs={breadcrumbs}>
          <CustomButton
            variant="contained"
            color="primary"
            startIcon={<Plus size={16} />}
            onClick={() => {
              setUploadModal(true);
              setEditModal(false);
            }}
          >
            Add New
          </CustomButton>
        </Header>
      )}
      <Box
        sx={{
          width: '100%',
        }}
      >
        <Grid container spacing={2}>
          <Grid item xs={2}>
            <CustomInput
              startAdornment={
                <InputAdornment position="start">
                  <Search size={16} />
                </InputAdornment>
              }
              endAdornment={
                searchValue && (
                  <InputAdornment position="end">
                    <CustomButton
                      onClick={() => setSearchValue('')}
                      sx={{ minWidth: 'auto', padding: '4px' }}
                    >
                      <X size={16} />
                    </CustomButton>
                  </InputAdornment>
                )
              }
              onChange={(e) => setSearchValue(e.target.value)}
              value={searchValue}
              placeholder="Search Key,Title,Description"
              label={'Search'}
            />
          </Grid>
          <Grid item xs={2}>
            <CustomSelect
              isMultiple={false}
              name="channel"
              label="Channel"
              options={channelList}
              onChange={handleChannelChange}
              value={selectedChannel}
            />
          </Grid>
          <Grid item xs={2}>
            {providerUiConfig?.show_sort_filter && (
              <CustomSelect
                isMultiple={false}
                name="sort_by"
                label="Sort By"
                options={SORT_BY_OPTIONS}
                onChange={handleSortByChange}
                value={sortBy}
              />
            )}
          </Grid>
          {providerUiConfig?.show_account_info_storage && (
            <VideoStreamDetails />
          )}
        </Grid>
      </Box>
      <Card
        sx={{
          background: 'white',
          padding: '12px 20px',
          marginTop: '16px',
        }}
      >
        {isLoading ? (
          <Box
            sx={{
              minHeight: 340,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(410px, 1fr))',
                gap: 3,
              }}
            >
              {videoStreamData.map((item, index) => (
                <Box key={index}>
                  <VideoStreamCard
                    setEditModal={setEditModal}
                    setIsModalOpen={setUploadModal}
                    isStory={isStory}
                    item={item}
                    searchParams={searchParams}
                    setSearchParams={setSearchParams}
                    fetchVideoStreamData={fetchVideoStreamData}
                  />
                </Box>
              ))}
            </Box>
            {pagination.total_pages > 1 && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  mt: 3,
                  width: '100%',
                }}
              >
                <Pagination
                  count={pagination.total_pages || 1}
                  page={pagination.current_page}
                  onChange={(event, page) => handlePageChange(page)}
                  color="primary"
                  size="small"
                />
              </Box>
            )}
          </>
        )}
      </Card>

      <VideoAddEditModal
        isModalOpen={uploadModal}
        setIsModalOpen={setUploadModal}
        isEdit={editModal}
        channelList={channelList}
        fetchVideoStreamData={fetchVideoStreamData}
        providerUiConfig={providerUiConfig}
      />
    </>
  );
};

VideoStream.propTypes = {
  upload: PropTypes.bool,
  isStory: PropTypes.bool,
};

export default VideoStream;
