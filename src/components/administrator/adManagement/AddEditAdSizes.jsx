import { Box, Container, Grid, Typography } from '@mui/material';
import 'assets/scss/Form.scss';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import { getChannelsList, addAdsSize, updateAdsSizes, showAdsSizes } from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import palette from '../../../theme/palette';
import Header from '../../common/Header';
import { CustomButton, CustomInput, CustomSelect } from '../../ui';

import AddPlacementPosition from './AdSizeAddEdit/AddPlacementPosition';
import PageLayout from './AdSizeAddEdit/PageLayout';


const AddEditAdSize = ({ isEdit: isEditProp }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [adSizeData, setAdSizeData] = useState(null);
  
  // Determine if we're in edit mode
  const isEdit = isEditProp || searchParams.get('edit') === 'true';
  const itemId = searchParams.get('itemId');

  const breadcrumbs = [
    { label: 'Setting', to: PATHS.ADMIN_PAGE },
    { label: isEdit ? 'Edit Ad Size' : 'Add Ad Size', to: PATHS.AD_SIZES },
  ];

  const formatChannels = (data) => {
    return data.map((channel) => ({
      label: channel?.PUB_NAME,
      value: channel?.PUB_ID,
    }));
  }

  const checkPublication = (publicationId) =>{
    return channels.find((e) => e.value === publicationId) || { label: '', value: '' };
  }

  const fetchChannels = async () => {
    try {
      const response = await getChannelsList();
      setChannels(formatChannels(response?.data));
    } catch (error) {
      console.error('Error fetching channels:', error);
    }
  }

  const fetchAdSizeData = async (id) => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await showAdsSizes({ id });
      if (response?.data) {
        setAdSizeData(response.data);
      }
    } catch (error) {
      console.error('Error fetching ad size data:', error);
      toast.error('Failed to load ad size data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChannels();
  }, []);

  useEffect(() => {
    if (isEdit && itemId) {
      fetchAdSizeData(itemId);
    }
  }, [isEdit, itemId]);

  // Update form data when both channels and adSizeData are available
  useEffect(() => {
    if (adSizeData && channels.length > 0) {
      setFormData({
        channel: checkPublication(adSizeData.publication?.PUB_ID),
        adSizeName: adSizeData.as_name || '',
        translation: adSizeData.as_translation || '',
        price: adSizeData.as_price || '',
        width: adSizeData.as_width || 200,
        height: adSizeData.as_height || 100,
        top: adSizeData.as_top || 50,
        left: adSizeData.as_left || 50,
        width_unit: adSizeData.as_width_unit || 'px',
      });
    }
  }, [adSizeData, channels]);

  const [formData, setFormData] = useState({
    channel: { label: '', value: '' },
    adSizeName: '',
    translation: '',
    price: '',
    width: 200,
    height: 100,
    top: 50,
    left: 50,
  });

  const handleChange = (field) => (event) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: event.target.value,
    }));
  };

  const getPositionData = () => {
    // Get position data from PageLayout component via window object
    if (window.getAdElements) {
      const adElements = window.getAdElements();
      if (adElements && adElements.length > 0) {
        const firstElement = adElements[0];
        return {
          top: firstElement.top,
          left: firstElement.left,
        };
      }
    }
    return {
      top: 50,
      left: 50,
    };
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      // Validate required fields
      if (!formData.channel?.value || !formData.adSizeName || !formData.price) {
        toast.error('Please fill in all required fields');
        return;
      }

      const positionData = getPositionData();

      const payload = {
        name: formData.adSizeName,
        translation: formData.translation,
        width: Number(formData.width),
        height: Number(formData.height),
        top: Math.round(positionData.top),
        left: Math.round(positionData.left),
        width_unit: "px",
        price: Number(formData.price),
        publication_id: formData.channel?.value || ''
      };

      // Add ID for update operations
      if (isEdit && itemId) {
        payload.id = Number(itemId);
      }

      const apiCall = isEdit ? updateAdsSizes(payload) : addAdsSize(payload);
      const response = await apiCall;

      if (response?.success || response?.data) {
        toast.success(`Ad Size ${isEdit ? 'updated' : 'created'} successfully!`);
        navigate(PATHS.AD_SIZES);
      } else {
        toast.error(`Failed to ${isEdit ? 'update' : 'create'} ad size`);
      }
    } catch (error) {
      console.error('Error saving ad size:', error);
      toast.error(`Failed to ${isEdit ? 'update' : 'create'} ad size`);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        Loading...
      </Box>
    );
  }

  return (
    <>
      <Header title={isEdit ? 'Edit Ad Size' : 'Add Ad Size'} breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save'}
        </CustomButton>
      </Header>
      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <Grid container spacing={2} sx={{ marginBottom: '20px' }}>
          <Grid item lg={3}>
            <CustomSelect
              label="Channel"
              value={formData.channel}
              onChange={handleChange('channel')}
              options={channels}
            />
          </Grid>
          <Grid item lg={3}>
            <CustomInput
              label="Ad Size Name"
              value={formData.adSizeName}
              onChange={handleChange('adSizeName')}
            />
          </Grid>
          <Grid item lg={3}>
            <CustomInput
              label="Secondary Language Translation"
              value={formData.translation}
              onChange={handleChange('translation')}
            />
          </Grid>
        </Grid>
        <Box className="ads-placement-row">
          <Box className="ads-placement-left">
            <PageLayout 
              width={formData.width} 
              height={formData.height}
              initialTop={formData.top}
              initialLeft={formData.left}
            />
          </Box>
          <Box className="ads-placement-right">
            <Box
              className="card-bg"
              sx={{
                border: '1px solid',
                borderColor: palette.neutral[200],
                height: 'auto',
                padding: '20px'
              }}
              mb={6}
            >
              <Typography
                variant="h6"
                fontWeight={700}
                sx={{
                  letterSpacing: '-0.5px',
                  color: palette.neutral[800],
                }}
              >
                Ad Settings
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} >
                  <CustomInput
                    label="Width"
                    type='number'
                    onKeyDown={(event) => {
                      event.preventDefault();
                    }}
                    InputProps={{ inputProps: { min: 1 } }}
                    value={formData.width}
                    onChange={handleChange('width')}
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomInput
                    label="Height"
                    onKeyDown={(event) => {
                      event.preventDefault();
                    }}
                    type='number'
                    InputProps={{ inputProps: { min: 1 } }}
                    value={formData.height}
                    onChange={handleChange('height')}
                  />
                </Grid>
                <Grid item xs={12}>
                  <CustomInput
                    label="Price"
                    InputProps={{ inputProps: { min: 0 } }}
                    type='number'
                    value={formData.price}
                    onChange={handleChange('price')}
                  />
                </Grid>
              </Grid>
            </Box>
            <AddPlacementPosition widthInput={Number(formData.width)} heightInput={Number(formData.height)} />
          </Box>
        </Box>
      </Container>
    </>
  );
};

AddEditAdSize.propTypes = {
  isEdit: PropTypes.bool,
};

export default AddEditAdSize;
