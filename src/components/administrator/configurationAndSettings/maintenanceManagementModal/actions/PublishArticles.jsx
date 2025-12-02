import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { CustomSelect, CustomInput, CustomTimePicker, CustomCheckbox } from '../../../../ui';

const PublishArticles = ({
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
          name="Status"
          label="Status"
          value={actionConfig?.Status || ''}
          onChange={(e) => updateActionConfig('Status', e.target.value)}
          options={[{ value: 1, label: 'Status' }]}
          error={touched.Status && errors.Status}
          helperText={touched.Status && errors.Status}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="publish"
          label="Publish"
          value={actionConfig?.publish || ''}
          onChange={(e) => updateActionConfig('publish', e.target.value)}
          options={[{ value: 1, label: 'publish 1' }]}
          error={touched.publish && errors.publish}
          helperText={touched.publish && errors.publish}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="imageWidth"
          label="Image Width"
          value={actionConfig?.imageWidth || ''}
          onChange={(e) => updateActionConfig('imageWidth', e.target.value)}
          options={[{ value: 1, label: 'image Width 1' }]}
          error={touched.imageWidth && errors.imageWidth}
          helperText={touched.imageWidth && errors.imageWidth}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="changeStoryStatus"
          label="Change Story Status"
          value={actionConfig?.changeStoryStatus || ''}
          onChange={(e) => updateActionConfig('changeStoryStatus', e.target.value)}
          options={[{ value: 1, label: 'image Width 1' }]}
          error={touched.changeStoryStatus && errors.changeStoryStatus}
          helperText={touched.changeStoryStatus && errors.changeStoryStatus}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="imageType"
          label="Image Type"
          value={actionConfig?.imageType || ''}
          onChange={(e) => updateActionConfig('imageType', e.target.value)}
          options={[{ value: 1, label: 'image Width 1' }]}
          error={touched.imageType && errors.imageType}
          helperText={touched.imageType && errors.imageType}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="archiveFolder"
          label="Archive Folder"
          value={actionConfig?.archiveFolder || ''}
          onChange={(e) => updateActionConfig('archiveFolder', e.target.value)}
          options={[{ value: 1, label: 'image Width 1' }]}
          error={touched.archiveFolder && errors.archiveFolder}
          helperText={touched.archiveFolder && errors.archiveFolder}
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
              name="timeCheckbox"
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

PublishArticles.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default PublishArticles;