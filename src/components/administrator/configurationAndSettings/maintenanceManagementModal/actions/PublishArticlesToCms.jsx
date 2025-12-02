import { Box, Grid, Typography } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import {
  CustomSelect,
  CustomCheckbox,
  CustomTimePicker
} from '../../../../ui';

const PublishArticlesToCms = ({
  actionConfig,
  updateActionConfig,
  errors = {},
}) => {
  const { channels, articleStatus, imageStatus } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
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
          error={!!errors.pub_id}
          helperText={errors.pub_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={true}
          name="article_status_id"
          label="Status"
          value={actionConfig?.article_status_id || []}
          onChange={(e) => updateActionConfig('article_status_id', e.target.value)}
          options={articleStatus?.map((article) => (
            { value: article.STA_ID, label: article.STA_NAME }
          ))}
          error={!!errors.article_status_id}
          helperText={errors.article_status_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="new_article_status_id"
          label="Change Articles Status"
          value={actionConfig?.article_status_id || ''}
          onChange={(e) => updateActionConfig('new_article_status_id', e.target.value)}
          options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
          error={errors.new_article_status_id}
          helperText={errors.new_article_status_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={true}
          name="image_status_id"
          label="Image Status"
          value={actionConfig?.image_status_id || []}
          onChange={(e) => updateActionConfig('image_status_id', e.target.value)}
          options={imageStatus?.map((imageStatus) => (
            {
              value: imageStatus.IMG_STA_ID,
              label: imageStatus.IMG_STA_NAME
            }
          ))}
          error={errors.image_status_id}
          helperText={errors.image_status_id}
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
          error={errors.new_image_status_id}
          helperText={errors.new_image_status_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="site_type"
          label="Site Type"
          value={actionConfig?.site_type || ''}
          onChange={(e) => updateActionConfig('site_type', e.target.value)}
          options={[{ value: 'live', label: 'Live' }, { value: 'staging', label: 'Staging' }]}
          error={errors.site_type}
          helperText={errors.site_type}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="api"
          label="API"
          value={actionConfig?.api || ''}
          onChange={(e) => updateActionConfig('api', e.target.value)}
          options={[{ value: 1, label: 'api 1' }]}
          error={errors.api}
          helperText={errors.api}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="new_article_status_error_id"
          label="Change Story Status On Error"
          value={actionConfig?.new_article_status_error_id || ''}
          onChange={(e) => updateActionConfig('new_article_status_error_id', e.target.value)}
          options={articleStatus?.map((article) =>
            ({ value: article.STA_ID, label: article.STA_NAME }))}
          error={errors.new_article_status_error_id}
          helperText={errors.new_article_status_error_id}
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
              error={!!errors.run_at}
              helperText={errors.run_at}
            />
          </Box>
          <Box sx={{ marginLeft: '8px', marginTop: '28px', width: '40%' }}>
            <CustomCheckbox
              disableRipple
              size="small"
              label="Run Always"
              name="run_always"
              checked={actionConfig?.run_always || false}
              onChange={(e) => updateActionConfig('run_always', e.target.checked)}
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
              error={errors.process_number}
              helperText={errors.process_number}
            />
          </Box>
        </div>
      </Grid>
      <Typography variant="h6" sx={{ ml: 2 }} >
        VOD Related
      </Typography>
      <Grid item xs={12}>
        <Grid item xs={12}>
          <div style={{ display: 'flex', gap: '2px' }}>
            <Box sx={{ width: '80%' }}>
              <CustomSelect
                isMultiple={false}
                name="vod_article_status"
                label="VOD Article Status"
                value={actionConfig?.vod_article_status || ''}
                onChange={(e) => updateActionConfig('vod_article_status', e.target.value)}
                options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
                error={errors.vod_article_status}
                helperText={errors.vod_article_status}
              />
            </Box>
            <Box sx={{ width: '80%' }}>
              <CustomSelect
                isMultiple={false}
                name="vod_image_status"
                label="VOD Image Status"
                value={actionConfig?.vod_image_status || ''}
                onChange={(e) => updateActionConfig('vod_image_status', e.target.value)}
                options={imageStatus?.map((imageStatus) => (
                  {
                    value: imageStatus.IMG_STA_ID,
                    label: imageStatus.IMG_STA_NAME
                  }
                ))}
                error={errors.vod_image_status}
                helperText={errors.vod_image_status}
              />
            </Box>
            <Box sx={{ marginLeft: '8px', marginTop: '28px', width: '40%' }}>
              <CustomCheckbox
                disableRipple
                size="small"
                label="Publish on Time"
                name="publish_on_time"
                checked={actionConfig?.publish_on_time || false}
                onChange={(e) => updateActionConfig('publish_on_time', e.target.checked)}
              />
            </Box>
          </div>
        </Grid>
      </Grid>
    </Grid>
  );
};

PublishArticlesToCms.propTypes = {
  actionConfig: PropTypes.object.isRequired,
  updateActionConfig: PropTypes.func.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
};

export default PublishArticlesToCms;