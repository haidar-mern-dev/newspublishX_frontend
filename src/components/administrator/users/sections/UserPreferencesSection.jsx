import { Grid, Typography, Divider, Card } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomCheckbox, CustomSelect } from '../../../ui';
import { staticOptions } from '../staticDropdowns';

const UserPreferencesSection = ({
  formik,
  allowedCMSChannelsOptions,
  allowedCMSChannelsLoading,
  pagesChannelOptions,
  pagesChannelLoading,
  notificationChannelsOptions,
  notificationChannelsLoading,
}) => {
  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
      }}
      id="userPreferences"
    >
      <Typography
        variant="h6"
        className="sectionTitle"
        sx={{ marginBottom: '8px' }}
      >
        User Preferences
      </Typography>
      <Divider sx={{ margin: '12px 0px' }} />
      <Grid container spacing={8}>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Manage Story Page"
            name="manageArticlePageEnabled"
            checked={formik.values.manageArticlePageEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="manage_article_page"
            value={formik.values.manage_article_page}
            onChange={formik.handleChange}
            options={staticOptions.manageArticlePage}
            minWidth={200}
            error={
              formik.touched.manage_article_page &&
              Boolean(formik.errors.manage_article_page)
            }
            helperText={
              formik.touched.manage_article_page &&
              formik.errors.manage_article_page
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Paperless Page"
            name="paperlessPageEnabled"
            checked={formik.values.paperlessPageEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="paperless_page"
            value={formik.values.paperless_page}
            onChange={formik.handleChange}
            options={staticOptions.paperlessPage}
            minWidth={200}
            error={
              formik.touched.paperless_page &&
              Boolean(formik.errors.paperless_page)
            }
            helperText={
              formik.touched.paperless_page && formik.errors.paperless_page
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Web Publication Page"
            name="defaultWebPublicationEnabled"
            checked={formik.values.defaultWebPublicationEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="default_web_publication"
            value={formik.values.default_web_publication}
            onChange={formik.handleChange}
            options={allowedCMSChannelsOptions}
            loading={allowedCMSChannelsLoading}
            minWidth={200}
            error={
              formik.touched.default_web_publication &&
              Boolean(formik.errors.default_web_publication)
            }
            helperText={
              formik.touched.default_web_publication &&
              formik.errors.default_web_publication
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Web Page"
            name="pubPageListEnabled"
            checked={formik.values.pubPageListEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="pub_page_list"
            value={formik.values.pub_page_list}
            onChange={formik.handleChange}
            options={pagesChannelOptions}
            loading={pagesChannelLoading}
            minWidth={200}
            error={
              formik.touched.pub_page_list &&
              Boolean(formik.errors.pub_page_list)
            }
            helperText={
              formik.touched.pub_page_list && formik.errors.pub_page_list
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Choose Notification Channels"
            name="chooseNotificationChannelsEnabled"
            checked={formik.values.chooseNotificationChannelsEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="choose_notification_channels"
            value={formik.values.choose_notification_channels}
            onChange={formik.handleChange}
            options={notificationChannelsOptions}
            loading={notificationChannelsLoading}
            minWidth={200}
            error={
              formik.touched.choose_notification_channels &&
              Boolean(formik.errors.choose_notification_channels)
            }
            helperText={
              formik.touched.choose_notification_channels &&
              formik.errors.choose_notification_channels
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Show Only Flagged"
            name="show_only_flagged"
            checked={formik.values.show_only_flagged}
            onChange={formik.handleChange}
          />
        </Grid>
      </Grid>
    </Card>
  );
};

UserPreferencesSection.propTypes = {
  formik: PropTypes.object.isRequired,
  allowedCMSChannelsOptions: PropTypes.array.isRequired,
  allowedCMSChannelsLoading: PropTypes.bool.isRequired,
  pagesChannelOptions: PropTypes.array.isRequired,
  pagesChannelLoading: PropTypes.bool.isRequired,
  notificationChannelsOptions: PropTypes.array.isRequired,
  notificationChannelsLoading: PropTypes.bool.isRequired,
};

export default UserPreferencesSection;

