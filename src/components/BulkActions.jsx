import { Box, Tooltip, Typography } from '@mui/material';
import {
  Archive,
  ChevronDown,
  CirclePlus,
  Download,
  ListPlus,
  Star,
  Trash,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { endPoints } from '../api/endpoints';
import { deleteApiCallSafe } from '../api/methods';
import {
  getFilterCategories as getFilterCategoriesApi,
  archiveNews,
} from '../api/news';
import ActionDropdown from '../pages/Stories/ActionDropdown';
import palette from '../theme/palette';
import { MEDIA_ACTIONS_DROPDOWN } from '../utils/storiesMediaUtils/mediaUtils';
import {
  fetchDownloadNews,
  handleDownloadNewsResponse,
} from '../utils/storiesMediaUtils/storiesUtils';

import * as UiComponents from './ui';
import { CustomCheckbox, CustomIconButton } from './ui';

const BulkActions = ({
  selectedItems,
  selectedStoriesData,
  setSelectedItems,
  allChecked,
  toggleAll,
  isInDigitalBuilder = false,
  handleStoreSelectedStories,
  listType,
  handleMoreIconDropdown,
  convertToStory,
  handleActionsDropdown,
  isNews = true,
  basketId,
  resetFunc,
}) => {
  const [newsBasketItems, setNewsBasketItems] = useState([]);

  const renderBasketItems = (items) => {
    return items?.flatMap((item) => {
      const children = item?.children ? renderBasketItems(item.children) : [];
      return [item, ...children];
    });
  };
  const dropdownOptions = renderBasketItems(newsBasketItems);

  const userIds = selectedItems?.map((item) => item).join(',');

  const getFilterCategories = async () => {
    try {
      const response = await getFilterCategoriesApi({
        filter_category: 'news_baskets',
      });
      if (response.success) {
        setNewsBasketItems(response.data);
      }
    } catch (error) {
      console.error('Error fetching filter categories:', error);
    }
  };

  useEffect(() => {
    if (listType === 'news') {
      getFilterCategories();
    }
  }, []);

  const handleArchive = async () => {
    try {
      const response = await archiveNews({
        id: selectedItems,
      });
      if (response.success) {
        toast.success('News archived successfully');
        setSelectedItems([]);
      }
    } catch (error) {
      console.error('Error archiving news:', error);
      toast.error('Error archiving news');
    }
  };

  const handleNewsDelete = async () => {
    if (isNews) {
      const response = await deleteApiCallSafe(endPoints.news.list, {
        ids: selectedItems,
      });
      if (response.success) {
        toast.success('News deleted successfully');
        setSelectedItems([]);
        resetFunc();
      } else {
        toast.error('Error deleting news');
      }
    } else {
      const response = await deleteApiCallSafe(
        endPoints.news.removeFromNewsBasket,
        {
          basket_id: basketId,
          news_items_ids: selectedItems,
        }
      );
      if (response.success) {
        toast.success('News removed from basket successfully');
        setSelectedItems([]);
        resetFunc();
      } else {
        toast.error('Error removing news from basket');
      }
    }
  };

  const handleDownloadNews = async () => {
    try {
      const response = await fetchDownloadNews(selectedItems);
      await handleDownloadNewsResponse(response);
    } catch (error) {
      console.error('Error downloading news:', error);
      toast.error('Error downloading news');
    }
  };

  const clearSelectedItems = () => {
    setSelectedItems([]);
  };

  return (
    <Box className="subHeader" sx={{ mb: 2, height: '69px' }}>
      <Box className="subheaderLeft" sx={{ flexGrow: 1 }}>
        {listType !== 'media' && (
          <Typography variant="body1" component="h6">
            <CustomCheckbox
              disableRipple
              size="small"
              onClick={() => toggleAll()}
              checked={allChecked}
            />
            {selectedItems?.length} {listType} Items selected
          </Typography>
        )}
      </Box>
      {listType === 'media' && (
        <Box className="media-head-actions">
          <Box>
            <UiComponents.CustomSelect
              options={MEDIA_ACTIONS_DROPDOWN}
              onChange={(option) => {
                handleActionsDropdown(option);
              }}
              size="medium"
              minWidth="250px"
              placeholder="Select Action"
              IconComponent={ChevronDown}
            />
          </Box>
        </Box>
      )}
      <Box className="subheaderRight">
        {isInDigitalBuilder ? (
          <CustomIconButton size="large" onClick={handleStoreSelectedStories}>
            <CirclePlus size={16} />
          </CustomIconButton>
        ) : (
          <>
            {listType === 'news' && (
              <Box className="viewsIcons">
                <>
                  <UiComponents.CustomDropDown
                    options={dropdownOptions}
                    onOptionSelect={(option) => {
                      handleMoreIconDropdown(option);
                    }}
                    className="custom-menu"
                    size="large"
                    icon={Star}
                  />
                  <CustomIconButton
                    size="large"
                    color="secondary"
                    onClick={convertToStory}
                  >
                    <Tooltip title="Convert to story">
                      <ListPlus size={16} />
                    </Tooltip>
                  </CustomIconButton>
                  <CustomIconButton size="large" color="secondary">
                    <Tooltip title="Download">
                      <Download size={16} onClick={handleDownloadNews} />
                    </Tooltip>
                  </CustomIconButton>
                  <CustomIconButton size="large" color="secondary">
                    <Tooltip title="Archive">
                      <Archive size={16} onClick={handleArchive} />
                    </Tooltip>
                  </CustomIconButton>
                  <CustomIconButton size="large" color="secondary">
                    <Tooltip title="Delete" onClick={handleNewsDelete}>
                      <Trash size={16} />
                    </Tooltip>
                  </CustomIconButton>
                </>
              </Box>
            )}
            {listType === 'stories' && (
              <>
                <ActionDropdown
                  selectedItems={selectedItems}
                  selectedStoriesData={selectedStoriesData}
                  clearSelectedItems={clearSelectedItems}
                />
              </>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};

BulkActions.propTypes = {
  selectedItems: PropTypes.array.isRequired,
  selectedStoriesData: PropTypes.array,
  setSelectedItems: PropTypes.func.isRequired,
  allChecked: PropTypes.bool.isRequired,
  toggleAll: PropTypes.func.isRequired,
  listType: PropTypes.string,
  onSetFavourite: PropTypes.func,
  isInDigitalBuilder: PropTypes.bool,
  handleStoreSelectedStories: PropTypes.func,
  handleMoreIconDropdown: PropTypes.func,
  convertToStory: PropTypes.func,
  handleActionsDropdown: PropTypes.func,
  isNews: PropTypes.bool,
  basketId: PropTypes.string | PropTypes.number,
  resetFunc: PropTypes.func,
};

export default BulkActions;
