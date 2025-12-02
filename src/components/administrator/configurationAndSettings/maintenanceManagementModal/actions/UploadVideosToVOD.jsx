import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect, CustomInput, CustomTimePicker } from '../../../../ui';

const UploadVideosToVOD = ({
  actionConfig,
  updateActionConfig,
  errors = {},
  touched = {}
}) => {
  const { channels } = useSelector((state) => state.dropdown.dropdownData);
  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="pub_id"
          label="Channel"
          // multiple={true}
          value={actionConfig?.pub_id || ''}
          onChange={(e) => updateActionConfig('pub_id', e.target.value)}
          options={channels?.map((channel) =>
            ({ value: channel.PUB_ID, label: channel.PUB_NAME }))
          }
          error={touched.pub_id && errors.pub_id}
          helperText={touched.pub_id && errors.pub_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="storyStatus"
          label="Story Status"
          // multiple={true}
          value={actionConfig?.storyStatus || ''}
          onChange={(e) => updateActionConfig('storyStatus', e.target.value)}
          options={[{ value: 1, label: 'storyStatus' }]}
          error={touched.storyStatus && errors.storyStatus}
          helperText={touched.storyStatus && errors.storyStatus}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="videoFromStatus"
          label="Video From Status"
          // multiple={true}
          value={actionConfig?.videoFromStatus || ''}
          onChange={(e) => updateActionConfig('videoFromStatus', e.target.value)}
          options={[{ value: 1, label: 'videoFromStatus' }]}
          error={touched.videoFromStatus && errors.videoFromStatus}
          helperText={touched.videoFromStatus && errors.videoFromStatus}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="videoSuccessStatus"
          label="Video Success Status"
          value={actionConfig?.videoSuccessStatus || ''}
          onChange={(e) => updateActionConfig('videoSuccessStatus', e.target.value)}
          options={[{ value: 1, label: 'videoSuccessStatus' }]}
          error={touched.videoSuccessStatus && errors.videoSuccessStatus}
          helperText={touched.videoSuccessStatus && errors.videoSuccessStatus}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="videoErrorStatus"
          label="Video Error Status"
          value={actionConfig?.videoErrorStatus || ''}
          onChange={(e) => updateActionConfig('videoErrorStatus', e.target.value)}
          options={[{ value: 1, label: 'videoErrorStatus' }]}
          error={touched.videoErrorStatus && errors.videoErrorStatus}
          helperText={touched.videoErrorStatus && errors.videoErrorStatus}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="api"
          label="API"
          value={actionConfig?.api || ''}
          onChange={(e) => updateActionConfig('api', e.target.value)}
          options={[{ value: 1, label: 'api' }]}
          error={touched.api && errors.api}
          helperText={touched.api && errors.api}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="allowedExtension"
          label="Allowed Extension"
          value={actionConfig?.allowedExtension || ''}
          onChange={(e) => updateActionConfig('allowedExtension', e.target.value)}
          options={[{ value: 1, label: 'allowedExtension' }]}
          error={touched.allowedExtension && errors.allowedExtension}
          helperText={touched.allowedExtension && errors.allowedExtension}
        />
      </Grid>
      <Grid item xs={6}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Box sx={{ width: '40%' }}>
            <CustomInput
              label="Run Every"
              id="run_every_minutes"
              name="run_every_minutes"
              type='number'
              // required={true}
              value={actionConfig?.run_every_minutes || ''}
              onChange={(e) => updateActionConfig('run_every_minutes', e.target.value)}
              error={touched.run_every_minutes && errors.run_every_minutes}
              helperText={touched.run_every_minutes && errors.run_every_minutes}
            />
          </Box>
          <Box sx={{ marginTop: '28px', width: '60%' }}>
            <CustomSelect
              isMultiple={false}
              name="durationRunEvery"
              value={actionConfig?.durationRunEvery || ''}
              onChange={(e) => updateActionConfig('durationRunEvery', e.target.value)}
              options={[
                { value: 1, label: 'Minute' },
                { value: 2, label: 'Hour' },
                { value: 3, label: 'Day' }
              ]}
              error={touched.durationRunEvery && errors.durationRunEvery}
              helperText={touched.durationRunEvery && errors.durationRunEvery}
            />
          </Box>
        </div>
      </Grid>
      <Grid item xs={6}>
        <CustomTimePicker
          label='Start'
          name='start'
          value={actionConfig?.start || null}
          onChange={(value) => updateActionConfig('start', value)}
          error={touched.start && errors.start}
          helperText={touched.start && errors.start}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomTimePicker
          label='End'
          name='end'
          value={actionConfig?.end || null}
          onChange={(value) => updateActionConfig('end', value)}
          error={touched.end && errors.end}
          helperText={touched.end && errors.end}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="process_number"
          label="Process"
          value={actionConfig?.process_number || ''}
          onChange={(e) => updateActionConfig('process_number', e.target.value)}
          options={[{ value: 1, label: 'process_number' }]}
          error={touched.process_number && errors.process_number}
          helperText={touched.process_number && errors.process_number}
        />
      </Grid>
    </Grid>
  );
};

UploadVideosToVOD.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default UploadVideosToVOD;