import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import {
  CustomSelect,
  CustomInput,
  CustomTimePicker,
  CustomDatePicker
} from '../../../../ui';

const ChangePdfNames = ({
  actionConfig,
  updateActionConfig,
  errors = {},
  touched = {}
}) => {
  const { channels } = useSelector((state) => state.dropdown.dropdownData);
  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <CustomDatePicker
          label={'Issue Date'}
          name='issueDate'
          value={actionConfig?.issueDate || null}
          onChange={(value) => updateActionConfig('issueDate', value)}
          error={touched.issueDate && errors.issueDate}
          helperText={touched.issueDate && errors.issueDate}
        />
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
        <CustomInput
          isMultiple={false}
          name="pfdName"
          label="PDF Name"
          value={actionConfig?.pfdName || ''}
          onChange={(e) => updateActionConfig('pfdName', e.target.value)}
          error={touched.pfdName && errors.pfdName}
          helperText={touched.pfdName && errors.pfdName}
        />
      </Grid>
      <Grid item xs={6}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Box sx={{ width: '40%' }}>
            <CustomInput
              label="Run Every"
              id="run_every_minutes"
              type='number'
              name="run_every_minutes"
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
          options={[{ value: 1, label: 'Process' }]}
          error={touched.process_number && errors.process_number}
          helperText={touched.process_number && errors.process_number}
        />
      </Grid>
    </Grid>
  );
};

ChangePdfNames.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default ChangePdfNames;