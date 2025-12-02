import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { CustomSelect, CustomInput, CustomTimePicker } from '../../../../ui';

const ProcessImagesWithAmendo = ({
  actionConfig,
  updateActionConfig,
  errors = {},
  touched = {}
}) => {
  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <CustomInput
          label='Preset Name'
          id='presetName'
          name='presetName'
          type='text'
          value={actionConfig?.presetName || ''}
          onChange={(e) => updateActionConfig('presetName', e.target.value)}
          error={touched.presetName && errors.presetName}
          helperText={touched.presetName && errors.presetName}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label='Amendo In Folder'
          id='amedoInFolder'
          name='amedoInFolder'
          type='text'
          value={actionConfig?.amedoInFolder || ''}
          onChange={(e) => updateActionConfig('amedoInFolder', e.target.value)}
          error={touched.amedoInFolder && errors.amedoInFolder}
          helperText={touched.amedoInFolder && errors.amedoInFolder}
        />
      </Grid>
       <Grid item xs={6}>
        <CustomInput
          label='Amendo Out Folder'
          id='amedoOutFolder'
          name='amedoOutFolder'
          type='text'
          value={actionConfig?.amedoOutFolder || ''}
          onChange={(e) => updateActionConfig('amedoOutFolder', e.target.value)}
          error={touched.amedoOutFolder && errors.amedoOutFolder}
          helperText={touched.amedoOutFolder && errors.amedoOutFolder}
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
    </Grid>
  );
};

ProcessImagesWithAmendo.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default ProcessImagesWithAmendo;