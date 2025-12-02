import { Box, Stack, Tooltip, Typography } from '@mui/material';
import {
  Download,
  Image,
  Info,
  Minus,
  MoreVertical,
  Plus,
  Repeat,
  Trash2,
  Type,
  UserRound,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDrag, useDragLayer } from 'react-dnd';
import { getEmptyImage } from 'react-dnd-html5-backend';
import { useSelector } from 'react-redux';
import palette from '../../theme/palette';
import { dateAndTimeFormat } from '../../utils/dateFormat';
import Images from '../../utils/images';
import {
  CustomBadge,
  CustomButton,
  CustomCheckbox,
  CustomIconButton,
  CustomImage,
  CustomMoreIconDropdown,
} from '../ui';
import ConvertToArticle from './ConvertToArticle';
import styles from './NewsList.module.scss';

const ItemTypes = {
  NEWS_CARD: 'newsCard',
};

// Custom drag preview component
const DragPreview = ({ item, isDragging }) => {
  if (!isDragging) return null;

  return (
    <Box
      sx={{
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 9999,
        left: 0,
        top: 0,
        width: '320px',
        backgroundColor: '#fff',
        border: '3px solid #1976d2',
        borderRadius: 2,
        padding: 2,
        transform: 'rotate(2deg)',
        opacity: 0.95,
      }}
    >
      <Typography
        variant="h6"
        fontWeight={700}
        sx={{ mb: 1, fontSize: '14px' }}
      >
        {item?.headline}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: palette.neutral[600],
          fontSize: '12px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {item.content}
      </Typography>
      <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="caption" color="primary" fontWeight="bold">
          📰 News Item - Drop on basket to save
        </Typography>
      </Box>
    </Box>
  );
};

// Custom drag layer to manage the drag preview
const CustomDragLayer = () => {
  const { isDragging, item, currentOffset } = useDragLayer((monitor) => ({
    item: monitor.getItem(),
    isDragging: monitor.isDragging(),
    currentOffset: monitor.getClientOffset(),
  }));

  if (!isDragging || !currentOffset) {
    return null;
  }

  const transform = `translate(${currentOffset.x}px, ${currentOffset.y}px)`;

  return (
    <div
      style={{
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 100,
        left: 0,
        top: 0,
        transform,
      }}
    >
      <DragPreview item={item} isDragging={isDragging} />
    </div>
  );
};

const NewsCard = ({
  item,
  layout,
  toggleItem,
  checked,
  isInBasket,
  handleOpenInfoModal,
  refetchNewsList,
  type,
  handleCopyNewsItem,
  newsIds,
  isBulkSelectionMode = false,
  isHighlightedNews = false,
  onDeleteNews,
  onDownloadNews,
  infoModalData,
}) => {
  const activeAddInternalLinksButton = useSelector(
    (state) => state.storiesState.setInternalStoryLinks
  );
  const isImageOnly = type === 'MEDIA';
  const [isConvertToStoryModalOpen, setIsConvertToStoryModalOpen] = useState(false);

  // Check if this news item is currently being shown in the info modal
  const isInfoOpenForThis = infoModalData && infoModalData?.ni_id === item.ni_id;

  // Add drag functionality - only for non-table layouts
  const [{ isDragging }, drag, preview] = useDrag({
    type: ItemTypes.NEWS_CARD,
    item: {
      id: item.ni_id,
      headline: item.ni_headline || item.ni_title,
      content: item.ni_content,
      provider: item.provider,
      type: 'news',
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: layout !== 'minimal' && !isBulkSelectionMode, // Don't allow dragging in table/minimal view or when bulk selecting
  });

  // Use empty image as drag preview to hide the default preview
  useEffect(() => {
    preview(getEmptyImage(), { captureDraggingState: true });
  }, [preview]);

  const handleDeleteItem = async () => {
    if (onDeleteNews) {
      const success = await onDeleteNews(item?.ni_id);
      if (success && refetchNewsList) {
        refetchNewsList();
      }
    }
  };

  const handleDownloadNews = async () => {
    if (onDownloadNews) {
      await onDownloadNews([item?.ni_id]);
    }
  };

  const handleCopyNewsItemClick = async () => {
    if (handleCopyNewsItem) {
      await handleCopyNewsItem(item);
    }
  };

  const renderNewsContent = () => {
    if (isImageOnly && layout === 'list') {
      return (
        <Box sx={{ display: 'flex', gap: 3 }}>
          <Box className={styles.newsCheckImage} sx={{ maxWidth: '250px' }}>
            <CustomImage
              src={Images.defaultImage}
              alt="..."
              sx={{ width: '100%', height: '100%' }}
            />
          </Box>
          <Box sx={{ width: 'calc(100% - 250px)' }}>
            {renderNewsText()}
          </Box>
        </Box>
      );
    }

    return (
      <>
        {isImageOnly ? (
          <Box className={styles.newsCheckImage} sx={{ maxWidth: '250px' }}>
            <CustomImage
              src={Images.defaultImage}
              alt="..."
              sx={{ width: '100%', height: '100%' }}
            />
          </Box>
        ) : (
          item?.ni_headline && (
            <Typography variant="body1" fontWeight={700} mb={1}>
              {item?.ni_headline}
            </Typography>
          )
        )}
        <Box>
          {renderNewsText()}
        </Box>
      </>
    );
  };

  const renderNewsText = () => (
    <>
      <Typography variant="body1" color={palette.neutral[800]} mb={1}>
        {item?.provider?.np_name}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          mb: 2,
          fontWeight: 400,
          color: palette.neutral[600],
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {item?.ni_content || ''}
      </Typography>
    </>
  );

  const renderNewsInfo = () => (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      <Typography
        variant="small"
        className={styles.newsInfo}
        color={palette.neutral[500]}
      >
        <Type size={12} />
        {item.word_count} Words
      </Typography>
      <Typography
        variant="small"
        className={styles.newsInfo}
        color={palette.neutral[500]}
      >
        <UserRound size={12} />
        {item?.provider?.np_name}
      </Typography>
      <Typography
        variant="small"
        className={styles.newsInfo}
        color={palette.neutral[500]}
      >
        <Image size={12} />
        {/* {item?.provider?.np_name} */}
      </Typography>
    </Box>
  );

  const renderBadges = () => (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <Stack direction="row" gap={2}>
        {isInBasket ? (
          <CustomBadge label="Basket" color="primary" />
        ) : (
          <CustomBadge label="News" color="primary" />
        )}
      </Stack>

      {!isInBasket &&
        item?.news_baskets
          .slice(0, 2)
          .map((basket) => (
            <CustomBadge
              key={basket.nb_id}
              label={basket.nb_name}
              color="success"
            />
          ))}
    </Box>
  );

  const renderActionButtons = () => (
    <Box className={styles.actionControls}>
      {!activeAddInternalLinksButton && (
        <>
          <CustomIconButton color="secondary">
            <Tooltip title="Download">
              <Download onClick={handleDownloadNews} />
            </Tooltip>
          </CustomIconButton>

          <CustomIconButton
            color="secondary"
            onClick={handleDeleteItem}
          >
            <Tooltip title="Delete">
              <Trash2 />
            </Tooltip>
          </CustomIconButton>

          <CustomIconButton
            color="secondary"
            onClick={() => setIsConvertToStoryModalOpen(true)}
          >
            <Tooltip title="Convert to story">
              <Repeat />
            </Tooltip>
          </CustomIconButton>
        </>
      )}
    </Box>
  );

  const renderInternalLinkButton = () => (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      {activeAddInternalLinksButton && (
        <CustomButton
          variant="text"
          startIcon={
            item?.is_linked_to_story ? (
              <Minus size={14} />
            ) : (
              <Plus size={14} />
            )
          }
          onClick={handleCopyNewsItemClick}
        >
          {item?.is_linked_to_story
            ? 'Unlink Article'
            : 'Copy News Item'}
        </CustomButton>
      )}
      <CustomIconButton
        color="secondary"
        onClick={() => handleOpenInfoModal(item)}
      >
        <Tooltip title="Info">
          <Info />
        </Tooltip>
      </CustomIconButton>
    </Box>
  );

  return (
    <>
      <CustomDragLayer />
      <Box
        ref={layout !== 'minimal' && !isBulkSelectionMode ? drag : null}
        className={styles.newsCardWrap}
        sx={{
          background:
            isInfoOpenForThis
              ? palette.primary[200]
              : checked
              ? palette.primary[50]
              : item?.isNew && !newsIds?.includes(item.ni_id) && isHighlightedNews
              ? '#FFE7C1'
              : newsIds?.includes(item.ni_id)
              ? '#EDEEF2'
              : '',
              border: newsIds?.includes(item.ni_id)
              ? '1px solid #8159DD'
              : item?.isNew && !newsIds?.includes(item.ni_id)
              ? isHighlightedNews
                ? '1px solid #EB9411'
                : ''
              : '',           
              opacity: isDragging ? 0.5 : 1,
          cursor:
            layout !== 'minimal' && !isBulkSelectionMode
              ? isDragging
                ? 'grabbing'
                : 'grab'
              : 'default',
          transition: 'background-color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease',
        }}
      >
        {!activeAddInternalLinksButton && (
          <Box className={styles.newsCheckHeader}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                flexWrap: 'wrap',
              }}
              className="ar-gap-ticks"
            >
              <CustomCheckbox
                disableRipple
                sx={{ marginLeft: '-4px' }}
                label={item.ni_id}
                id="sdf"
                checked={checked}
                onChange={(e) => toggleItem(e, item?.ni_id)}
              />{' '}
              |
              <Typography variant="small" color={palette.neutral[600]}>
                Created at: {item.ni_date_created ? dateAndTimeFormat(item.ni_date_created) : 'N/A'}
              </Typography>
            </Box>
            {layout === 'grid' && (
              <>
                <CustomMoreIconDropdown
                  options={['Item1', 'Item2']}
                  icon={MoreVertical}
                />
              </>
            )}
          </Box>
        )}

        {renderNewsContent()}
        {renderNewsInfo()}
        
        <Box
          className={styles.newsInfo}
          sx={{
            justifyContent: 'space-between',
            flexWrap: activeAddInternalLinksButton ? 'nowrap' : '',
          }}
        >
          {renderBadges()}

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '2px',
              flexWrap: activeAddInternalLinksButton ? 'nowrap' : 'wrap',
              width: '100%',
              justifyContent: 'flex-end',
            }}
          >
            {renderActionButtons()}
            {renderInternalLinkButton()}
          </Box>
        </Box>
        
        {isConvertToStoryModalOpen && (
          <ConvertToArticle
            open={isConvertToStoryModalOpen}
            onClose={() => setIsConvertToStoryModalOpen(false)}
            selectedIds={[item?.ni_id]}
            newsData={item}
            singleNews={true}
          />
        )}
      </Box>
    </>
  );
};

DragPreview.propTypes = {
  item: PropTypes.object,
  isDragging: PropTypes.bool,
};

NewsCard.propTypes = {
  item: PropTypes.object,
  layout: PropTypes.string,
  toggleItem: PropTypes.func,
  checked: PropTypes.bool,
  isInBasket: PropTypes.bool,
  handleOpenInfoModal: PropTypes.func,
  refetchNewsList: PropTypes.func,
  type: PropTypes.string,
  handleCopyNewsItem: PropTypes.func,
  newsIds: PropTypes.array,
  isBulkSelectionMode: PropTypes.bool,
  isHighlightedNews: PropTypes.bool,
  onDeleteNews: PropTypes.func,
  onDownloadNews: PropTypes.func,
  infoModalData: PropTypes.object,
};

export default NewsCard;
