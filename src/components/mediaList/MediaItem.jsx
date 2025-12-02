import { Box, Card, CardContent, Grid, Menu, MenuItem, CircularProgress } from '@mui/material';
import 'assets/scss/StoryMediaBuilder.scss';
import {
  Copy,
  Link2,
  PenLine,
  Settings,
  ShoppingBag,
  Play,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, lazy, Suspense } from 'react';

import { toast } from 'sonner';
import { addToBasket, handleEditMedia } from '../../api/media';
// import { base64ToFile } from '../../utils/storiesMediaUtils/mediaUtils';
import { useError } from '../../contexts/ErrorContext';
import { isVideoUrl } from '../../utils/storiesMediaUtils/storiesUtils';
import ImageZoomModal from '../common/ImageZoomModal';
import MediaEditor from '../popups/Editor/MediaEditor';
import StatusChangeModal from '../storiesList/StatusChangeModal';
import * as UiComponents from '../ui';
import ImageMediaItem from './ImageMediaItem';

import MediaItemForm from './MediaItemForm';

const VideoMediaItem = lazy(() => import('./VideoMediaItem'));
const VideoPlayerPopup = lazy(() => import('./VideoPlayerPopup'));

const MediaItem = ({ media, withForm, mediaData, statusOptions }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [statusChangeOpen, setStatusChangeOpen] = useState(false);
  const [mediaEditorOpen, setMediaEditorOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null);
  const [videoPlayerOpen, setVideoPlayerOpen] = useState(false);
  const { handleApiError } = useError();
  
  const isVideo = isVideoUrl(media?.media);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAddToBasket = async () => {
    const response = await addToBasket({
      media_ids: [media.id],
    });
    if (response?.success) {
      toast.success('Media added to basket successfully');
    } else {
      toast.error(response?.message || 'Failed to add media to basket');
    }
  };

  const handleSaveEditedImage = async (file) => {
          const formData = new FormData();
      formData.append('edited_image', file);
      formData.append('media_id', media.id); 

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const response = await handleEditMedia(formData, config, handleApiError);
      if(response?.success){
        toast.success('Edited image uploaded successfully!');
      } 


  };


  const handleMenuAction = (action) => {
    switch (action) {
      case 'edit':
        setMediaEditorOpen(true);
        break;
      case 'add_to_basket':
        handleAddToBasket();
        break;
    }
    handleMenuClose();
  };

  // Loading fallback component
  const LoadingFallback = () => (
    <Box display="flex" justifyContent="center" alignItems="center" height="100%">
      <CircularProgress size={40} />
    </Box>
  );

  return (
    <>
      <Grid item xs={12} key={media.id} className="mediaRow">
        <Card>
          <CardContent display="flex">
            <Box
              display="flex"
              flexDirection={{ sm: 'row', xs: 'column' }}
              alignItems="center"
              width="100%"
            >
              <Box
                flexShrink={0}
                width={{ sm: 245, xs: '100%' }}
                mr={{ sm: 4, xs: 0 }}
                p={1}
                borderRadius={1}
                className="mediaFigure"
                position="relative"
              >
                {isVideo ? (
                  <Suspense fallback={<LoadingFallback />}>
                    <VideoMediaItem 
                      media={media} 
                      onPlayClick={() => setVideoPlayerOpen(true)}
                    />
                  </Suspense>
                ) : (
                  <ImageMediaItem 
                    media={media}
                    mediaData={mediaData}
                    setZoomedImage={setZoomedImage}
                  />
                )}
                
                <Box className="mediaName">
                  <UiComponents.CustomIconButton
                    onClick={(event) => handleMenuOpen(event, media)}
                  >
                    <Settings size={16} />
                  </UiComponents.CustomIconButton>
                  <Menu
                    className="menuActions"
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                  >
                    {/* {!isVideo && (
                      <MenuItem onClick={() => setZoomedImage(media?.media)}>
                        <ZoomIn size={18} /> Zoom
                      </MenuItem>
                    )} */}
                    {isVideo && (
                      <MenuItem onClick={() => setVideoPlayerOpen(true)}>
                        <Play size={18} /> Play Video
                      </MenuItem>
                    )}
                    {!isVideo && (
                      <MenuItem onClick={() => handleMenuAction('edit')}>
                        <PenLine size={18} /> Edit
                      </MenuItem>
                    )}
                    <MenuItem onClick={() => handleMenuAction('copy')}>
                      <Copy size={18} /> Copy
                    </MenuItem>
                    <MenuItem onClick={() => handleMenuAction('unlink')}>
                      <Link2 size={18} /> Unlink
                    </MenuItem>
                    <MenuItem
                      onClick={() => handleMenuAction('add_to_basket')}
                    >
                      <ShoppingBag size={18} /> Add to Basket
                    </MenuItem>
                  </Menu>
                </Box>
              </Box>
              
              {withForm && (
                <MediaItemForm 
                  media={media}
                  mediaData={mediaData}
                  statusOptions={statusOptions}
                  onStatusChange={() => setStatusChangeOpen(true)}
                />
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      {statusChangeOpen && (
        <StatusChangeModal
          open={statusChangeOpen}
          onClose={() => setStatusChangeOpen(false)}
          selectedStatus={media.status}
          statusOptions={statusOptions}
          onSubmit={() => setStatusChangeOpen(false)}
          loading={false}
        />
      )}
      
      {mediaEditorOpen && (
        <MediaEditor
          open={mediaEditorOpen}
          onClose={() => setMediaEditorOpen(false)}
          media={media}
          onSaveImage={handleSaveEditedImage}
        />
      )}
      
      {
        !isVideo && (
          <ImageZoomModal
            open={!!zoomedImage}
            onClose={() => setZoomedImage(null)}
            imageUrl={zoomedImage || ''}
          />
        )
      }
      
      {
        isVideo && videoPlayerOpen && (
          <Suspense fallback={<LoadingFallback />}>
            <VideoPlayerPopup
              open={videoPlayerOpen}
              onClose={() => setVideoPlayerOpen(false)}
              videoUrl={media?.media}
              videoTitle={media?.name || 'Video'}
            />
          </Suspense>
        )
      }
    </>
  );
};

MediaItem.propTypes = {
  media: PropTypes.object.isRequired,
  withForm: PropTypes.bool,
  mediaData: PropTypes.array.isRequired,
  statusOptions: PropTypes.array.isRequired,
};

export default MediaItem;
