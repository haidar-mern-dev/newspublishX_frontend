import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect, CustomInput, CustomTimePicker, CustomCheckbox } from '../../../../ui';

const ChangeStoryStatus = ({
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
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="setAs"
          label="Set As"
          value={actionConfig?.setAs || ''}
          onChange={(e) => updateActionConfig('setAs', e.target.value)}
          options={[{ value: 1, label: 'news Use' }]}
          error={touched.setAs && errors.setAs}
          helperText={touched.setAs && errors.setAs}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="storyFlags"
          label="Story Flags"
          value={actionConfig?.storyFlags || ''}
          onChange={(e) => updateActionConfig('storyFlags', e.target.value)}
          options={[{ value: 1, label: 'storyFlags' }]}
          error={touched.storyFlags && errors.storyFlags}
          helperText={touched.storyFlags && errors.storyFlags}
        />
      </Grid>
      <Grid item xs={6} sx={{ mt: 7}}>
        <Box sx={{ display: 'flex', gap: '8px' }}>
          <CustomCheckbox
            size="small"
            label="Update Issue Date"
            checked={actionConfig?.updateIssueDate || false}
            onChange={(e) => updateActionConfig('updateIssueDate', e.target.checked)}
          />
          <CustomCheckbox
            size="small"
            label="Exclude Checked Out"
            name="excludeCheckedOut"
            checked={actionConfig?.excludeCheckedOut || false}
            onChange={(e) => updateActionConfig('excludeCheckedOut', e.target.checked)}
          />
        </Box>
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
          name="section"
          label="Section"
          // changed it to multiple later
          value={actionConfig?.section || ''}
          onChange={(e) => updateActionConfig('section', e.target.value)}
          options={[{ value: 1, label: 'section' }]}
          error={touched.section && errors.section}
          helperText={touched.section && errors.section}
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
              // maybe timecheckbox
              checked={actionConfig?.runAlways || false}
              onChange={(e) => updateActionConfig('runAlways', e.target.checked)}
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

ChangeStoryStatus.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default ChangeStoryStatus;