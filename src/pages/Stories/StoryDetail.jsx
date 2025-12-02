import { Box, Container, Typography } from '@mui/material';
import { CalendarPlus, User, FilePen } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  lazy,
  Suspense,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import '../../assets/scss/Form.scss';
import '../../assets/scss/StoryDetails.scss';
import { toast } from 'sonner';
import { updateStory, autoSaveStory } from '../../api/stories';
import CustomEditor from '../../components/CustomEditor';
import AiSearchSection from '../../components/storyDetail/AiSearchSection';
import StoryMediaBuilder from '../../components/storyDetail/StoryMediaBuilder';
import TopBar from '../../components/storyDetail/TopBar';
import { useStoryDetail } from '../../hooks/useStoryDetail';
import {
  changeNavigation,
  saveActiveId,
} from '../../store/actions/commonActions';
import { closePopup } from '../../store/actions/storiesActions';
import { AUTOSAVE_INTERVAL } from '../../utils/constants';
import { dateAndTimeFormat, dateAndTimeFormatWithSeconds } from '../../utils/dateFormat';
import '../../assets/css/editorjs.css';

// Lazy load heavy components that are not immediately needed
const FileUploadMetadataModal = lazy(() =>
  import('../../components/popups/FileUploadMetadataModal')
);
const MediaStories = lazy(() => import('./MediaStories'));
const PlayStorySection = lazy(() => import('./PlayStorySection'));
const PrepareStoryForm = lazy(() =>
  import('./PrepareStoryForm/PrepareStoryForm')
);
const StorySearch = lazy(() => import('./StorySearch'));
const TelegramSection = lazy(() => import('./Telegram'));
const VodManager = lazy(() => import('./VodManager'));

const StoryDetail = () => {
  const [showAiSearch, setShowAiSearch] = useState(false);
  const dispatch = useDispatch();
  const [prepareStoryVisibility, setPrepareStoryVisibility] = useState(false);
  const [playStoryVisibility, setPlayStoryVisibility] = useState(false);
  const { story_id } = useParams();
  const resizableSectionRef = useRef(null);
  const [sizeClass, setSizeClass] = useState('large');
  const [parentSize, setParentSize] = useState('laptop');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const openDrawer = useSelector((state) => state?.storiesState?.openDrawer);
  const openPopUp = useSelector((state) => state?.storiesState?.popups);
  const relatedMedia = useSelector((state) => state.storiesState.relatedMedia);
  const [storyStatusPrepareForm, setStoryStatusPrepareForm] = useState('');
  // Use the custom hook for story detail data
  const { story, storyData, editorData, updateEditorData } =
    useStoryDetail(story_id);

  const [isSaving, setIsSaving] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [isPrepareFormValid, setIsPrepareFormValid] = useState(true);

  const latestEditorDataRef = useRef(editorData);
  const prepareFormDataRef = useRef({});

  useEffect(() => {
    latestEditorDataRef.current = editorData;
  }, [editorData]);

  const handleFontSizeChange = useCallback((newSize) => {
    setFontSize(newSize);
  }, []);

  // Common function to handle content insertion (for AI, news items, etc.)
  // const handleContentInsertion = useCallback(async (type, text) => {
  //   // Access the global editor manager
  //   const editorManager = window.editorManager;

  //   if (!editorManager) {
  //     console.error('Editor manager not available');
  //     return;
  //   }

  //   console.log(type, text, "type, text");

  //   try {
  //     // Get the EditorJS instance from the manager
  //     const editor = editorManager.editor;

  //     if (!editor) {
  //       console.error('Editor instance not available');
  //       return;
  //     }

  //     // Determine block type and data based on insertion type
  //     const blockType = type === 'headline' ? 'header' : 'paragraph';
  //     const blockData = type === 'headline' ? { level: 2, text } : { text };

  //     if (type === 'headline') {
  //       // Insert headline at the beginning (index 0)
  //       await editor.blocks.insert(blockType, blockData, {}, 1, true);
  //     } else if (type === 'article' || type === 'paragraph') {
  //       // Append to the end
  //       const blocksCount = await editor.blocks.getBlocksCount();
  //       await editor.blocks.insert(blockType, blockData, {}, blocksCount, true);
  //     }

  //     // Focus the newly inserted block
  //     const blocksCount = await editor.blocks.getBlocksCount();
  //     if (type === 'headline') {
  //       editor.caret.setToBlock(0);
  //     } else {
  //       editor.caret.setToBlock(blocksCount - 1);
  //     }

  //   } catch (error) {
  //     console.error('Error inserting content into editor:', error);
  //   }
  // }, []);

  // Fixed version of handleContentInsertion function with extensive debugging
  const handleContentInsertion = useCallback(async (type, text) => {
    // console.log('=== handleContentInsertion called ===');
    // console.log('Type:', type);
    // console.log('Text:', text);

    const editorManager = window.editorManager;

    if (!editorManager) {
      // console.error('❌ Editor manager not available on window object');
      return;
    }

    // console.log('✓ Editor manager found');

    try {
      const editor = editorManager.editor;

      if (!editor) {
        // console.error('❌ Editor instance not available');
        return;
      }

      console.log('✓ Editor instance found');

      // Check available tools in multiple possible locations
      const config = editor.configuration || {};
      const tools = config.tools || {};

      // console.log('Editor configuration:', config);
      // console.log('Available tools:', Object.keys(tools));

      // Also check if tools are available differently
      // console.log('Editor.tools:', editor.tools);

      // Clean the text - remove "Suggested Headline: " prefix if present
      const cleanText = text.replace(/^Suggested Headline:\s*/i, '').trim();
      // console.log('Cleaned text:', cleanText);

      // Try to find the header tool - check different possible names
      let headerToolName = null;
      const possibleHeaderNames = ['header', 'Header', 'heading', 'Heading', 'h1', 'h2', 'h3'];

      for (const name of possibleHeaderNames) {
        if (tools[name]) {
          headerToolName = name;
          // console.log('✓ Found header tool as:', name);
          break;
        }
      }

      if (!headerToolName && type === 'headline') {
        // console.error('❌ Header tool not found in available tools');
        // console.log('Available tools are:', Object.keys(tools));

        // // Try to insert as paragraph instead
        // console.log('Falling back to paragraph...');
        headerToolName = 'paragraph';
      }

      // Determine block type and data based on insertion type
      const blockType = type === 'headline' ? (headerToolName || 'paragraph') : 'paragraph';

      // For headlines, make the text bold using HTML <b> tag
      const formattedText = type === 'headline' && headerToolName !== 'paragraph'
        ? `<b>${cleanText}</b>`
        : cleanText;

      const blockData = type === 'headline' && headerToolName !== 'paragraph'
        ? { level: 2, text: formattedText }
        : { text: cleanText };

      // console.log('Block type:', blockType);
      // console.log('Block data:', blockData);

      if (type === 'headline') {
        // console.log('Inserting headline at position 0...');

        // Get current blocks count before insertion
        // const beforeCount = 
        await editor.blocks.getBlocksCount();
        // console.log('Blocks count before insertion:', beforeCount);

        // Insert headline at the very beginning (index 0)
        // const insertedBlock = 
        await editor.blocks.insert(blockType, blockData, {}, 0, true);
        // console.log('Inserted block:', insertedBlock);

        // Get current blocks count after insertion
        // const afterCount = 
        await editor.blocks.getBlocksCount();
        // console.log('Blocks count after insertion:', afterCount);

        // Focus the newly inserted block at index 0
        setTimeout(() => {
          console.log('Setting caret to block 0');
          editor.caret.setToBlock(0, 'end');
        }, 100);
      } else if (type === 'article' || type === 'paragraph') {
        // console.log('Inserting paragraph at end...');

        // Append to the end
        const blocksCount =
          await editor.blocks.getBlocksCount();
        // console.log('Current blocks count:', blocksCount);

        // const insertedBlock =
        await editor.blocks.insert(blockType, blockData, {}, blocksCount, true);
        // console.log('Inserted block:', insertedBlock);

        // Focus the newly inserted block at the end
        setTimeout(() => {
          // console.log('Setting caret to block', blocksCount);
          editor.caret.setToBlock(blocksCount, 'end');
        }, 100);
      }

      // console.log('✓ Content inserted successfully');

    } catch (error) {
      console.error('❌ Error inserting content into editor:', error);
      console.error('Error stack:', error.stack);
    }
  }, []);

  // Custom event listener for news item insertion
  useEffect(() => {
    const handleNewsItemInsertion = (event) => {
      const { type, text } = event.detail;
      handleContentInsertion(type, text);
    };

    window.addEventListener('insert-news-content', handleNewsItemInsertion);

    return () => {
      window.removeEventListener(
        'insert-news-content',
        handleNewsItemInsertion
      );
    };
  }, [handleContentInsertion]);

  // Save active story ID on mount
  useEffect(() => {
    dispatch(saveActiveId({ story_id }));
    return () => {
      dispatch({ type: 'CLOSE_DRAWER' });
    };
  }, [dispatch, story_id]);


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
    const element = resizableSectionRef.current;
    if (element) {
      resizeObserver.observe(element);
    }

    return () => {
      if (element) {
        resizeObserver.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    //Clean up on unmount
    return () => {
      dispatch(changeNavigation('general'));
      dispatch({ type: 'CLOSE_DRAWER' });
    };
  }, [dispatch]);


  const handleAutoSave = useCallback(async () => {
    const currentEditorData = latestEditorDataRef.current;

    let autoSaveEditorData = '';
    try {
      const rawData = currentEditorData?.story_ceditor || currentEditorData || { blocks: [], time: Date.now() };
      autoSaveEditorData = JSON.stringify(rawData);
    } catch (err) {
      console.warn('Auto-save: could not serialize editorData:', err);
      autoSaveEditorData = JSON.stringify({ blocks: [], time: Date.now() });
    }

    const payload = {
      story_id: story_id || story?.A_ID,
      A_TITLE: storyData?.A_TITLE || '',
      A_BODY: storyData?.A_BODY || '',
      story_data: [],
      story_ceditor: autoSaveEditorData,
    };

    try {
      await autoSaveStory(payload);
    } catch (error) {
      console.error('Error auto-saving story:', error);
    }
  }, [story_id, storyData, story?.A_ID]);

  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      handleAutoSave();
    }, AUTOSAVE_INTERVAL);

    return () => {
      clearInterval(autoSaveInterval);
    };
  }, [handleAutoSave]);

  const handlePrepareFormDataChange = useCallback((formData) => {
    prepareFormDataRef.current = formData;
  }, []);

  const handlePrepareFormValidationChange = useCallback((isValid) => {
    setIsPrepareFormValid(isValid);
  }, []);

  if (!story) {
    return <Typography>Loading...</Typography>;
  }

  const prepareStory = () => {
    setPrepareStoryVisibility((prev) => !prev);
    setPlayStoryVisibility(false);
  };

  const closeUploadModal = () => {
    setIsUploadModalOpen(false);
    dispatch(closePopup('Upload'));
  };

  const openedPopup = (popup) => {
    return popup.includes(popup);
  };
  const handleClosePrepareStory = () => {
    setPrepareStoryVisibility(false);
  };

  const handleSaveStory = async () => {
    setIsSaving(true);

    const currentEditorData = latestEditorDataRef.current;
    const content = currentEditorData?.blocks || [];

    const prepareFormData = prepareFormDataRef.current;

    const transformedFormData = {};
    Object.keys(prepareFormData).forEach((key) => {
      const fieldValue = prepareFormData[key];

      if (fieldValue && typeof fieldValue === 'object' && fieldValue.target && 'value' in fieldValue.target) {
        transformedFormData[key] = fieldValue.target.value;
      }
      else if (fieldValue && typeof fieldValue === 'object' && 'value' in fieldValue && !fieldValue.target) {
        transformedFormData[key] = fieldValue.value;
      }
      else if (Array.isArray(fieldValue)) {
        transformedFormData[key] = fieldValue.map(item =>
          item && typeof item === 'object' && 'value' in item ? item.value : item
        );
      }
      else {
        transformedFormData[key] = fieldValue;
      }
    });

    console.log('Original form data:', prepareFormData);
    console.log('Transformed form data:', transformedFormData);

    let storyCeditor = '';
    try {
      const rawData = currentEditorData?.story_ceditor || currentEditorData || { blocks: [], time: Date.now() };
      storyCeditor = JSON.stringify(rawData);
    } catch (error) {
      console.warn('Could not serialize editor data, using fallback:', error);
      storyCeditor = JSON.stringify({ blocks: [], time: Date.now() });
    }

    const payload = {
      story_id: parseInt(story_id),

      channel_id: storyData?.publication?.PUB_ID || null,
      section_id: storyData?.section?.SEC_ID || null,

      // Optional fields
      flag_id: storyData?.flag?.FLAG_ID || null,
      // subsection_id: storyData?.subsection?.subs_id || '',
      status_id: storyStatusPrepareForm?.value || null,
      issue_date: storyData?.A_ISSUEDATE || undefined,
      page_number:
        storyData?.page_number || storyData?.A_PAGE_NUMBER || undefined,

      A_TITLE: content.title || storyData?.A_TITLE || '',
      A_SUBTITLE: storyData?.A_SUBTITLE || '',
      A_BYLINE: storyData?.A_BYLINE || '',
      A_BODY: content?.body?.join('\n') || storyData?.A_BODY || '',

      story_data: storyData?.story_data || [],

      a_note: storyData?.a_note || storyData?.A_NOTE || '',
      story_ceditor: storyCeditor,

      // Include transformed prepare form data
      ...transformedFormData,
    };

    Object.keys(payload).forEach((key) => {
      if (payload[key] === undefined ||
        (Array.isArray(payload[key]) &&
          payload[key].length === 0)) {
        delete payload[key];
      }
    });

    try {
      const response = await updateStory(payload);
      console.log('response', response);
      if (response?.success) {
        toast.success('Story saved successfully');
      } else {
        toast.error('Failed to save story');
      }
    } catch (error) {
      console.error('Error saving story:', error);
      toast.error('Error saving story');
    } finally {
      setIsSaving(false);
    }
  };

  const handleplayStoryVisibility = () => {
    setPrepareStoryVisibility(false);
    setPlayStoryVisibility((prev) => !prev);
  };

  const handleAISuggestionInsert = (type, text) => {
    handleContentInsertion(type, text);
  };


  const handleUpdateEditorData = (data) => {
    // Store the data in the format expected by the API, but also keep the raw data accessible
    updateEditorData({
      story_ceditor: data,
      blocks: data?.blocks || [],
      time: data?.time || Date.now()
    });
  };

  console.log('editorData', editorData);

  return (
    <Container sx={{ padding: '0 !important' }} maxWidth="100%">
      <TopBar
        className="appBar"
        prepareStory={prepareStory}
        setParentSize={setParentSize}
        parentSize={parentSize}
        showAiSearch={showAiSearch}
        setShowAiSearch={setShowAiSearch}
        handleSaveStory={handleSaveStory}
        storyData={[storyData]}
        isSaving={isSaving}
        isPrepareFormValid={isPrepareFormValid}
        playStoryVisibility={playStoryVisibility}
        handleplayStoryVisibility={handleplayStoryVisibility}
        storyName={storyData?.A_TITLE || story?.A_TITLE || ''}
      />

      <Box
        sx={{
          display: 'flex',
          margin: '-16px -8px 0',
          flexWrap: 'wrap',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            width:
              prepareStoryVisibility || playStoryVisibility
                ? 'calc(100% - 550px)'
                : '100%',
            padding: '16px 8px 0',
          }}
        >
          <div
            className={`parentPreview ${parentSize} ${prepareStoryVisibility || playStoryVisibility ? 'fixed' : ''
              }`}
          >
            <div
              ref={resizableSectionRef}
              className={`resizableSection ${sizeClass}`}
              style={{
                position:
                  prepareStoryVisibility || playStoryVisibility ? 'fixed' : '',
                width:
                  prepareStoryVisibility || playStoryVisibility
                    ? 'calc(100vw - 720px)'
                    : 'auto',
                zIndex:
                  prepareStoryVisibility || playStoryVisibility ? 10 : 'auto',
              }}
            >
              {showAiSearch && (
                <AiSearchSection
                  setShowAiSearch={setShowAiSearch}
                  onInsertSuggestion={handleAISuggestionInsert}
                  publicationId={storyData?.publication?.PUB_ID || null}
                  story_id={story_id}
                />
              )}

              {/* Story Metadata Section */}
              {storyData?.a_created_date_time || storyData?.CREATED_BY?.USERNAME || storyData?.A_LASTEDITED && (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  mb: 3,
                  p: 2,
                  backgroundColor: 'background.paper',
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                {/* Created Date and User */}
                {storyData?.a_created_date_time && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      color: 'text.secondary',
                    }}
                  >
                    <CalendarPlus size={16} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      Created at: {storyData?.a_created_date_time
                        ? dateAndTimeFormat(storyData.a_created_date_time)
                        : 'N/A'}
                    </Typography>
                  </Box>
                )}


                {/* Created By User */}
                {storyData?.CREATED_BY?.USERNAME && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      color: 'text.secondary',
                      ml: 2,
                    }}
                  >
                    <User size={16} />
                    <Typography variant="body2">
                      by {storyData.CREATED_BY.USERNAME}
                    </Typography>
                  </Box>
                )}
                {/* <h1>asdasdasdasd</h1> */}
                {/* Last Edited Date and User */}
                {storyData?.A_LASTEDITED && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      color: 'text.secondary',
                    }}
                  >
                    <FilePen size={16} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      Last edited at: {dateAndTimeFormatWithSeconds(storyData.A_LASTEDITED)}
                      {storyData?.CREATED_BY?.USERNAME
                        ? ` By ${storyData.CREATED_BY.USERNAME}`
                        : ''}
                    </Typography>
                  </Box>
                )}
              </Box>
              )}

              <Box
                sx={{ 
                  display: 'flex', 
                  flexDirection: 'row', 
                  height: prepareStoryVisibility || playStoryVisibility 
                    ? 'calc(100vh - 120px)' 
                    : '100%',
                  overflowY: prepareStoryVisibility || playStoryVisibility 
                    ? 'auto' 
                    : 'visible',
                  // Hide scrollbar while keeping scroll functionality
                  scrollbarWidth: 'none', // Firefox
                  msOverflowStyle: 'none', // IE and Edge
                  '&::-webkit-scrollbar': {
                    display: 'none', // Chrome, Safari, Opera
                  },
                }}
              >
                <Box
                  sx={{
                    width: showAiSearch
                      ? '100%'
                      : prepareStoryVisibility || playStoryVisibility
                        ? '100%'
                        : '100%',
                    height: '100%',
                    overflowY: prepareStoryVisibility || playStoryVisibility 
                      ? 'auto' 
                      : 'visible',
                    // Hide scrollbar while keeping scroll functionality
                    scrollbarWidth: 'none', // Firefox
                    msOverflowStyle: 'none', // IE and Edge
                    '&::-webkit-scrollbar': {
                      display: 'none', // Chrome, Safari, Opera
                    },
                  }}
                >
                  <CustomEditor
                    articleId={story_id}
                    onSave={handleSaveStory}
                    onReady={handleUpdateEditorData}
                    onDataChange={handleUpdateEditorData}
                    style={{ margin: '0 auto', width: '100%' }}
                    holderId={`editorjs-${story_id}`}
                    publicationId={storyData?.publication?.PUB_ID || null}
                    onFontSizeChange={handleFontSizeChange}
                    fontSize={fontSize}
                  />
                </Box>
                {!showAiSearch &&
                  !prepareStoryVisibility &&
                  !playStoryVisibility &&
                  relatedMedia.length > 0 && (
                    <Box sx={{ width: '10%' }}>
                      <Suspense>
                        <MediaStories />
                      </Suspense>
                    </Box>
                  )}
              </Box>
            </div>
          </div>
        </Box>
        {prepareStoryVisibility && (
          <Box 
            sx={{ 
              width: '550px', 
              padding: '16px 8px 0',
              height: 'calc(100vh - 80px)',
              overflowY: 'auto',
              position: 'relative',
              // Hide scrollbar while keeping scroll functionality
              scrollbarWidth: 'none', // Firefox
              msOverflowStyle: 'none', // IE and Edge
              '&::-webkit-scrollbar': {
                display: 'none', // Chrome, Safari, Opera
              },
            }}
          >
            <Box sx={{ height: '100%' }}>
              <Suspense>
                <PrepareStoryForm
                  initialData={storyData}
                  closePrepareStory={handleClosePrepareStory}
                  onFormDataChange={handlePrepareFormDataChange}
                  isPrepareFormValid={isPrepareFormValid}
                  onValidationChange={handlePrepareFormValidationChange}
                  onStatusChange={setStoryStatusPrepareForm}
                  editorData={editorData}
                />
              </Suspense>
            </Box>
          </Box>
        )}
        {!prepareStoryVisibility && playStoryVisibility && (
          <Box 
            sx={{ 
              width: '550px', 
              padding: '16px 8px 0',
              height: 'calc(100vh - 80px)',
              overflowY: 'auto',
              position: 'relative',
              // Hide scrollbar while keeping scroll functionality
              scrollbarWidth: 'none', // Firefox
              msOverflowStyle: 'none', // IE and Edge
              '&::-webkit-scrollbar': {
                display: 'none', // Chrome, Safari, Opera
              },
            }}
          >
            <Box sx={{ height: '100%' }}>
              <Suspense>
                <PlayStorySection />
              </Suspense>
            </Box>
          </Box>
        )}
      </Box>
      {openDrawer === 'Search' && (
        <Suspense>
          <StorySearch />
        </Suspense>
      )}
      {openDrawer === 'Telegram' && (
        <Suspense>
          <TelegramSection />
        </Suspense>
      )}
      {openDrawer === 'Media' && (
        <Suspense>
          <StoryMediaBuilder />
        </Suspense>
      )}
      {openDrawer === 'VOD Manager' && (
        <Suspense>
          <VodManager />
        </Suspense>
      )}
      {openPopUp?.includes('Upload') && (
        <Suspense>
          <FileUploadMetadataModal
            openPopup={(popup) => popup === 'Upload' && isUploadModalOpen}
            closePopup={closeUploadModal}
            openedPopup={openedPopup}
          />
        </Suspense>
      )}
    </Container>
  );
};

export default StoryDetail;
