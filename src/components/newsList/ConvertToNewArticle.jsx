import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import {
  Box,
  Divider,
  Grid,
  Typography,
  CircularProgress,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { convertToNewArticle } from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import ReusableModal from '../common/ReusableModal';
import { CustomButton, CustomSelect } from '../ui';

function ConvertToNewArticle({
  open,
  onClose,
  selectedIds,
  newsData,
  singleNews = false,
  onSuccess,
}) {
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const dispatch = useDispatch();
  const [isSaving, setIsSaving] = useState(false);
  const [selectedIdsData, setSelectedIdsData] = useState([]);
  const { handleApiError } = useError();
  const [formData, setFormData] = useState({
    channel_id: null,
    section_id: null,
    storyIds: [],
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    setFormData({ ...formData, storyIds: selectedIds });
    if (singleNews) {
      setSelectedIdsData([newsData]);
    } else {
      setSelectedIdsData(
        newsData.filter((item) => selectedIds.includes(item.ni_id))
      );
    }
  }, [selectedIds, newsData]);

  useEffect(() => {
    if (!dropdownData?.channels.length) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData?.channels]);

  const handleSave = async () => {
    if (!formData.channel_id || !formData.section_id) {
      toast.error('Please select a publication and section');
      return;
    }
    setIsSaving(true);

    const payload = {
      publication_id: formData.channel_id.value,
      section_id: formData.section_id.value,
      ids: formData.storyIds,
    };
    const response = await convertToNewArticle(payload, handleApiError);
    if (response?.success) {
      toast.success('Article created successfully');
      if (onSuccess) {
        onSuccess(response.data);
      }
      onClose();
    }

    setIsSaving(false);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedIds = Array.from(selectedIdsData);
    const [removed] = reorderedIds.splice(result.source.index, 1);
    reorderedIds.splice(result.destination.index, 0, removed);

    setFormData({
      ...formData,
      storyIds: reorderedIds.map((item) => item.ni_id),
    });
    setSelectedIdsData(reorderedIds);
  };

  return (
    <ReusableModal
      open={open}
      handleClose={onClose}
      title="Convert to New Article"
    >
      <Box className="formPad noPad">
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <CustomSelect
              label="Publication"
              name="channel_id"
              value={formData.channel_id}
              onChange={handleChange}
              options={dropdownData?.channels?.map((channel) => ({
                value: channel.PUB_ID,
                label: channel.PUB_NAME,
              }))}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomSelect
              label="Section"
              name="section_id"
              value={formData.section_id}
              onChange={handleChange}
              options={dropdownData?.sections?.map((section) => ({
                value: section.SEC_ID,
                label: section.SEC_NAME,
              }))}
              fullWidth
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 2, mt: 3 }} />

        <Box sx={{ mt: 2, width: '100%' }}>
          <Typography variant="body1" fontWeight={600} mb={2}>
            Selected News Items ({selectedIdsData.length})
          </Typography>
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="droppable" direction="vertical">
              {(provided) => (
                <Box
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  sx={{ display: 'flex', flexDirection: 'column' }}
                >
                  {selectedIdsData?.map((item, index) => (
                    <Draggable
                      key={item.ni_id}
                      draggableId={item.ni_id.toString()}
                      index={index}
                    >
                      {(provided) => (
                        <Box
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid #e0e0e0',
                            p: 2,
                            borderRadius: 2,
                            mt: 2,
                            backgroundColor: '#fff',
                            gap: 1,
                            '&:hover': {
                              borderColor: '#1976d2',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            },
                          }}
                        >
                          {!singleNews && (
                            <Box
                              {...provided.dragHandleProps}
                              sx={{ cursor: 'grab' }}
                            >
                              <DragIndicatorIcon
                                sx={{
                                  fontSize: '16px !important',
                                  color: '#666',
                                }}
                              />
                            </Box>
                          )}
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body1" fontWeight={600}>
                              {item?.ni_title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {item?.ni_headline}
                            </Typography>
                          </Box>
                        </Box>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </Box>
              )}
            </Droppable>
          </DragDropContext>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, mt: 3 }}>
          <CustomButton
            variant="outlined"
            color="secondary"
            size="medium"
            onClick={onClose}
          >
            Cancel
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            onClick={handleSave}
            disabled={!formData.channel_id || !formData.section_id || isSaving}
          >
            {isSaving ? (
              <>
                <CircularProgress size={16} sx={{ mr: 1 }} />
                Creating...
              </>
            ) : (
              'Create Article'
            )}
          </CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
}

ConvertToNewArticle.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  selectedIds: PropTypes.array.isRequired,
  newsData: PropTypes.array.isRequired,
  singleNews: PropTypes.bool,
  onSuccess: PropTypes.func,
};

export default ConvertToNewArticle;
