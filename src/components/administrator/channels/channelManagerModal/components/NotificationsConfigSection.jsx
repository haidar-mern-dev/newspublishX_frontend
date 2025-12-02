import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomInput } from '../../../../ui';
import FormSection from './FormSection';

const NotificationsConfigSection = ({ formik }) => {
  return (
    <FormSection id="notificationsConfig" title="Notifications Configs">
      <Grid item xs={6}>
        <CustomInput
          label="Headline"
          id="push_notification_title"
          name="push_notification_title"
          value={formik.values.push_notification_title}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.push_notification_title && Boolean(formik.errors.push_notification_title)}
          helperText={formik.touched.push_notification_title && formik.errors.push_notification_title}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label="Sender Name"
          id="email_notification_from_name"
          name="email_notification_from_name"
          value={formik.values.email_notification_from_name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email_notification_from_name && Boolean(formik.errors.email_notification_from_name)}
          helperText={formik.touched.email_notification_from_name && formik.errors.email_notification_from_name}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label="Sender Email"
          id="email_notification_from_email"
          name="email_notification_from_email"
          value={formik.values.email_notification_from_email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email_notification_from_email && Boolean(formik.errors.email_notification_from_email)}
          helperText={formik.touched.email_notification_from_email && formik.errors.email_notification_from_email}
        />
      </Grid>
    </FormSection>
  );
};

NotificationsConfigSection.propTypes = {
  formik: PropTypes.object.isRequired,
};

export default NotificationsConfigSection; 