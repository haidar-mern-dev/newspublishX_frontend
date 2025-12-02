import { Box, InputAdornment, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { endPoints } from '../../../api/endpoints';
import { getApiCall, postApiCall } from '../../../api/methods';
import { fetchRelatedStories } from '../../../store/actions/dropdownActions';
import palette from '../../../theme/palette';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const ExternalLinksPopup = ({ open, handleClose }) => {
  const storyId = useSelector((state) => state.common.activeIds);
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [linkData, setLinkData] = useState({
    url: "",
    title: "",
    body: "",
    images: []
  });
  const [insert, setInsert] = useState(false);

  const handleNext = () => {
    if (linkData.images.length === 0) return
    setCurrentIndex((currentIndex + 1) % linkData.images.length);
  };

  const handlePrev = () => {
    if (linkData.images.length === 0) return
    setCurrentIndex((currentIndex - 1 + linkData.images.length) % linkData.images.length);
  };
  const fetchLinkData = async (url) => {
    try {
      const res = await getApiCall(endPoints.storiesPrepare.storyExternalLink, {
        story_id: storyId.story_id,
        url: url
      });
      setLinkData(res.data);
      setInsert(true);
    } catch (error) {
      console.log(error);
      setInsert(false);
    }
  }

  const handleSearch = (event) => {
    event.preventDefault();
    fetchLinkData(searchQuery);
  }

  const handelSave = async () => {
    try {
      await postApiCall(endPoints.storiesPrepare.addStoryExternalLink, {
        ...linkData,
        story_id: storyId.story_id,
        image: linkData.images[currentIndex]
      })
      toast.success('External link added successfully!');
      await dispatch(fetchRelatedStories(storyId.story_id))
      setLinkData({
        url: "",
        title: "",
        body: "",
        images: []
      })
     
      handleClose();
    } catch (error) {
      toast.error('Something went wrong');
      console.log(error);
    }
  }

  return (
    <ReusableModal title="External Links" open={open} handleClose={handleClose}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <form onSubmit={handleSearch}>
          <UiComponents.CustomInput
            label="External Link"
            placeholder="Search"
            size="large"
            value={searchQuery}
            type="url"
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ marginBottom: '12px' }}
            endAdornment={
              insert && <InputAdornment position="end">
                <UiComponents.CustomButton
                  startIcon={<Plus size={18} />}
                  // color="secondary"
                  onClick={() => handelSave()}
                  size="small"
                >
                  Insert
                </ UiComponents.CustomButton >
              </InputAdornment>}
          />
          {linkData.url && <Box
            sx={{ padding: 4, display: 'flex', flexDirection: 'column', gap: 4 }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                padding: 3,
                border: `1px solid ${palette.neutral[200]}`,
                borderRadius: 2,
                backgroundColor: palette.neutral[50],
              }}
            >
              <Box
                sx={{
                  maxHeight: '300px',
                  overflow: 'hidden',
                  borderRadius: 2,
                  position: 'relative',
                  border: `1px solid ${palette.neutral[200]}`,
                }}
              >
                <UiComponents.CustomImage
                  src={linkData.images.length > 0 ? linkData.images[currentIndex] : ''}
                  alt="link preview"
                  width="100%"
                  height="100%"
                  className="image-cover"
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 8,
                    right: 8,
                    zIndex: 1,
                    display: 'flex',
                    gap: 0.25,
                    backgroundColor: palette.neutral[50],
                    borderRadius: 1,
                  }}
                >
                  <UiComponents.CustomIconButton color="secondary">
                    <ArrowLeft onClick={handlePrev} size={16} />
                  </UiComponents.CustomIconButton>
                  <UiComponents.CustomIconButton color="secondary">
                    <ArrowRight onClick={handleNext} size={16} />
                  </UiComponents.CustomIconButton>
                </Box>
              </Box>
              <Typography
                variant="body1"
                fontWeight={600}
                color={palette.neutral[700]}
              >
                {linkData.title}
              </Typography>
              <Typography variant="body2" color={palette.neutral[700]}>
                {linkData.body}
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 2,
                width: '100%',
              }}
            >
                {/* <UiComponents.CustomButton variant="outlined"
                  onClick={() =>
                    setLinkData({
                      url: "",
                      title: "",
                      body: "",
                      images: []
                    })
                  }>
                  Close
                </UiComponents.CustomButton>
                <UiComponents.CustomButton onClick={() => handelSave()} variant="contained">
                  Save
                </UiComponents.CustomButton> */}
            </Box>
          </Box>}
          <Box sx={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
            <UiComponents.CustomButton variant="contained" type="submit">
              Search
            </UiComponents.CustomButton>
          </Box>
        </form>
      </Box>
    </ReusableModal>
  );
};

ExternalLinksPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default ExternalLinksPopup;
