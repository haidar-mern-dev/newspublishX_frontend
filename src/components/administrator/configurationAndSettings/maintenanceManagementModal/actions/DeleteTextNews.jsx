import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { CustomSelect, CustomInput, CustomTimePicker, CustomCheckbox } from '../../../../ui';

const DeleteTextNews = ({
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
              options={[{ value: 1, label: 'Day' }]}
              error={touched.duration && errors.duration}
              helperText={touched.duration && errors.duration}
            />
          </Box>
        </div>
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="status"
          label="Status"
          value={actionConfig?.status || ''}
          onChange={(e) => updateActionConfig('status', e.target.value)}
          options={[{ value: 1, label: 'Status' }]}
          error={touched.status && errors.status}
          helperText={touched.status && errors.status}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="newsProviders"
          label="News Providers"
          // changed it to multiple later
          value={actionConfig?.newsProviders || ''}
          onChange={(e) => updateActionConfig('newsProviders', e.target.value)}
          options={[{ value: 1, label: 'Image Use' }]}
          error={touched.newsProviders && errors.newsProviders}
          helperText={touched.newsProviders && errors.newsProviders}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="newsUse"
          label="News Use"
          value={actionConfig?.newsUse || ''}
          onChange={(e) => updateActionConfig('newsUse', e.target.value)}
          options={[{ value: 1, label: 'news Use' }]}
          error={touched.newsUse && errors.newsUse}
          helperText={touched.newsUse && errors.newsUse}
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

DeleteTextNews.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default DeleteTextNews;