import { Box, Button, CircularProgress, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { endPoints } from '../../../../api/endpoints';
import { postApiCall } from '../../../../api/methods';
import { resetAllFilters, setFilterValue } from '../../../../store/actions/filtersActions';
import { fetchStoriesFiltersThunk, setEditManageStoriesFilters } from '../../../../store/actions/storiesMediaActions';
import palette from '../../../../theme/palette';
import { NEWS_BASKET_PAYLOAD } from '../../../../utils/storiesMediaUtils/storiesUtils';
import * as UiComponents from '../../../ui';

const AddNewNewsBasket = ({ handleClose, isEdit, refetchItems }) => {
  const searchParams = useSearchParams();
  const selectedItem = searchParams[0]?.get('filter_category');
  const editData = useSelector((state) => state.storiesMedia.editManageStoriesFilters);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    accessType: 'PRIVATE',
    type: 'text',
  });

  // Initialize form data with edit data if available
  useEffect(() => {
    if (isEdit && editData) {
      setFormData({
        title: editData.title || '',
        accessType: editData.access_type || 'PRIVATE',
        type: editData.type || 'text',
        id: editData.id,
        properties: editData.properties || [],
        is_visible: editData.is_visible,
        is_default: editData.is_default
      });

      // If there are specific properties to process for news baskets, add them here
      if (editData.properties && selectedItem) {
        // Process properties specific to news baskets
        // Example: process date filters
        const dateFrom = editData.properties.find(prop => prop.fp_field_name === 'date_from');
        const dateTo = editData.properties.find(prop => prop.fp_field_name === 'date_to');

        if (dateFrom?.fp_value && dateTo?.fp_value) {
          const dateValue = {
            selectedDateRange: { label: 'Custom', value: 'custom' },
            startDateStr: dateFrom.fp_value,
            endDateStr: dateTo.fp_value
          };
          dispatch(setFilterValue(selectedItem, 'date', dateValue));
        }
      }
    }
  }, [isEdit, editData, selectedItem, dispatch]);

  const handleSave = async () => {
    try {
      setLoading(true);
      const payload = NEWS_BASKET_PAYLOAD(formData, isEdit, editData);

      const response = await postApiCall(endPoints.stories.filtersOperation, payload);

      if (response) {
        toast.success(isEdit ? 'News Basket updated successfully' : 'News Basket added successfully');
        if (!isEdit) {
          dispatch(resetAllFilters());
          dispatch(fetchStoriesFiltersThunk());
        }
        await refetchItems();
      }
    } catch (error) {
      toast.error(`Error ${isEdit ? 'updating' : 'adding'} News Basket: ${error.message || 'Unknown error'}`);
    } finally {
      if (isEdit) {
        dispatch(setEditManageStoriesFilters(null));

      }
      handleClose();
      setLoading(false);
    }
  };

  const handleBack = () => {
    dispatch(resetAllFilters());
    handleClose();
  };

  return (
    <>
      {loading ? <Box
        sx={{
          width: '100%',
          minHeight: '200px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress />
      </Box> : <Box>
        <Typography variant="h5">{isEdit ? 'Edit News Basket' : 'Add New News Basket'}</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 2 }}>
          <UiComponents.CustomInput
            placeholder="e.g. News Article"
            variant="outlined"
            label="Name"
            size="large"
            id={`${selectedItem}-name`}
            fullWidth
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
            <Box>
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{ color: palette.variables.greyishBlue }}
              >
                Type
              </Typography>
              <Typography
                variant="body1"
                fontWeight={400}
                sx={{ color: palette.variables.greyishBlue }}
              >
                Text
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{ color: palette.variables.greyishBlue }}
              >
                Privilege
              </Typography>
              <UiComponents.CustomRadio
                label=""
                size="large"
                options={[
                  { label: 'Private', value: 'PRIVATE' },
                  { label: 'Public', value: 'PUBLIC' },
                ]}
                id={`${selectedItem}-privilege`}
                defaultValue="PRIVATE"
                value={formData.accessType}
                name="privilege"
                onChange={(e) => setFormData({ ...formData, accessType: e.target.value })}
                row
              />
            </Box>
          </Box>
        </Box>
        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}
        >
          <Button
            variant="outlined"
            onClick={handleBack}
          >
            Back
          </Button>
          <Button variant="contained" onClick={handleSave} disabled={loading}>
            {isEdit ? 'Update' : 'Save'}
          </Button>
        </Box>
      </Box>}

    </>
  );
};

AddNewNewsBasket.propTypes = {
  handleClose: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
  refetchItems: PropTypes.func.isRequired,
};

AddNewNewsBasket.defaultProps = {
  isEdit: false,
};

export default AddNewNewsBasket;
