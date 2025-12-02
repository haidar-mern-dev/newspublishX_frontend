import {
  Box,
  Divider,
  Grid,
  Typography,
  Card,
  CardContent,
  CircularProgress,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { convertToExistingArticle, getStoriesList } from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import useDebounce from '../../hooks/useDebounce';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import { truncateText } from '../../utils';
import ReusableModal from '../common/ReusableModal';
import { CustomButton, CustomInput, CustomSelect } from '../ui';

function ConvertToExistingArticle({ open, onClose, selectedIds }) {
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const dispatch = useDispatch();
  const [isSaving, setIsSaving] = useState(false);
  const [filteredStories, setFilteredStories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChannel, setSelectedChannel] = useState({});
  const [loadingStories, setLoadingStories] = useState(false);
  const { handleApiError } = useError();
  const [formData, setFormData] = useState({
    storyIds: [],
  });
  const debouncedSearch = useDebounce(searchQuery, 500);

  useEffect(() => {
    setFormData({ ...formData, storyIds: selectedIds });
  }, [selectedIds]);

  useEffect(() => {
    if (!dropdownData?.channels.length) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData?.channels]);

  useEffect(() => {
    if (open) {
      fetchStories();
    }
  }, [open, selectedChannel, debouncedSearch]);

  const handleChannelFilter = (e) => {
    setSelectedChannel(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const fetchStories = async () => {
    setLoadingStories(true);
    const payload = {
      page: 1,
      per_page: 200,
      ...(selectedChannel?.value && {
        channel_ids: [selectedChannel?.value],
      }),
      ...(debouncedSearch && { search_criteria: debouncedSearch }),
    };
    const response = await getStoriesList(payload, handleApiError);
    if (response?.success) {
      setFilteredStories(response.data);
    }
    setLoadingStories(false);
  };

  const handleConvertArticle = async (storyId) => {
    setIsSaving(true);
    const payload = {
      story_id: storyId,
      news_items: selectedIds,
    };
    const response = await convertToExistingArticle(payload, handleApiError);
    if (response?.success) {
      toast.success('News items added to article successfully');
      onClose();
    }
    setIsSaving(false);
  };

  return (
    <ReusableModal
      open={open}
      handleClose={onClose}
      title="Convert to Existing Article"
    >
      <Box className="noPad">
        <Box sx={{ mb: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <CustomInput
                label="Search"
                placeholder="Type to search"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomSelect
                label="Channel"
                value={selectedChannel}
                onChange={handleChannelFilter}
                options={dropdownData?.channels?.map((channel) => ({
                  value: channel.PUB_ID,
                  label: channel.PUB_NAME,
                }))}
                fullWidth
              />
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mt: 2, maxHeight: '400px', overflowY: 'auto' }}>
          <Typography variant="body1" sx={{ mb: 2, fontWeight: 600 }}>
            Select an Article ({filteredStories.length} found)
          </Typography>
          {loadingStories ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={2}>
              {filteredStories.map((story) => (
                <Grid item xs={12} key={story.id}>
                  <Card
                    sx={{
                      border: '1px solid #e0e0e0',
                      '&:hover': {
                        borderColor: '#1976d2',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      },
                    }}
                  >
                    <CardContent
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        p: 2,
                      }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{ mb: 1, fontWeight: 600 }}
                        >
                          {truncateText(
                            story.A_TITLE ||
                              story.A_SUBTITLE ||
                              story.A_ID + ' - ' + story.A_NAME,
                            50
                          )}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mb: 1 }}
                        >
                          {truncateText(story.A_HEADLINE || story.A_BODY, 200)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {story?.publication?.PUB_NAME} |{' '}
                          {story?.CREATED_BY?.USERNAME} |{' '}
                          {story?.section?.SEC_NAME}
                        </Typography>
                      </Box>
                      <CustomButton
                        variant="contained"
                        color="primary"
                        size="small"
                        onClick={() => handleConvertArticle(story.A_ID)}
                        disabled={isSaving}
                        sx={{ minWidth: '80px' }}
                      >
                        Select
                      </CustomButton>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
              {filteredStories.length === 0 && !loadingStories && (
                <Grid item xs={12}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ textAlign: 'center', py: 4 }}
                  >
                    No stories found matching your criteria
                  </Typography>
                </Grid>
              )}
            </Grid>
          )}
        </Box>
      </Box>
    </ReusableModal>
  );
}

ConvertToExistingArticle.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  selectedIds: PropTypes.array.isRequired,
  onSuccess: PropTypes.func,
};

export default ConvertToExistingArticle;
