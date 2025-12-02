import { Box, CircularProgress, Container, Typography } from '@mui/material';
import { ArrowLeft, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ReactSortable } from 'react-sortablejs';
import { toast } from 'sonner';

import {
  getPageStaticWidgetStories,
  saveStaticStories,
  searchStaticWidgetStories,
} from '../../../api/digitalBuilder';
import SearchSideDrawer from '../../../components/common/SearchSideDrawer';
import ArticleItem from '../../../components/digitalBuilder/ReorderArticles';
import * as UiComponents from '../../../components/ui';
import { setMultipleComponentsVisibility } from '../../../store/actions/digitalBuilderActions';
import palette from '../../../theme/palette';
import NewsComponent from '../../Stories/StorySearch/components/NewsComponent';
import styles from './ReorderArticles.module.scss';


const ReorderArticles = ({ activePage }) => {
  const dispatch = useDispatch();
  const [articles, setArticles] = useState([]);
  const [staticWidgetStories, setStaticWidgetStories] = useState([]);
  const [allStories, setAllStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSearchSlider, setShowSearchSlider] = useState(false);
  const selectedStories = useSelector(
    (state) => state?.digitalBuilder?.selectedStories
  );

  const [payload, setPayload] = useState({
    page_id: activePage.p_id,
    widgets: {
      edit: [],
      delete: [],
    },
  });

  const [hoveredStory, setHoveredStory] = useState(null);

  const handleAddSelectedStories = (selectedStories) => {
    setAllStories((prevStories) => [...prevStories, ...selectedStories]);
    setShowSearchSlider(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      const payload = {
        p_id: activePage.p_id,
        search_query: 'Trump does',
        search_in: 'title',
      };

      try {
        const response = await searchStaticWidgetStories(payload);
        if (response.success && response.data) {
          setArticles(response.data);
        }
      } catch (error) {
        console.error('Error fetching articles:', error);
      }
    };

    fetchData();
  }, [activePage.p_id]);

  useEffect(() => {
    const fetchStaticWidgetStories = async () => {
      setLoading(true);
      const params = { p_id: activePage.p_id };
      try {
        const response = await getPageStaticWidgetStories(params);
        if (response.success && response.data) {
          setStaticWidgetStories(response.data);
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error('Error fetching static widget stories:', error);
      }
    };

    fetchStaticWidgetStories();
  }, [activePage.p_id]);

  const handleBackClick = () => {
    const updatedComponents = {
      leftBar: { isVisible: true },
      iFrame: { isVisible: true },
      topBar: { isVisible: true },
      staticArticles: { isVisible: false },
    };

    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };

  const handleCloseBacklogStories = () => {
    setShowSearchSlider(false);
  };

  const handleDropStory = (newStories, widgetIndex) => {
    const updatedWidgetStories = [...staticWidgetStories];
    const widget = updatedWidgetStories[widgetIndex];

    newStories.forEach((story) => {
      // Check if the story already exists in the widget
      const storyExists = widget.stories.some(
        (existingStory) => existingStory.A_ID === story.A_ID
      );

      if (storyExists) {
        // If the story already exists, show a toast notification
        // toast.error(`Story "${story.title}" is already added.`);
      } else {
        // Clone the story object and add it to the widget's stories
        const clonedStory = { ...story };
        widget.stories.push(clonedStory);

        // Add the widget to the edit array if it's not already there
        const widgetExistsInEdit = payload.widgets.edit.some(
          (item) => item.id === widget.id
        );
        if (!widgetExistsInEdit) {
          payload.widgets.edit.push({
            id: widget.id,
            stories: widget.stories,
          });
          setPayload({ ...payload }); // Update the payload
        }
      }
    });

    setStaticWidgetStories(updatedWidgetStories);
  };

  const handleDeleteStory = (widgetIndex, storyId) => {
    const updatedWidgetStories = [...staticWidgetStories];
    const widget = updatedWidgetStories[widgetIndex];

    // Remove the story from the widget's stories
    const updatedStories = widget.stories.filter(
      (story) => story.A_ID !== storyId
    );
    widget.stories = updatedStories;

    setPayload({ ...payload });
    setStaticWidgetStories(updatedWidgetStories);
  };

  const handleSaveChanges = async () => {
    try {
      const updatedPayload = { ...payload };

      staticWidgetStories.forEach((widget) => {
        // Add edited stories for each widget to the payload
        const widgetIndex = updatedPayload.widgets.edit.findIndex(
          (item) => item.id === widget.id
        );
        if (widgetIndex === -1) {
          // If the widget isn't in the edit array, add it
          updatedPayload.widgets.edit.push({
            id: widget.id,
            stories: widget.stories,
          });
        } else {
          // If the widget exists, update the stories
          updatedPayload.widgets.edit[widgetIndex].stories = widget.stories;
        }
      });

      // Call the saveStaticStories API function with the updated payload
      setLoading(true);
      const response = await saveStaticStories(updatedPayload);

      if (response.success) {
        setLoading(false);
        toast.success('Stories saved successfully!');
      } else {
        setLoading(false);
        toast.error('Failed to save changes!');
      }
    } catch (error) {
      setLoading(false);
      console.error('Error saving changes:', error);
      toast.error('An error occurred while saving changes');
    }
  };

  return (
    <Box component="main" sx={{ flexGrow: 1, pb: 0 }}>
      {loading && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(255, 255, 255, 0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          <CircularProgress />
        </Box>
      )}
      <Container
        columnSpacing={4}
        rowSpacing={0}
        sx={{ padding: '0 !important' }}
        maxWidth="100%"
      >
        <Box className={styles.fingArticlesWrap}>
          <Box className={styles.fingArticlesLeft}>
            <Box
              className={styles.fingArticlesLeftAnchor}
              sx={{ maxHeight: '850px', overflowY: 'auto' }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}
              >
                <Typography variant="h6" fontWeight={700} mb={4}>
                  Selected Stories
                </Typography>
                <Box className={styles.fingArticlesCardHeaderActions}>
                  <UiComponents.CustomButton
                    onClick={() => {
                      setShowSearchSlider(true);
                    }}
                  >
                    Add Backlog
                  </UiComponents.CustomButton>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {selectedStories.length > 0 ? (
                  <ReactSortable
                    list={selectedStories}
                    animation="200"
                    easing="ease-out"
                    setList={(newList) => setArticles(newList)}
                    group={{
                      name: 'shared',
                      pull: 'clone',
                      put: false, // Don't allow the items to be put back in the same list
                    }}
                    sort={false}
                  >
                    {selectedStories.map((article) => (
                      <ArticleItem
                        key={article.A_ID}
                        article={article}
                        isHandle={false}
                      />
                    ))}
                  </ReactSortable>
                ) : (
                  <Typography
                    variant="body1"
                    color="textSecondary"
                    sx={{ margin: '10px' }}
                  >
                    No Stories Added.
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>

          <Box
            className={`${styles.fingArticlesRight} noScrollBar`}
            sx={{
              maxHeight: 'calc(100vh - 100px)',
              overflowY: 'auto',
              borderRadius: '8px 8px 0 0',
            }}
          >
            <Box
              className={`${styles.fingArticlesCard}`}
              sx={{ position: 'sticky', top: '0', zIndex: 1 }}
            >
              <Box
                className={styles.fingArticlesCardHeader}
                mb={'0 !important'}
              >
                <Box className={styles.fingArticlesCardHeaderTitle}>
                  <UiComponents.CustomIconButton
                    size="large"
                    color="secondary"
                    onClick={handleBackClick}
                  >
                    <ArrowLeft size={20} />
                  </UiComponents.CustomIconButton>
                  <Typography variant="h5" fontWeight={700}>
                    Reorder Static Articles
                  </Typography>
                </Box>
                <Box className={styles.fingArticlesCardHeaderActions}>
                  <UiComponents.CustomButton
                    size="large"
                    onClick={handleSaveChanges}
                  >
                    Save
                  </UiComponents.CustomButton>
                </Box>
              </Box>
            </Box>

            {staticWidgetStories.length > 0 ? (
              staticWidgetStories.map((widget, widgetIndex) => (
                <Box className={styles.fingArticlesCard} key={widget.id}>
                  <Box className={styles.fingArticlesCardBody}>
                    <Box className={styles.fingArticlesCardBodyHeader}>
                      <Box
                        sx={{ display: 'flex', alignItems: 'center', gap: 2 }}
                      >
                        <Typography variant="h6" fontWeight={600}>
                          {widget.name}
                        </Typography>
                        <Typography
                          variant="body1"
                          color={palette.variables.greyishBlue}
                        >
                          Limit {widget.number_of_articles} articles
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <UiComponents.CustomIconButton
                          color="secondary"
                          onClick={() => handleDeleteWidget(widget.id)}
                        >
                          <Trash2 />
                        </UiComponents.CustomIconButton>
                      </Box>
                    </Box>
                    <Box
                      className={styles.fingArticlesCardBodyContent}
                      sx={{
                        gridTemplateColumns: 'repeat(1, 1fr) !important',
                      }}
                    >
                      <ReactSortable
                        list={widget.stories}
                        animation="200"
                        easing="ease-out"
                        setList={(newStories) =>
                          handleDropStory(newStories, widgetIndex)
                        }
                        group={{
                          name: 'shared',
                          pull: 'clone',
                          put: true,
                        }}
                      >
                        {widget.stories.map((story, index) => (
                          <Box
                            className={styles.fingArticlesCardBody}
                            sx={{ position: 'relative' }}
                            key={`${story.A_ID}-${index}`}
                            onMouseEnter={() => setHoveredStory(story.A_ID)}
                            onMouseLeave={() => setHoveredStory(null)}
                          >
                            <ArticleItem
                              article={story}
                              handleDeleteStory={handleDeleteStory}
                              widgetIndex={widgetIndex}
                              isActions={true}
                              hoveredStory={hoveredStory}
                            />
                          </Box>
                        ))}
                      </ReactSortable>
                    </Box>
                  </Box>
                </Box>
              ))
            ) : (
              <Typography
                variant="body1"
                color="textSecondary"
                sx={{ margin: '10px' }}
              >
                No widgets found.
              </Typography>
            )}
          </Box>
        </Box>
      </Container>
      {showSearchSlider && (
        <Box className="backlog-articles">
          <SearchSideDrawer closeClick={handleCloseBacklogStories}>
            <NewsComponent
              isInDigitalBuilder={true}
              handleCloseBacklogStories={handleCloseBacklogStories}
            />
          </SearchSideDrawer>
        </Box>
      )}
    </Box>
  );
};

ReorderArticles.propTypes = {
  activePage: PropTypes.object.isRequired,
};

export default ReorderArticles;
