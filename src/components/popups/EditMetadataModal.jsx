import { Box, CircularProgress, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import { setMediaStatusOptions } from '../../store/actions/storiesMediaActions';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';

const EditMetadataModal = ({ open, onClose, metadata, onSave }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    im_files_title: '',
    main_image_url: '',
    thumbs_urls: {},
    im_files_caption: '',
    im_files_description: '',
    size_text: '',
    status: { IMG_STA_ID: '', IMG_STA_NAME: '' },
    applyToNewFiles: false,
  });
  const [allowedStatuses, setAllowedStatuses] = useState([]);

  useEffect(() => {
    if (metadata) {
      const status = {
        value: metadata.status?.IMG_STA_ID || '',
        label: metadata.status?.IMG_STA_NAME || '',
      };
      setFormData({ ...metadata, status });
    }
  }, [metadata]);

  useEffect(() => {
    const fetchAllowedStatuses = async () => {
      setLoading(true);
      try {
        const response = await getApiCall(endPoints.media.allowedStatuses);
        if (response.success) {
          setAllowedStatuses(response.data);
          dispatch(setMediaStatusOptions(response.data));
        } else {
          console.error('Failed to fetch allowed statuses:', response.message);
        }
      } catch (error) {
        console.error('Error fetching allowed statuses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllowedStatuses();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'status') {
      setFormData((prev) => ({
        ...prev,
        status: {
          ...prev.status,
          IMG_STA_ID: value.value,
          IMG_STA_NAME: value.label,
          value: value.value,
          label: value.label,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    formData.status = formData.status.value;
    onSave(formData);
    setLoading(false);
    onClose();
  };

  return (
    <ReusableModal open={open} handleClose={onClose} title="Edit File Metadata">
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
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '32px 12px',
        }}
      >
        <Box
          className="filesEntry withBg"
          sx={{
            marginBottom: '0 !important',
            gridColumn: 'span 2',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              width: '60px',
              height: '60px',
              borderRadius: '8px',
              marginRight: '8px',
            }}
          >
            <UiComponents.CustomImage
              src={formData?.main_image_url}
              alt={formData?.im_files_title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = Images.defaultImage;
              }}
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
          <Box>
            <Typography variant="body3" fontWeight={600}>
              {formData?.im_files_title}
            </Typography>
            <Typography
              variant="body2"
              mt={0}
              sx={{ color: palette.neutral[800] }}
            >
              {formData?.im_files_size}
            </Typography>
          </Box>
        </Box>

        <UiComponents.CustomSelect
          label="Status"
          name="status"
          value={formData?.status || ''}
          onChange={handleChange}
          options={allowedStatuses.map((status) => ({
            value: status.IMG_STA_ID,
            label: status.IMG_STA_NAME,
          }))}
        />

        <Box sx={{ gridColumn: 'span 2' }}>
          <UiComponents.CustomTextarea
            label="Caption"
            id="im_files_caption"
            value={formData.im_files_caption || ''}
            onChange={(e) =>
              setFormData({ ...formData, im_files_caption: e.target.value })
            }
            minRows={3}
          />
        </Box>
        <Box sx={{ gridColumn: 'span 2' }}>
          <UiComponents.CustomTextarea
            label="Description"
            id="im_files_description"
            value={formData?.im_files_description || ''}
            onChange={(e) =>
              setFormData({ ...formData, im_files_description: e.target.value })
            }
            minRows={3}
          />
        </Box>
        <Box sx={{ gridColumn: 'span 2' }}>
          <UiComponents.CustomTextarea
            name="Image"
            label="Main Image URL"
            id="main_image_url"
            value={formData?.main_image_url || ''}
            onChange={(e) =>
              setFormData({ ...formData, main_image_url: e.target.value })
            }
            minRows={3}
          />
        </Box>
        <Box sx={{ gridColumn: 'span 2' }}>
          <UiComponents.CustomTextarea
            label="Thumbnail URLs (JSON)"
            id="thumbs_urls"
            value={JSON.stringify(formData?.thumbs_urls, null, 2) || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                thumbs_urls: JSON.parse(e.target.value),
              })
            }
            multiline
            minRows={3}
          />
        </Box>
        <Box sx={{ gridColumn: 'span 2' }}>
          <UiComponents.CustomCheckbox
            label="Apply to Newly Uploaded Files"
            checked={formData?.applyToNewFiles || false}
            onChange={(e) =>
              setFormData({ ...formData, applyToNewFiles: e.target.checked })
            }
          />
        </Box>
        <Box
          sx={{
            gridColumn: 'span 2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <UiComponents.CustomButton
            size="large"
            variant="outlined"
            color="primary"
            onClick={onClose}
          >
            Close
          </UiComponents.CustomButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <UiComponents.CustomButton
              size="large"
              variant="outlined"
              color="error"
              onClick={onClose}
            >
              Discard Changes
            </UiComponents.CustomButton>
            <UiComponents.CustomButton
              size="large"
              variant="contained"
              color="primary"
              onClick={handleSubmit}
            >
              Save
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </Box>
    </ReusableModal>
  );
};

export default EditMetadataModal;
