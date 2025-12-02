import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { CustomSelect, CustomInput, CustomTimePicker } from '../../../../ui';

const GenerateExifDate = ({
  actionConfig,
  updateActionConfig,
  errors = {},
}) => {
  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="exif_type"
          label="Exif Type"
          value={actionConfig?.exif_type || ''}
          onChange={(e) => updateActionConfig('exif_type', e.target.value)}
          options={[{ value: 'media_browsing', label: 'Media Browsing' }]}
          error={errors.exif_type}
          helperText={errors.exif_type}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          type='number'
          name="exif_limit"
          label="Limit"
          value={actionConfig?.exif_limit || ''}
          onChange={(e) => updateActionConfig('exif_limit', e.target.value)}
          error={errors.exif_limit}
          helperText={errors.exif_limit}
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
              error={errors.run_every_minutes}
              helperText={errors.run_every_minutes}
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
              error={errors.durationRunEvery}
              helperText={errors.durationRunEvery}
            />
          </Box>
        </div>
      </Grid>
      <Grid item xs={6}>
        <CustomTimePicker
          label='Start'
          name='start_time'
          value={actionConfig?.start_time || null}
          onChange={(value) => updateActionConfig('start_time', value)}
          error={errors.start_time}
          helperText={errors.start_time}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomTimePicker
          label='End'
          name='end_time'
          value={actionConfig?.end_time || null}
          onChange={(value) => updateActionConfig('end_time', value)}
          error={errors.end_time}
          helperText={errors.end_time}
        />
      </Grid>
      <Grid item xs={6}>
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
      </Grid>
    </Grid>
  );
};

GenerateExifDate.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default GenerateExifDate;