import { Box, Divider, Skeleton, Typography } from '@mui/material';
import { Trash2, PencilLine } from 'lucide-react';
import PropTypes from 'prop-types';
import React, { useEffect, useState } from 'react';
import {
  addStoryComments,
  getStoryComments,
  deleteStoryComments,
  editStoryComment,
  updateStoryReadStatus,
} from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import palette from '../../theme/palette';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';

const CommentsModal = ({ open, onClose, storyId, forceSilentRefresh }) => {
  const { handleApiError, showSuccess } = useError();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [commentsLoading, setCommentsLoading] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      setCommentsLoading(true);
      if (storyId && open) {
        const response = await getStoryComments(storyId, handleApiError);
        if (response?.success) {
          setComments(
            response.data.map((comment) => ({
              id: comment.com_id,
              text: comment.com_comment,
              date: new Date(comment.com_date).toLocaleString(),
              user: comment.commenter_name,
              isRead: comment.com_read,
            }))
          );
        }
        setCommentsLoading(false);
      }
    };

    fetchComments();
  }, [storyId, open, handleApiError]);

  const handleAddOrUpdateComment = async () => {
    if (!newComment.trim()) return;

    setIsSubmitting(true);

    let response;
    if (editingCommentId) {
      // Update comment
      const payload = {
        comment_id: editingCommentId,
        comment_text: newComment,
      };
      response = await editStoryComment(payload, handleApiError);
      if (response?.success) {
        showSuccess('Comment updated successfully');
      }
    } else {
      // Add new comment
      const payload = { story_id: storyId, new_comment: newComment };
      response = await addStoryComments(payload, handleApiError);
      if (response?.success) {
        showSuccess('Comment added successfully');
      }
    }

    if (response?.success) {
      // Clear input and reset editing state
      setNewComment('');
      setEditingCommentId(null);

      // Fetch updated comments
      const updatedResponse = await getStoryComments(storyId, handleApiError);
      if (updatedResponse?.success) {
        setComments(
          updatedResponse.data.map((comment) => ({
            id: comment.com_id,
            text: comment.com_comment,
            date: new Date(comment.com_date).toLocaleString(),
            user: comment.commenter_name,
            isRead: comment.com_read,
          }))
        );
      }
      
      // Trigger silent refresh to update stories list
      if (forceSilentRefresh && typeof forceSilentRefresh === 'function') {
        forceSilentRefresh();
      }
    }
    
    setIsSubmitting(false);
  };

  const handleDeleteComment = async (commentId) => {
    const payload = { comment_id: commentId };
    const response = await deleteStoryComments(payload, handleApiError);

    if (response?.success) {
      showSuccess('Comment deleted successfully');

      const updatedComments = await getStoryComments(storyId, handleApiError);
      if (updatedComments?.success) {
        setComments(
          updatedComments.data.map((comment) => ({
            id: comment.com_id,
            text: comment.com_comment,
            date: new Date(comment.com_date).toLocaleString(),
            user: comment.commenter_name,
            isRead: comment.com_read,
          }))
        );
      }
      
      // Trigger silent refresh to update stories list
      if (forceSilentRefresh && typeof forceSilentRefresh === 'function') {
        forceSilentRefresh();
      }
    }
  };

  const handleEditComment = (commentId, commentText) => {
    setEditingCommentId(commentId);
    setNewComment(commentText);
  };
  const handleToggleRead = async (index) => {
    const comment = comments[index];
    const newReadStatus = !comment.isRead;

    setComments((prevComments) => {
      const updatedComments = [...prevComments];
      updatedComments[index] = { ...comment, isRead: newReadStatus };
      return updatedComments;
    });

    const payload = { comment_id: comment.id, read: newReadStatus };
    const response = await updateStoryReadStatus(payload, handleApiError);
    
    if (!response?.success) {
      // Revert the change if API call failed
      setComments((prevComments) => {
        const updatedComments = [...prevComments];
        updatedComments[index] = { ...comment, isRead: !newReadStatus };
        return updatedComments;
      });
    }
  };

  return (
    <ReusableModal title="Add Comment" open={open} handleClose={onClose}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <UiComponents.CustomTextarea
          label="Comment"
          placeholder="Add your comment"
          multiline
          minRows={4}
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <Divider sx={{ borderColor: palette.neutral[200] }} />
        {commentsLoading ? (
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              gap: '32px 0',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {Array.from({ length: 1 }).map((_, index) => (
              <li key={index}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    position: 'relative',
                    gap: 4,
                  }}
                >
                  <Box sx={{ width: 'calc(100% - 64px)' }}>
                    <Skeleton variant="rectangular" width={120} height={24} />
                    <Skeleton variant="text" width={200} sx={{ mt: 2 }} />
                    <Skeleton variant="text" width="80%" sx={{ mt: 1 }} />
                    <Skeleton variant="text" width="60%" />
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Skeleton variant="circular" width={36} height={36} />
                    <Skeleton variant="circular" width={36} height={36} />
                  </Box>
                </Box>
              </li>
            ))}
          </ul>
        ) : comments.length > 0 ? (
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              gap: '32px 0',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {comments.map((item, index) => (
              <li key={item.id}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    position: 'relative',
                  }}
                >
                  <Box sx={{ width: 'calc(100% - 64px)' }}>
                    {/* <UiComponents.CustomCheckbox
                      label="Mark as read"
                      checked={item.isRead}
                      onChange={() => handleToggleRead(index)}
                    /> */}
                    <Typography fontWeight={700} variant="body1" component="h4">
                      {item.user}
                      <Typography
                        variant="body2"
                        component="span"
                        sx={{ color: palette.neutral[600], marginLeft: 4 }}
                      >
                        {item.date}
                      </Typography>
                    </Typography>
                    <Typography
                      variant="body1"
                      component="p"
                      sx={{ color: palette.neutral[800], mt: 2 }}
                    >
                      {item.text}
                    </Typography>
                  </Box>

                  <UiComponents.CustomButton
                    variant={item.isRead ? 'outlined' : 'contained'}
                    color={item.isRead ? 'primary' : 'success'}
                    onClick={() => handleToggleRead(index)}
                    sx={{ position: 'absolute', right: '60px', top: '28px', minWidth: 'auto', fontSize: '12px', padding: '4px 8px', height: '28px' }}         
                  >
                    {item.isRead ? 'Mark as unread' : 'Acknowledge'}
                  </UiComponents.CustomButton>
                  <UiComponents.CustomIconButton
                    onClick={() => handleEditComment(item.id, item.text)}
                    color="primary"
                    sx={{ position: 'absolute', right: '30px', top: '28px' }}
                  >
                    <PencilLine />
                  </UiComponents.CustomIconButton>
                  <UiComponents.CustomIconButton
                    onClick={() => handleDeleteComment(item.id)}
                    color="error"
                    sx={{ position: 'absolute', right: 0, top: '28px' }}
                  >
                    <Trash2 />
                  </UiComponents.CustomIconButton>
                </Box>
              </li>
            ))}
          </ul>
        ) : (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '108px' }}>
          <Typography
            variant="small"
            textAlign="center"
            sx={{ textTransform: 'capitalize' }}
          >
            -- No Comments found --
          </Typography>
        </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <UiComponents.CustomButton variant="outlined" color="primary" onClick={onClose}>
            Close
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            onClick={handleAddOrUpdateComment}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Processing...'
              : editingCommentId
                ? 'Update'
                : 'Add'}
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

CommentsModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  storyId: PropTypes.number.isRequired,
  forceSilentRefresh: PropTypes.func,
};

export default CommentsModal;
