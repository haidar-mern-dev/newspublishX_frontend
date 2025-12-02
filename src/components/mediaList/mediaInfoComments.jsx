import { Box, Typography } from '@mui/material';
import { PencilLine, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { fetchMediaComments, addMediaComment, updateMediaComment, deleteMediaComment } from '../../api/mediaComments';
import { useError } from '../../contexts/ErrorContext';
import * as UiComponents from '../ui';

const CommentsSection = ({ mediaId }) => {
  const { handleApiError, showError, showSuccess } = useError();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadComments = async () => {
      const response = await fetchMediaComments(mediaId, handleApiError);
      if (response?.success) {
        setComments(response?.data);
      } else {
        showError('Error fetching comments');
      }
    };
    loadComments();
  }, [mediaId, handleApiError, showError]);

  const reloadComments = async () => {
    const response = await fetchMediaComments(mediaId, handleApiError);
    if (response?.success) setComments(response?.data);
  };

  const handleAddOrUpdateComment = async () => {
    if (!newComment.trim()) return;
    setIsSubmitting(true);
    if (editingCommentId) {
      const res = await updateMediaComment(editingCommentId, newComment, handleApiError);
      if (res?.success) showSuccess('Comment updated successfully');
      else showError('Failed to update comment');
    } else {
      const res = await addMediaComment(mediaId, newComment, handleApiError);
      if (res?.success) showSuccess('Comment added successfully');
      else showError('Failed to add comment');
    }
    await reloadComments();
    setIsSubmitting(false);
    setEditingCommentId(null);
    setNewComment('');
  };

  const handleDeleteComment = async (commentId) => {
    if (editingCommentId) return;
    const res = await deleteMediaComment(commentId, handleApiError);
    if (res?.success) {
      showSuccess('Comment deleted successfully');
      await reloadComments();
    } else {
      showError('Failed to delete the comment');
    }
  };

  const handleEditComment = (commentId, commentText) => {
    setEditingCommentId(commentId);
    setNewComment(commentText);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, width: '100%', padding: '4px 16px 16px' }}>
      <UiComponents.CustomTextarea label="Add your comment" placeholder="Add a comment" multiline minRows={4} value={newComment} fullWidth={true} onChange={(e) => setNewComment(e.target.value)} />
      <UiComponents.CustomButton variant="outlined" size="small" sx={{ minWidth: 'auto' }} onClick={handleAddOrUpdateComment} disabled={isSubmitting}>
        {isSubmitting ? 'Processing...' : editingCommentId ? 'Update' : 'Add'}
      </UiComponents.CustomButton>
      <Box sx={{ width: '100%' }}>
        {comments.length > 0 ? (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {comments.map((item) => (
              <li key={item?.im_f_c_id} style={{ borderTop: '1px solid #e0e0e0', marginBottom: 10 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ width: '100%' }}>
                    <Typography fontWeight={700} variant="body1" component="h4">
                      {item?.user?.name}
                      <Typography variant="body2" component="span" sx={{ color: 'gray', marginLeft: 4 }}>
                        {new Date(item?.im_f_c_id_date).toLocaleString()}
                      </Typography>
                    </Typography>
                    <Typography variant="body1" component="p" sx={{ color: 'black', mt: 2 }}>
                      {item?.im_f_c_id_comment}
                    </Typography>
                  </Box>
                  {!editingCommentId && (
                    <>
                      <UiComponents.CustomIconButton onClick={() => handleEditComment(item?.im_f_c_id, item?.im_f_c_id_comment)} color="primary">
                        <PencilLine />
                      </UiComponents.CustomIconButton>
                      <UiComponents.CustomIconButton onClick={() => handleDeleteComment(item?.im_f_c_id)} color="error">
                        <Trash2 />
                      </UiComponents.CustomIconButton>
                    </>
                  )}
                </Box>
              </li>
            ))}
          </ul>
        ) : (
          <Typography variant="body2" textAlign="center">-- No Comments found --</Typography>
        )}
      </Box>
    </Box>
  );
};

CommentsSection.propTypes = { mediaId: PropTypes.string.isRequired };

export default CommentsSection;
