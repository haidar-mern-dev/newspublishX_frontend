import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect, CustomInput, CustomTimePicker } from '../../../../ui';

const ExcelArticlesLinking = ({
  actionConfig,
  updateActionConfig,
  errors = {},
}) => {
  const { articleStatus } = useSelector((state) => state.dropdown.dropdownData);
  
  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <CustomSelect
          label='On success, Change Article Status To'
          name='status_id'
          value={actionConfig?.status_id || ''}
          options={articleStatus?.map((article) => (
            { value: article.STA_ID, label: article.STA_NAME }
          ))}
          onChange={(e) => updateActionConfig('status_id', e.target.value)}
          error={errors.status_id}
          helperText={errors.status_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label='Excel Files Directory'
          id='excel_files_dir'
          name='excel_files_dir'
          type='text'
          value={actionConfig?.excel_files_dir || ''}
          onChange={(e) => updateActionConfig('excel_files_dir', e.target.value)}
          error={errors.excel_files_dir}
          helperText={errors.excel_files_dir}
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
          label='Process'
          name='process_number'
          value={actionConfig?.process_number || ''}
          options={[{ value: 1, label: 'Process' }]}
          onChange={(e) => updateActionConfig('process_number', e.target.value)}
          error={errors.process_number}
          helperText={errors.process_number}
        />
      </Grid>
    </Grid>
  );
};

ExcelArticlesLinking.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default ExcelArticlesLinking;