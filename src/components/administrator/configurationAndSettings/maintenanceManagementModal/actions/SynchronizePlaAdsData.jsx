import { Box, Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect, CustomInput, CustomTimePicker, CustomCheckbox } from '../../../../ui';

const SynchronizePlaAdsData = ({
  actionConfig,
  updateActionConfig,
  errors = {},
  touched = {}
}) => {
   const { channels } = useSelector((state) => state.dropdown.dropdownData);
  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <CustomInput
          label="Read files from"
          id="readFilesFrom"
          name="readFilesFrom"
          type='text'
          value={actionConfig?.readFilesFrom || ''}
          onChange={(e) => updateActionConfig('readFilesFrom', e.target.value)}
          error={touched.readFilesFrom && errors.readFilesFrom}
          helperText={touched.readFilesFrom && errors.readFilesFrom}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label="Ads Base Source"
          id="adsBaseSource"
          name="adsBaseSource"
          type='text'
          value={actionConfig?.adsBaseSource || ''}
          onChange={(e) => updateActionConfig('adsBaseSource', e.target.value)}
          error={touched.adsBaseSource && errors.adsBaseSource}
          helperText={touched.adsBaseSource && errors.adsBaseSource}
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
          label="Publication Reference Field"
          id="publicationReferenceField"
          name="publicationReferenceField"
          type='text'
          value={actionConfig?.publicationReferenceField || ''}
          onChange={(e) => updateActionConfig('publicationReferenceField', e.target.value)}
          error={touched.publicationReferenceField && errors.publicationReferenceField}
          helperText={touched.publicationReferenceField && errors.publicationReferenceField}
        />
      </Grid>
      <Grid item xs={6} sx={{ mt: 7}}>
        <CustomCheckbox
          label="Add Page Margins"
          name="addPageMargins"
          checked={actionConfig?.addPageMargins || false}
          onChange={(e) => updateActionConfig('addPageMargins', e.target.checked)}
          error={touched.addPageMargins && errors.addPageMargins}
          helperText={touched.addPageMargins && errors.addPageMargins}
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

SynchronizePlaAdsData.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default SynchronizePlaAdsData;