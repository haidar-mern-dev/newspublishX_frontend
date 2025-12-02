import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { CustomSelect, CustomInput, CustomTimePicker, CustomCheckbox } from '../../../../ui';

const ChangeImageStatus = ({
  actionConfig,
  updateActionConfig,
  errors = {},
  touched = {}
}) => {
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
          name="changeStoryWithStatus"
          label="Change Story With Status"
          value={actionConfig?.changeStoryWithStatus || ''}
          onChange={(e) => updateActionConfig('changeStoryWithStatus', e.target.value)}
          options={[{ value: 1, label: 'Change Story With Status' }]}
          error={touched.changeStoryWithStatus && errors.changeStoryWithStatus}
          helperText={touched.changeStoryWithStatus && errors.changeStoryWithStatus}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="to"
          label="To"
          // changed it to multiple later
          value={actionConfig?.to || ''}
          onChange={(e) => updateActionConfig('to', e.target.value)}
          options={[{ value: 1, label: 'To' }]}
          error={touched.to && errors.to}
          helperText={touched.to && errors.to}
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
              error={touched.run_at && errors.run_at}
              helperText={touched.run_at && errors.run_at}
            />
          </Box>
          <Box sx={{ marginLeft: '8px', marginTop: '28px', width: '40%' }}>
            <CustomCheckbox
              disableRipple
              size="small"
              label="Run Always"
              checked={actionConfig?.timeCheckbox || false}
              onChange={(e) => updateActionConfig('timeCheckbox', e.target.checked)}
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
              error={touched.process_number && errors.process_number}
              helperText={touched.process_number && errors.process_number}
            />
          </Box>
        </div>
      </Grid>

    </Grid>
  );
};

ChangeImageStatus.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default ChangeImageStatus;