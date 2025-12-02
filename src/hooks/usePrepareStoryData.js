import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { endPoints } from '../api/endpoints';
import { getApiCall, postApiCall } from '../api/methods';
import {
  savePoll,
  storyCategoresData,
  storyRelatedMedia,
  publishStory,
  storyEligibilityCheck,
} from '../api/stories';
import { PATHS } from '../routes/routePaths';
import { fetchDropdownData } from '../store/actions/dropdownActions';
import { setRelatedMedia } from '../store/actions/storiesActions';

export const usePrepareStoryData = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { dropdownData, loading } = useSelector((state) => state.dropdown);
  const { story_id } = useSelector((state) => state.common.activeIds);
  const relatedMedia = useSelector((state) => state.storiesState.relatedMedia);

  const [subSection, setSubSection] = useState([]);
  const [categoriesFormData, setCategoriesFormData] = useState([]);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [pollData, setPollData] = useState([]);
  const [pollLoading, setPollLoading] = useState(false);
  const [storyPublishEligibility, setStoryPublishEligibility] = useState('');
  const [publishLoading, setPublishLoading] = useState(false);
  const [checkingLoading, setCheckingLoading] = useState(false);

  // Fetch related media
  const fetchRelatedMedia = async () => {
    try {
      setMediaLoading(true);
      const response = await storyRelatedMedia({ story_id });
      if (response.success) {
        dispatch(setRelatedMedia(response.data || []));
      } else {
        console.log('Failed to load related media');
      }
    } catch (err) {
      console.log('Error fetching related media', err);
    } finally {
      setMediaLoading(false);
    }
  };

  // Fetch subsections based on section
  const fetchSubSection = async (sectionId) => {
    const response = await getApiCall(endPoints.stories.getSubSection, {
      section_id: sectionId,
    });
    setSubSection(
      response.data?.map((sub) => ({
        label: sub.subs_name,
        value: sub.subs_id,
      }))
    );
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await storyCategoresData({ story_id });
      setCategoriesFormData(response.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // Fetch related polls
  const fetchRelatedPolls = async () => {
    try {
      setPollLoading(true);
      const response = await getApiCall(endPoints.stories.getPollData, {
        story_id,
      });
      if (response.success) {
        setPollData(response.data || []);
      } else {
        console.log('Failed to load poll data');
      }
    } catch (err) {
      console.log('Error fetching poll data', err);
    } finally {
      setPollLoading(false);
    }
  };

  // Handle checkout
  const handleCheckout = async (id) => {
    try {
      setCheckingLoading(true);
      await postApiCall(endPoints.stories.storyCheckout, { story_id: id });
      toast.success('Story checked in successfully!');
      navigate(PATHS.STORIES_LIST);
      setCheckingLoading(false);
    } catch (error) {
      console.log(error);
      toast.error('Error checking in story');
      setCheckingLoading(false);
    }
  };

  // Handle poll save
  const handlePollSave = async (payload) => {
    if (!payload.questions || payload.questions.length === 0) {
      toast.error('Please add at least one question before saving the poll.');
      return;
    }

    const structuredPayload = {
      action: 'add',
      type: payload.quizType,
      story_id: story_id,
      questions: payload.questions.map((q) => ({
        title: q.title,
        answers: q.options.map((option) => ({
          title: option,
          image: '',
          image_alt: '',
          result_number: '0',
        })),
      })),
      ...(payload.quizType !== 'poll' && {
        results: [
          {
            title: payload.result?.title || '',
            content: payload.result?.content || '',
            image: '',
            image_alt: payload.result?.alt || '',
            score: String(payload.result?.score || '0'),
          },
        ],
      }),
    };

    const formData = new FormData();
    formData.append('action', structuredPayload.action);
    formData.append('type', structuredPayload.type);
    formData.append('story_id', parseInt(structuredPayload.story_id, 10));

    structuredPayload.questions.forEach((q, qIndex) => {
      formData.append(`questions[${qIndex}][title]`, q.title);
      q.answers.forEach((a, aIndex) => {
        formData.append(
          `questions[${qIndex}][answers][${aIndex}][title]`,
          a.title
        );
        formData.append(
          `questions[${qIndex}][answers][${aIndex}][image]`,
          a.image
        );
        formData.append(
          `questions[${qIndex}][answers][${aIndex}][image_alt]`,
          a.image_alt
        );
        formData.append(
          `questions[${qIndex}][answers][${aIndex}][result_number]`,
          a.result_number
        );
      });
    });

    if (structuredPayload.results) {
      const r = structuredPayload.results[0];
      formData.append('results[0][title]', r.title);
      formData.append('results[0][content]', r.content);
      formData.append('results[0][image]', r.image);
      formData.append('results[0][image_alt]', r.image_alt);
      formData.append('results[0][score]', r.score);
    }

    try {
      const response = await savePoll(formData);
      if (response.success) {
        toast.success('Poll saved successfully.');
        return true;
      } else {
        toast.error(response.message || 'Failed to save poll.');
        return false;
      }
    } catch (error) {
      toast.error('Something went wrong while saving the poll.');
      console.error('Poll save error:', error);
      return false;
    }
  };

  const storyPublishEligibilityCheck = async () => {
    try {
      const response = await storyEligibilityCheck({ story_id });
      if (response?.success) {
        setStoryPublishEligibility(response.data);
      }
    } catch (error) {
      console.error('Error checking publish eligibility:', error);
    }
  };

  const handlePublishStory = async (publish) => {
    try {
      setPublishLoading(true);

      const response = await publishStory({
        story_id: story_id,
        publish: publish,
      });

      if (response?.success) {
        toast.success(
          publish
            ? 'Story published successfully!'
            : 'Story unpublished successfully!'
        );
        storyPublishEligibilityCheck();
        return true;
      } else {
        toast.error(response?.message || 'Failed to publish story');
        return false;
      }
    } catch (error) {
      console.error('Error publishing story:', error);
      toast.error('Something went wrong while publishing the story');
      return false;
    } finally {
      setPublishLoading(false);
    }
  };

  // Effects
  useEffect(() => {
    if (story_id) {
      fetchRelatedMedia();
      fetchCategories();
      storyPublishEligibilityCheck();
      fetchRelatedPolls();
    }
  }, [story_id, dispatch]);

  useEffect(() => {
    if (
      dropdownData?.channels?.length === 0 ||
      dropdownData?.sections?.length === 0
    ) {
      dispatch(fetchDropdownData(story_id));
    }
  }, [dropdownData, story_id, dispatch]);

  return {
    dropdownData,
    loading,
    story_id,
    relatedMedia,
    subSection,
    categoriesFormData,
    mediaLoading,
    pollData,
    pollLoading,
    storyPublishEligibility,
    publishLoading,
    checkingLoading,
    fetchSubSection,
    fetchRelatedPolls,
    handleCheckout,
    handlePollSave,
    handlePublishStory,
    storyPublishEligibilityCheck,
  };
};
