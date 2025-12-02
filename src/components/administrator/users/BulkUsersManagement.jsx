import { Grid, Typography, Divider, Card, Box } from '@mui/material';
import { useFormik } from 'formik';
import Header from '../../common/Header';
import { CustomButton, CustomSelect } from '../../ui';
import QuickNavigation from '../../ui/CustomQuickNavigation';
import {
  BREADCRUMBS,
  NAV_ITEMS,
} from './bulkUsersManagement.constants';
import {
  handleBulkUserSubmit,
  handleReviewClick,
} from './bulkUsersManagement.utils';
import {
  INITIAL_VALUES,
  validationSchema,
} from './bulkUsersManagement.validation';
import GeneralInformationSection from './sections/GeneralInformationSection';
import PersonalizedSettingsSection from './sections/PersonalizedSettingsSection';
import UserPreferencesSection from './sections/UserPreferencesSection';
import UserSettingsSection from './sections/UserSettingsSection';
import { useBulkUsersManagementData } from './useBulkUsersManagementData';

const BulkUsersManagement = () => {
  const formik = useFormik({
    initialValues: INITIAL_VALUES,
    validationSchema: validationSchema,
    onSubmit: handleBulkUserSubmit,
  });

  // Use custom hook to fetch and manage all dropdown data
  const {
    roleOptions,
    rolesLoading,
    usersOptions,
    usersLoading,
    languageOptions,
    languageLoading,
    channelOptions,
    channelLoading,
    sectionOptions,
    sectionLoading,
    storyStatusOptions,
    storyStatusLoading,
    storyFlagsOptions,
    storyFlagsLoading,
    imageStatusOptions,
    imageStatusLoading,
    pageStatusOptions,
    pageStatusLoading,
    homePageOptions,
    homePageLoading,
    permissionOptions,
    permissionLoading,
    addHostOptions,
    addHostLoading,
    numberOfPagesOptions,
    numberOfPagesLoading,
    allowedFiltersOptions,
    allowedFiltersLoading,
    allowedCMSChannelsOptions,
    allowedCMSChannelsLoading,
    pagesChannelOptions,
    pagesChannelLoading,
    notificationChannelsOptions,
    notificationChannelsLoading,
  } = useBulkUsersManagementData(formik.values);

  return (
    <>
      <Header title="Bulk Users Management" breadcrumbs={BREADCRUMBS} />
      <form onSubmit={formik.handleSubmit}>
        <Card
          sx={{
            background: 'white',
            padding: '12px 20px',
            marginBottom: '16px',
          }}
          id="SelectUser"
        >
          <Grid container spacing={8}>
            <Grid item xs={4}>
              <CustomSelect
                isMultiple={true}
                name="roles"
                label="Roles"
                value={formik.values.roles}
                onChange={formik.handleChange}
                options={roleOptions}
                loading={rolesLoading}
                minWidth={200}
                error={formik.touched.roles && formik.errors.roles}
                helperText={formik.touched.roles && formik.errors.roles}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomSelect
                isMultiple={true}
                name="user_ids"
                label="Users"
                value={formik.values.user_ids}
                onChange={formik.handleChange}
                options={usersOptions}
                loading={usersLoading}
                minWidth={200}
                isCustomEmptyMessage={formik.values.roles.length > 0 ? false : true}
                customEmptyMessage={'Please select at least one role'}
                error={formik.touched.user_ids && formik.errors.user_ids}
                helperText={formik.touched.user_ids && formik.errors.user_ids}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomButton
                variant="outlined"
                color="primary"
                sx={{ marginTop: '27px' }}
                onClick={() => handleReviewClick(formik)}
                type="button"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? 'Reviewing...' : 'Review'}
              </CustomButton>
            </Grid>
          </Grid>
          <Divider sx={{ margin: '16px 0px' }} />
          <Grid item xs={12}>
            Choose the bulk action(s) you wish to perform on the selected
            user(s).
          </Grid>
          {formik.errors && typeof formik.errors === 'string' && (
            <Grid item xs={12}>
              <Typography sx={{ color: 'error.main', fontSize: '0.875rem', marginTop: '8px' }}>
                {formik.errors}
              </Typography>
            </Grid>
          )}
        </Card>

        <Grid container spacing={8}>
          <Grid item xs={4}>
            <QuickNavigation title="Quick Navigation" items={NAV_ITEMS} />
          </Grid>
          <Grid item xs={8}>
            <Box
              sx={{ position: 'relative', height: '80vh', overflowY: 'auto' }}
            >
              <Box sx={{ overflowY: 'auto' }}>
                {/* General Information */}
                <GeneralInformationSection
                  formik={formik}
                  languageOptions={languageOptions}
                  languageLoading={languageLoading}
                />

                {/* User Settings */}
                <UserSettingsSection
                  formik={formik}
                  channelOptions={channelOptions}
                  channelLoading={channelLoading}
                  sectionOptions={sectionOptions}
                  sectionLoading={sectionLoading}
                  storyStatusOptions={storyStatusOptions}
                  storyStatusLoading={storyStatusLoading}
                  storyFlagsOptions={storyFlagsOptions}
                  storyFlagsLoading={storyFlagsLoading}
                  imageStatusOptions={imageStatusOptions}
                  imageStatusLoading={imageStatusLoading}
                  pageStatusOptions={pageStatusOptions}
                  pageStatusLoading={pageStatusLoading}
                  homePageOptions={homePageOptions}
                  homePageLoading={homePageLoading}
                  permissionOptions={permissionOptions}
                  permissionLoading={permissionLoading}
                  addHostOptions={addHostOptions}
                  addHostLoading={addHostLoading}
                  numberOfPagesOptions={numberOfPagesOptions}
                  numberOfPagesLoading={numberOfPagesLoading}
                  allowedFiltersOptions={allowedFiltersOptions}
                  allowedFiltersLoading={allowedFiltersLoading}
                />

                {/* Personalized Settings */}
                <PersonalizedSettingsSection formik={formik} />

                {/* User Preferences */}
                <UserPreferencesSection
                  formik={formik}
                  allowedCMSChannelsOptions={allowedCMSChannelsOptions}
                  allowedCMSChannelsLoading={allowedCMSChannelsLoading}
                  pagesChannelOptions={pagesChannelOptions}
                  pagesChannelLoading={pagesChannelLoading}
                  notificationChannelsOptions={notificationChannelsOptions}
                  notificationChannelsLoading={notificationChannelsLoading}
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </form>
    </>
  );
};

export default BulkUsersManagement;
