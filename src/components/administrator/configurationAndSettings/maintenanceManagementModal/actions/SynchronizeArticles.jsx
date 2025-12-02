import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect, CustomInput, CustomTimePicker, CustomCheckbox, CustomDatePicker } from '../../../../ui';

const SynchronizeArticles = ({
  actionConfig,
  updateActionConfig,
  errors = {},
  touched = {}
}) => {
  const { imageStatus } = useSelector((state) => state.dropdown.dropdownData);
  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="date"
          label="Date"
          value={actionConfig?.date || ''}
          onChange={(e) => updateActionConfig('date', e.target.value)}
          options={[{ value: 1, label: 'date' }]}
          error={touched.date && errors.date}
          helperText={touched.date && errors.date}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomDatePicker
          label="Current Issue"
          name="currentIssue"
          value={actionConfig?.currentIssue || null}
          onChange={(value) => updateActionConfig('currentIssue', value)}
          error={touched.currentIssue && errors.currentIssue}
          helperText={touched.currentIssue && errors.currentIssue}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="pub_id"
          label="Channel"
          value={actionConfig?.pub_id || ''}
          onChange={(e) => updateActionConfig('pub_id', e.target.value)}
          options={[{ value: 1, label: 'Channel 1' }]}
          error={touched.pub_id && errors.pub_id}
          helperText={touched.pub_id && errors.pub_id}
        />
      </Grid>
      <Grid item xs={6} sx={{ mt: 7 }}>
        <CustomCheckbox
          disableRipple
          size="small"
          name={"manualRun"}
          label="Manual Run"
          checked={actionConfig?.manualRun || false}
          onChange={(e) => updateActionConfig('manualRun', e.target.checked)}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="changeStoryStatus"
          label="Change Story Status"
          value={actionConfig?.changeStoryStatus || ''}
          onChange={(e) => updateActionConfig('changeStoryStatus', e.target.value)}
          options={[{ value: 1, label: 'Change Status' }]}
          error={touched.changeStoryStatus && errors.changeStoryStatus}
          helperText={touched.changeStoryStatus && errors.changeStoryStatus}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="new_image_status_id"
          label="Change Image Status"
          value={actionConfig?.new_image_status_id || ''}
          onChange={(e) => updateActionConfig('new_image_status_id', e.target.value)}
           options={imageStatus?.map((imageStatus) => (
            {
              value: imageStatus.IMG_STA_ID,
              label: imageStatus.IMG_STA_NAME
            }
          ))}
          error={touched.new_image_status_id && errors.new_image_status_id}
          helperText={touched.new_image_status_id && errors.new_image_status_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="changePageStatus"
          label="Change Page  Status"
          value={actionConfig?.changePageStatus || ''}
          onChange={(e) => updateActionConfig('changePageStatus', e.target.value)}
          options={[{ value: 1, label: 'Change page Status' }]}
          error={touched.changePageStatus && errors.changePageStatus}
          helperText={touched.changePageStatus && errors.changePageStatus}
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
          label="Start"
          name="start"
          value={actionConfig?.start || null}
          onChange={(value) => updateActionConfig('start', value)}
          error={touched.start && errors.start}
          helperText={touched.start && errors.start}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomTimePicker
          label="End"
          name="end"
          value={actionConfig?.end || null}
          onChange={(value) => updateActionConfig('end', value)}
          error={touched.end && errors.end}
          helperText={touched.end && errors.end}
        />
        
      </Grid>
      <Grid item xs={6}>
        <CustomCheckbox
          disableRipple
          label={"Update Page Number"}
          name="updatePageNumber"
          checked={actionConfig?.updatePageNumber || false}
          onChange={(e) => updateActionConfig('updatePageNumber', e.target.checked)}
        />
        <CustomCheckbox
          disableRipple
          label={"Update Issue  Number"}
          name="updateIssueNumber"
          checked={actionConfig?.updateIssueNumber || false}
          onChange={(e) => updateActionConfig('updateIssueNumber', e.target.checked)}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomCheckbox
          label={"Update Channel/Section"}
          name="updateChannelSection"
          checked={actionConfig?.updateChannelSection || false}
          onChange={(e) => updateActionConfig('updateChannelSection', e.target.checked)}
        />
        <CustomCheckbox
          disableRipple
          label={"Forbid Unlink Images Not Published"}
          name="forbidUnlinkImagesNotPublished"
          checked={actionConfig?.forbidUnlinkImagesNotPublished || false}
          onChange={(e) => updateActionConfig('forbidUnlinkImagesNotPublished', e.target.checked)}
        />
        <CustomCheckbox
          disableRipple
          label={"Forbid Update Story Text"}
          name="forbidUpdateStoryText"
          checked={actionConfig?.forbidUpdateStoryText || false}
          onChange={(e) => updateActionConfig('forbidUpdateStoryText', e.target.checked)}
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

SynchronizeArticles.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default SynchronizeArticles;