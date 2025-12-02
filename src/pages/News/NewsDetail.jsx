import { Container, Typography, Grid, useMediaQuery } from '@mui/material';
import { useEffect, useState, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Outlet } from 'react-router-dom';
import api from 'utils/api';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import CustomEditor from '../../components/editor';
import FormsWithModals from '../../components/form/FormWithModals';
import FileUploadMetadataModal from '../../components/popups/FileUploadMetadataModal';
import StoryMediaBuilder from '../../components/storyDetail/StoryMediaBuilder';
import TopBar from '../../components/storyDetail/TopBar';
import 'assets/scss/Form.scss';
import 'assets/scss/StoryDetails.scss';
import { useTheme } from '@mui/material/styles';
import useDebounce from '../../hooks/useDebounce';
import { saveNavigationStory, saveActiveId } from '../../store/actions/commonActions';
import { closePopup } from '../../store/actions/storiesActions';
import StorySearch from './StorySearch';
import TelegramSection from './Telegram';

const NewsDetail = () => {
  const [story, setStory] = useState(null);
  const dispatch = useDispatch();
  const [prepareStoryFormFields, setPrepareStoryFormFields] = useState({});
  const [prepareStoryVisibility, setPrepareStoryVisibility] = useState(false);
  const [storyData, setStoryData] = useState(null);
  const [editorData, setEditorData] = useState(null);
  const debouncedEditorData = useDebounce(editorData, 500);
  const { story_id } = useParams();
  const resizableSectionRef = useRef(null);
  const [sizeClass, setSizeClass] = useState('large');
  const [parentSize, setParentSize] = useState('laptop');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const openDrawer = useSelector((state) => state?.storiesState?.openDrawer);
  const openPopUp = useSelector((state) => state?.storiesState?.popups);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Save active story ID on mount
  useEffect(() => {
    dispatch(saveActiveId({ story_id }));
    return () => {
      dispatch({ type: 'CLOSE_DRAWER' });
    };
  }, [dispatch, story_id]);

  const fetchStory = useCallback(() => {
    api.stories.getStoryInfo(story_id).then(
      (response) => {
        setStory(response.data);
        setEditorData(response.data.editorData || {});
      },
      (error) => {
        console.error('Error fetching story data:', error);
      }
    );
  }, [story_id]);

  // Fetch form fields for preparation
  const getPrepareFormFields = useCallback(() => {
    api.static.prepareStoryForm().then(
      (response) => {
        setPrepareStoryFormFields(response.data);
      },
      (error) => {
        console.error('Error fetching prepare story form fields:', error);
      }
    );
  }, []);

  // Fetch story navigation
  const fetchStoryNavigation = useCallback(() => {
    api.stories.storyNavigation(story_id).then(
      (response) => {
        dispatch(saveNavigationStory({ items: response.data, key: 'story' }));
      },
      (error) => {
        console.error('Error fetching story navigation:', error);
      }
    );
  }, [dispatch, story_id]);

  const handleSave = useCallback((data) => {
    setEditorData(data);
  }, []);

  const fetchStoryData = async () => {
    try {
      const response = await getApiCall(endPoints.stories.getStoryData, {
        story_id,
      });
      setStoryData(response.data);
    } catch (error) {
      console.error('Error fetching story data:', error);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchStory();
    fetchStoryNavigation();
    getPrepareFormFields();
    fetchStoryData();
  }, [fetchStory, fetchStoryNavigation, getPrepareFormFields]);

  // Handle resize for responsive design
  useEffect(() => {
    const handleResize = (entries) => {
      for (let entry of entries) {
        const width = entry.contentRect.width;
        if (width < 400) {
          setSizeClass('small');
        } else if (width >= 400 && width < 800) {
          setSizeClass('medium');
        } else {
          setSizeClass('large');
        }
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (resizableSectionRef.current) {
      resizeObserver.observe(resizableSectionRef.current);
    }

    return () => {
      if (resizableSectionRef.current) {
        resizeObserver.unobserve(resizableSectionRef.current);
      }
    };
  }, []);

  if (!story) {
    return <Typography>Loading...</Typography>;
  }

  const prepareStory = () => {
    setPrepareStoryVisibility((prev) => !prev);
  };

  const openUploadModal = () => {
    setIsUploadModalOpen(true);
  };

  const closeUploadModal = () => {
    setIsUploadModalOpen(false);
    dispatch(closePopup('Upload'));
  };

  const openedPopup = (popup) => {
    return popup.includes(popup);
  };

  return (
    <Container sx={{ padding: '0 !important' }} maxWidth="100%">
      <TopBar
        className="appBar"
        prepareStory={prepareStory}
        setParentSize={setParentSize}
        parentSize={parentSize}
      />
      <Grid container columnSpacing={4}>
        <Grid item xs={prepareStoryVisibility ? 6 : 12}>
          <div className={`parentPreview ${parentSize}`}>
            <div
              ref={resizableSectionRef}
              className={`resizableSection ${sizeClass}`}
            >
              <CustomEditor initialData={debouncedEditorData} onSave={handleSave} />
            </div>
          </div>
        </Grid>
        {prepareStoryVisibility && (
          <Grid item xs={isMobile ? 12 : 6}>
            <div className="formPad">
              <FormsWithModals
                formFields={prepareStoryFormFields}
                storyData={storyData}
              />
            </div>
          </Grid>
        )}
      </Grid>
      {openDrawer === 'Search' && <StorySearch />}
      {openDrawer === 'Telegram' && <TelegramSection />}
      {openDrawer === 'Media' && <StoryMediaBuilder />}
      {openPopUp?.includes('Upload') && (
        <FileUploadMetadataModal
          openPopup={(popup) => popup === 'Upload' && isUploadModalOpen}
          closePopup={closeUploadModal}
          openedPopup={openedPopup}
        />
      )}
      <Outlet context={{ story }} />
    </Container>
  );
};

export default NewsDetail;
