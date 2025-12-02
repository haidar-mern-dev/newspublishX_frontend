import { Box, Grid, Typography } from '@mui/material';
import PropTypes from "prop-types";
import { CustomSelect, CustomInput, CustomTimePicker } from '../../../../ui';

const SynchronizePPIMagazineData = ({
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
      <Grid item xs={6}>
        <CustomInput
          label='XML file name contain'
          name='xmlFileNameContain'
          value={actionConfig?.xmlFileNameContain || ''}
          onChange={(e) => updateActionConfig('xmlFileNameContain', e.target.value)}
          error={touched.xmlFileNameContain && errors.xmlFileNameContain}
          helperText={touched.xmlFileNameContain && errors.xmlFileNameContain}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label="Ads Base Source"
          name="adsBaseSource"
          value={actionConfig?.adsBaseSource || ''}
          onChange={(e) => updateActionConfig('adsBaseSource', e.target.value)}
          error={touched.adsBaseSource && errors.adsBaseSource}
          helperText={touched.adsBaseSource && errors.adsBaseSource}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label='Publication Reference Starts With'
          name='publicationReferenceStartsWith'
          value={actionConfig?.publicationReferenceStartsWith || ''}
          onChange={(e) => updateActionConfig('publicationReferenceStartsWith', e.target.value)}
          error={touched.publicationReferenceStartsWith && errors.publicationReferenceStartsWith}
          helperText={touched.publicationReferenceStartsWith && errors.publicationReferenceStartsWith}
        />
      </Grid>
      <Grid item xs={12}>
        <Typography variant="subtitle1" sx={{ mt: -2 }}>
          PPI Reply Parameters
        </Typography>
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Accept reply for pages with status"
          name="acceptReplyForPagesWithStatus"
          value={actionConfig?.acceptReplyForPagesWithStatus || ''}
          onChange={(e) => updateActionConfig('acceptReplyForPagesWithStatus', e.target.value)}
          error={touched.acceptReplyForPagesWithStatus && errors.acceptReplyForPagesWithStatus}
          helperText={touched.acceptReplyForPagesWithStatus && errors.acceptReplyForPagesWithStatus}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="On Success, Change Page Status To"
          name="onSuccessChangePageStatusTo"
          value={actionConfig?.onSuccessChangePageStatusTo || ''}
          onChange={(e) => updateActionConfig('onSuccessChangePageStatusTo', e.target.value)}
          error={touched.onSuccessChangePageStatusTo && errors.onSuccessChangePageStatusTo}
          helperText={touched.onSuccessChangePageStatusTo && errors.onSuccessChangePageStatusTo}
        />
      </Grid>
    </Grid>
  );
};

SynchronizePPIMagazineData.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default SynchronizePPIMagazineData;