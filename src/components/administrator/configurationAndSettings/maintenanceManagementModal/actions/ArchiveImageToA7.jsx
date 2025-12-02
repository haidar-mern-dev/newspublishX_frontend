import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect, CustomInput, CustomTimePicker, CustomCheckbox } from '../../../../ui';

const ArchiveImageToA7 = ({
  actionConfig,
  updateActionConfig,
  errors = {},
  touched = {}
}) => {
  const { channels } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Box sx={{ width: '40%' }}>
            <CustomInput
              label="Older Than"
              id="olderThan"
              name="olderThan"
              type='number'
              // required={true}
              value={actionConfig?.olderThan || ''}
              onChange={(e) => updateActionConfig('olderThan', e.target.value)}
              error={touched.olderThan && errors.olderThan}
              helperText={touched.olderThan && errors.olderThan}
            />
          </Box>
          <Box sx={{ marginTop: '28px', width: '60%' }}>
            <CustomSelect
              isMultiple={false}
              name="duration"
              value={actionConfig?.duration || ''}
              onChange={(e) => updateActionConfig('duration', e.target.value)}
              options={[
                { value: 1, label: 'Minute' },
                { value: 2, label: 'Hour' },
                { value: 3, label: 'Day' }
              ]}
              error={touched.duration && errors.duration}
              helperText={touched.duration && errors.duration}
            />
          </Box>
        </div>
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
          error={touched.pub_id && errors.pub_id}
          helperText={touched.pub_id && errors.pub_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="status"
          label="Status"
          // change to multiple select
          value={actionConfig?.status || ''}
          onChange={(e) => updateActionConfig('status', e.target.value)}
          options={[{ value: 1, label: 'status' }]}
          error={touched.status && errors.status}
          helperText={touched.status && errors.status}
        />
      </Grid>
      <Grid item xs={6} sx={{ mt: 7 }}>
        <CustomCheckbox
          disableRipple
          size="small"
          label="Manual Run"
          name="manualRun"
          checked={actionConfig?.manualRun || false}
          onChange={(e) => updateActionConfig('manualRun', e.target.checked)}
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
              name="duration"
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
          name="archiveImageType"
          label="Archive Images Type"
          value={actionConfig?.archiveImageType || ''}
          onChange={(e) => updateActionConfig('archiveImageType', e.target.value)}
          options={[{ value: 1, label: 'Image Use' }]}
          error={touched.archiveImageType && errors.archiveImageType}
          helperText={touched.archiveImageType && errors.archiveImageType}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomCheckbox
          disableRipple
          size="small"
          label="Delete Records"
          name="deleteRecords"
          checked={actionConfig?.deleteRecords || false}
          onChange={(e) => updateActionConfig('deleteRecords', e.target.checked)}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomCheckbox
          disableRipple
          size="small"
          label="Force Embed IPTC"
          name="forceEmbedIPTC"
          checked={actionConfig?.forceEmbedIPTC || false}
          onChange={(e) => updateActionConfig('forceEmbedIPTC', e.target.checked)}
        />
      </Grid>
      <Grid item xs={12}>
        <CustomCheckbox
          disableRipple
          size="small"
          label="Run Always"
          name={"timeCheckbox"}
          checked={actionConfig?.timeCheckbox || false}
          onChange={(e) => updateActionConfig('timeCheckbox', e.target.checked)}
        />
      </Grid>
    </Grid>
  );
};

ArchiveImageToA7.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default ArchiveImageToA7;