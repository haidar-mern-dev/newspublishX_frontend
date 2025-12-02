import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect, CustomInput, CustomTimePicker } from '../../../../ui';

const ChangeStoryLabelForCMS = ({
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
          name="articleStatusFrom"
          label="Article Status From"
          value={actionConfig?.articleStatusFrom || ''}
          onChange={(e) => updateActionConfig('articleStatusFrom', e.target.value)}
          options={[{ value: 1, label: 'articleStatusFrom 1' }]}
          error={touched.articleStatusFrom && errors.articleStatusFrom}
          helperText={touched.articleStatusFrom && errors.articleStatusFrom}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="articleStatusTo"
          label="Article Status To"
          value={actionConfig?.articleStatusTo || ''}
          onChange={(e) => updateActionConfig('articleStatusTo', e.target.value)}
          options={[{ value: 1, label: 'articleStatusTo 1' }]}
          error={touched.articleStatusTo && errors.articleStatusTo}
          helperText={touched.articleStatusTo && errors.articleStatusTo}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="storyLabelFrom"
          label="Story Label From"
          value={actionConfig?.storyLabelFrom || ''}
          onChange={(e) => updateActionConfig('storyLabelFrom', e.target.value)}
          options={[{ value: 1, label: 'storyLabelFrom 1' }]}
          error={touched.storyLabelFrom && errors.storyLabelFrom}
          helperText={touched.storyLabelFrom && errors.storyLabelFrom}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="storyLabelTo"
          label="Story Label To"
          value={actionConfig?.storyLabelTo || ''}
          onChange={(e) => updateActionConfig('storyLabelTo', e.target.value)}
          options={[{ value: 1, label: 'storyLabelTo 1' }]}
          error={touched.storyLabelTo && errors.storyLabelTo}
          helperText={touched.storyLabelTo && errors.storyLabelTo}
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
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="process_number"
          label="Process"
          value={actionConfig?.process_number || ''}
          onChange={(e) => updateActionConfig('process_number', e.target.value)}
          options={[{ value: 1, label: 'process_number' }]}
          error={touched.process_number && errors.process_number}
          helperText={touched.process_number && errors.process_number}
        />
      </Grid>
    </Grid>
  );
};

ChangeStoryLabelForCMS.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default ChangeStoryLabelForCMS;