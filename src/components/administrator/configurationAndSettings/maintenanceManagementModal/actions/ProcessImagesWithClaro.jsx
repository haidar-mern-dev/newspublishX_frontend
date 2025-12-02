import { Box, Grid, Typography } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import {
  CustomSelect,
  CustomInput,
  CustomTimePicker,
  CustomCheckbox
} from '../../../../ui';

const ProcessImagesWithClaro = ({
  actionConfig,
  updateActionConfig,
  errors = {},
}) => {
  const { imageStatus, channels } = useSelector((state) => state.dropdown.dropdownData);
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="subtitle1" gutterBottom>
          Claro Configuration
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label="Claro Url"
          id="claro_url"
          name="claro_url"
          type='Url'
          value={actionConfig?.claro_url || ''}
          onChange={(e) => updateActionConfig('claro_url', e.target.value)}
          error={errors.claro_url}
          helperText={errors.claro_url}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label="Claro Api Key"
          name="claro_api_key"
          type='text'
          value={actionConfig?.claro_api_key || ''}
          onChange={(e) => updateActionConfig('claro_api_key', e.target.value)}
          error={errors.claro_api_key}
          helperText={errors.claro_api_key}
        />
      </Grid>
      <Grid item xs={12}>
        <Typography variant="subtitle1" gutterBottom>
          Channel
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="pub_id"
          label="Channel"
          value={actionConfig?.pub_id || ''}
          onChange={(e) => updateActionConfig('pub_id', e.target.value)}
          options={channels?.map((channel) =>
            ({ value: channel.PUB_ID, label: channel.PUB_NAME }))
          }
          error={errors.pub_id}
          helperText={errors.pub_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          isMultiple={false}
          name="channel"
          label="Claro Channel ID"
          value={actionConfig?.channel || ''}
          onChange={(e) => updateActionConfig('channel', e.target.value)}
          type='number'
          error={errors.channel}
          helperText={errors.channel}
        />
      </Grid>
      <Grid item xs={12}>
        <Typography variant="subtitle1" gutterBottom>
          Images Workflow
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label="Image status claro"
          id="imageStatusClaro"
          name="imageStatusClaro"
          type='text'
          value="IMAGE STATUS WITH LINECODE:1120 DOES NOT EXIST!"
          disabled={true}
          // value={actionConfig?.imageStatusClaro || ''}
          onChange={(e) => updateActionConfig('imageStatusClaro', e.target.value)}
          error={errors.imageStatusClaro}
          helperText={errors.imageStatusClaro}
        />
      </Grid>

      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="new_image_status_id"
          label="Image Status On Success"
          value={actionConfig?.new_image_status_id || ''}
          onChange={(e) => updateActionConfig('new_image_status_id', e.target.value)}
          options={imageStatus?.map((imageStatus) => (
            {
              value: imageStatus.IMG_STA_ID,
              label: imageStatus.IMG_STA_NAME
            }
          ))}
          error={errors.new_image_status_id}
          helperText={errors.new_image_status_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="new_image_status_id_error"
          label="Image Status On Error"
          value={actionConfig?.new_image_status_id_error || ''}
          onChange={(e) => updateActionConfig('new_image_status_id_error', e.target.value)}
          options={imageStatus?.map((imageStatus) => (
            {
              value: imageStatus.IMG_STA_ID,
              label: imageStatus.IMG_STA_NAME
            }
          ))}
          error={errors.new_image_status_id_error}
          helperText={errors.new_image_status_id_error}
        />
      </Grid>
      <Grid item xs={12}>
        <div style={{ display: 'flex' }}>
          <Box sx={{ width: '80%' }}>
            <CustomTimePicker
              label="Time"
              name="run_at"
              value={actionConfig?.run_at || null}
              onChange={(value) => updateActionConfig('run_at', value)}
              error={errors.run_at}
              helperText={errors.run_at}
            />
          </Box>
          <Box sx={{ marginLeft: '8px', marginTop: '28px', width: '40%' }}>
            <CustomCheckbox
              disableRipple
              size="small"
              label="Run Always"
              name="run_always"
              checked={actionConfig?.run_always || false}
              onChange={(e) => updateActionConfig('run_always', e.target.checked)}
            />
          </Box>
          <Box sx={{ width: '80%' }}>
            <CustomSelect
              isMultiple={false}
              name="process_number"
              label="Process"
              value={actionConfig?.process_number || ''}
              onChange={(e) => updateActionConfig('process_number', e.target.value)}
              options={[{ value: 1, label: 'Process' }]}
              error={errors.process_number}
              helperText={errors.process_number}
            />
          </Box>
        </div>
      </Grid>

    </Grid>
  );
};

ProcessImagesWithClaro.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default ProcessImagesWithClaro;