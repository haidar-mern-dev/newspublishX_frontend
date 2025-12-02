import {
  Box,
  FormControl,
  Grid,
  InputLabel,
  Stack,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import theme from 'theme';
import { endPoints } from '../../api/endpoints';
import { postApiCall } from '../../api/methods';
import { setMediaBuilder } from '../../store/actions/storiesMediaActions';
import { hexToRgba } from '../../utils';
import * as UiComponents from '../ui';

const MediaItemForm = ({ media, mediaData, onStatusChange }) => {
  const dispatch = useDispatch();
  const statusColor = media?.status?.color || '#cccccc';

  const handleFieldChange = (event, media) => {
    const { name, value } = event.target;
    const data = mediaData.map((item) =>
      item.id === media.id ? { ...item, [name]: value } : item
    );
    dispatch(setMediaBuilder(data));
  };

  const handleFieldBlur = async (media, field) => {
    const payload = {
      media_id: media?.id,
      [field]: media[field],
    };
    try {
      await postApiCall(endPoints.media.updateMedia, payload);
      toast.success(`${field} updated successfully!`);
    } catch (error) {
      console.error(`Error updating ${field}:`, error);
      toast.error(`Error updating ${field}`);
    }
  };

  return (
    <Box
      flexGrow={1}
      className="formPad"
      p={{ sm: 0, xs: 1 }}
      width={{ sm: 0, xs: '100%' }}
    >
      <FormControl size="small" className="inputMain" fullWidth>
        <InputLabel
          sx={{
            transform: 'none',
            position: 'initial',
            marginBottom: theme.spacing(2),
          }}
          disableAnimation
          htmlFor="caption"
        >
          Caption
        </InputLabel>
        <UiComponents.CustomInput
          type="text"
          variant="outlined"
          size="small"
          name="caption"
          margin="normal"
          fullWidth
          value={media.caption || ''}
          onChange={(event) => handleFieldChange(event, media)}
          onBlur={() => handleFieldBlur(media, 'caption')}
          sx={{ margin: 0 }}
          placeholder="Caption"
        />
      </FormControl>
      
      <FormControl size="small" className="inputMain" fullWidth>
        <InputLabel
          sx={{
            transform: 'none',
            position: 'initial',
            marginBottom: theme.spacing(2),
          }}
          disableAnimation
          htmlFor="description"
        >
          Description
        </InputLabel>
        <UiComponents.CustomInput
          type="text"
          variant="outlined"
          size="small"
          name="description"
          margin="normal"
          fullWidth
          value={media.description || ''}
          onChange={(event) => handleFieldChange(event, media)}
          onBlur={() => handleFieldBlur(media, 'description')}
          sx={{ margin: 0 }}
          placeholder="Description"
        />
      </FormControl>
      
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            gap={1}
          >
            <UiComponents.CustomBadge
              label={`${media?.status?.value || 'Pending'}`}
              color={statusColor}
              onClick={onStatusChange}
              variant="outlined"
              sx={{
                borderColor: statusColor,
                color: statusColor,
                backgroundColor: hexToRgba(statusColor, 0.1),
              }}
            />
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

MediaItemForm.propTypes = {
  media: PropTypes.object.isRequired,
  mediaData: PropTypes.array.isRequired,
  statusOptions: PropTypes.array,
  onStatusChange: PropTypes.func.isRequired,
};

export default MediaItemForm; 