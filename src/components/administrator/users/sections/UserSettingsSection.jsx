import { Grid, Typography, Divider, Card } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomCheckbox, CustomInput, CustomSelect } from '../../../ui';
import { staticOptions } from '../staticDropdowns';

const UserSettingsSection = ({
  formik,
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
}) => {
  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
      }}
      id="userSetting"
    >
      <Typography
        variant="h6"
        className="sectionTitle"
        sx={{ marginBottom: '8px' }}
      >
        User Settings
      </Typography>
      <Divider sx={{ margin: '12px 0px' }} />
      <Grid container spacing={8}>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Channel"
            name="publicationEnabled"
            checked={formik.values.publicationEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="publication_id"
            value={formik.values.publication_id}
            onChange={formik.handleChange}
            options={channelOptions}
            loading={channelLoading}
            minWidth={200}
            error={
              formik.touched.publication_id && formik.errors.publication_id
            }
            helperText={
              formik.touched.publication_id && formik.errors.publication_id
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Section"
            name="sectionEnabled"
            checked={formik.values.sectionEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="section_id"
            value={formik.values.section_id}
            onChange={formik.handleChange}
            options={sectionOptions}
            loading={sectionLoading}
            minWidth={200}
            error={formik.touched.section_id && formik.errors.section_id}
            helperText={formik.touched.section_id && formik.errors.section_id}
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="User Default Story Status"
            name="articleStatusEnabled"
            checked={formik.values.articleStatusEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="article_status_id"
            isMultiple={false}
            value={formik.values.article_status_id}
            required={false}
            onChange={formik.handleChange}
            options={storyStatusOptions}
            loading={storyStatusLoading}
            minWidth={200}
            error={
              formik.touched.article_status_id &&
              Boolean(formik.errors.article_status_id)
            }
            helperText={
              formik.touched.article_status_id && formik.errors.article_status_id
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Story Flag"
            name="articleFlagEnabled"
            checked={formik.values.articleFlagEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="article_flag_id"
            isMultiple={false}
            value={formik.values.article_flag_id}
            required={false}
            onChange={formik.handleChange}
            options={storyFlagsOptions}
            loading={storyFlagsLoading}
            minWidth={200}
            error={
              formik.touched.article_flag_id &&
              Boolean(formik.errors.article_flag_id)
            }
            helperText={
              formik.touched.article_flag_id && formik.errors.article_flag_id
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Img Status"
            name="imageStatusEnabled"
            checked={formik.values.imageStatusEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="image_status_id"
            isMultiple={false}
            value={formik.values.image_status_id}
            required={false}
            onChange={formik.handleChange}
            options={imageStatusOptions}
            loading={imageStatusLoading}
            minWidth={200}
            error={
              formik.touched.image_status_id &&
              Boolean(formik.errors.image_status_id)
            }
            helperText={
              formik.touched.image_status_id && formik.errors.image_status_id
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="User Default Page Status"
            name="pageStatusEnabled"
            checked={formik.values.pageStatusEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="page_status_id"
            isMultiple={false}
            value={formik.values.page_status_id}
            required={false}
            onChange={formik.handleChange}
            options={pageStatusOptions}
            loading={pageStatusLoading}
            minWidth={200}
            error={
              formik.touched.page_status_id &&
              Boolean(formik.errors.page_status_id)
            }
            helperText={
              formik.touched.page_status_id && formik.errors.page_status_id
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Home Page"
            name="homePageEnabled"
            checked={formik.values.homePageEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="home_page"
            value={formik.values.home_page}
            onChange={formik.handleChange}
            options={homePageOptions}
            loading={homePageLoading}
            minWidth={200}
            error={
              formik.touched.home_page && Boolean(formik.errors.home_page)
            }
            helperText={formik.touched.home_page && formik.errors.home_page}
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Production View"
            name="productionViewEnabled"
            checked={formik.values.productionViewEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="production_view"
            value={formik.values.production_view}
            onChange={formik.handleChange}
            options={staticOptions.productionView}
            minWidth={200}
            error={
              formik.touched.production_view &&
              Boolean(formik.errors.production_view)
            }
            helperText={
              formik.touched.production_view && formik.errors.production_view
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="PM Default View"
            name="pmDefaultViewEnabled"
            checked={formik.values.pmDefaultViewEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="pm_default_view"
            isMultiple={false}
            value={formik.values.pm_default_view}
            required={false}
            onChange={formik.handleChange}
            options={permissionOptions}
            loading={permissionLoading}
            minWidth={200}
            error={
              formik.touched.pm_default_view &&
              Boolean(formik.errors.pm_default_view)
            }
            helperText={
              formik.touched.pm_default_view && formik.errors.pm_default_view
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Main Page Default View"
            name="mainPageDefaultViewEnabled"
            checked={formik.values.mainPageDefaultViewEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="main_page_default_view"
            isMultiple={false}
            value={formik.values.main_page_default_view}
            onChange={formik.handleChange}
            options={staticOptions.mainPageDefaultView}
            minWidth={200}
            error={
              formik.touched.main_page_default_view &&
              Boolean(formik.errors.main_page_default_view)
            }
            helperText={
              formik.touched.main_page_default_view &&
              formik.errors.main_page_default_view
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Mobile Default Page"
            name="ipadDefaultPageEnabled"
            checked={formik.values.ipadDefaultPageEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="ipad_default_page"
            isMultiple={false}
            value={formik.values.ipad_default_page}
            required={false}
            onChange={formik.handleChange}
            options={staticOptions.ipadDefaultPage}
            minWidth={200}
            error={
              formik.touched.ipad_default_page &&
              Boolean(formik.errors.ipad_default_page)
            }
            helperText={
              formik.touched.ipad_default_page && formik.errors.ipad_default_page
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Track Ads Default View"
            name="trackAdsDefaultViewEnabled"
            checked={formik.values.trackAdsDefaultViewEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="track_ads_default_view"
            isMultiple={false}
            value={formik.values.track_ads_default_view}
            required={false}
            onChange={formik.handleChange}
            options={staticOptions.trackAdsDefaultView}
            minWidth={200}
            error={
              formik.touched.track_ads_default_view &&
              Boolean(formik.errors.track_ads_default_view)
            }
            helperText={
              formik.touched.track_ads_default_view &&
              formik.errors.track_ads_default_view
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="User Default Search Criteria"
            name="userDefaultSearchCriteriaEnabled"
            checked={formik.values.userDefaultSearchCriteriaEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="user_default_search_criteria"
            isMultiple={false}
            value={formik.values.user_default_search_criteria}
            required={false}
            onChange={formik.handleChange}
            options={staticOptions.userDefaultSearchCriteria}
            minWidth={200}
            error={
              formik.touched.user_default_search_criteria &&
              Boolean(formik.errors.user_default_search_criteria)
            }
            helperText={
              formik.touched.user_default_search_criteria &&
              formik.errors.user_default_search_criteria
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Active Directory Host"
            name="adHostEnabled"
            checked={formik.values.adHostEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="ad_host_id"
            isMultiple={false}
            value={formik.values.ad_host_id}
            onChange={formik.handleChange}
            options={addHostOptions}
            loading={addHostLoading}
            minWidth={200}
            error={
              formik.touched.ad_host_id && Boolean(formik.errors.ad_host_id)
            }
            helperText={formik.touched.ad_host_id && formik.errors.ad_host_id}
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Search In"
            name="defaultArticleTypeSearchEnabled"
            checked={formik.values.defaultArticleTypeSearchEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="default_article_type_search"
            isMultiple={false}
            value={formik.values.default_article_type_search}
            onChange={formik.handleChange}
            options={staticOptions.defaultArticleTypeSearch}
            minWidth={200}
            error={
              formik.touched.default_article_type_search &&
              Boolean(formik.errors.default_article_type_search)
            }
            helperText={
              formik.touched.default_article_type_search &&
              formik.errors.default_article_type_search
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="User Shortcuts"
            name="userShortcutsEnabled"
            checked={formik.values.userShortcutsEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="user_shortcuts"
            isMultiple={false}
            value={formik.values.user_shortcuts}
            onChange={formik.handleChange}
            options={staticOptions.userShortcuts}
            minWidth={200}
            error={
              formik.touched.user_shortcuts &&
              Boolean(formik.errors.user_shortcuts)
            }
            helperText={
              formik.touched.user_shortcuts && formik.errors.user_shortcuts
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Story Page"
            name="defaultArticlePageEnabled"
            checked={formik.values.defaultArticlePageEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="default_article_page"
            isMultiple={false}
            value={formik.values.default_article_page}
            onChange={formik.handleChange}
            options={staticOptions.defaultArticlePage}
            minWidth={200}
            error={
              formik.touched.default_article_page &&
              Boolean(formik.errors.default_article_page)
            }
            helperText={
              formik.touched.default_article_page &&
              formik.errors.default_article_page
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Publish Window Sort"
            name="pwSortEnabled"
            checked={formik.values.pwSortEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="pw_sort"
            isMultiple={false}
            value={formik.values.pw_sort}
            onChange={formik.handleChange}
            options={staticOptions.pwSort}
            minWidth={200}
            error={formik.touched.pw_sort && Boolean(formik.errors.pw_sort)}
            helperText={formik.touched.pw_sort && formik.errors.pw_sort}
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Page"
            name="defaultPageEnabled"
            checked={formik.values.defaultPageEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="default_page"
            isMultiple={false}
            value={formik.values.default_page}
            onChange={formik.handleChange}
            options={numberOfPagesOptions}
            loading={numberOfPagesLoading}
            minWidth={200}
            error={
              formik.touched.default_page && Boolean(formik.errors.default_page)
            }
            helperText={formik.touched.default_page && formik.errors.default_page}
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Default Article Filter"
            name="defaultFilterViewEnabled"
            checked={formik.values.defaultFilterViewEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="default_filter_view"
            isMultiple={false}
            value={formik.values.default_filter_view}
            onChange={formik.handleChange}
            options={allowedFiltersOptions}
            loading={allowedFiltersLoading}
            minWidth={200}
            error={
              formik.touched.default_filter_view &&
              Boolean(formik.errors.default_filter_view)
            }
            helperText={
              formik.touched.default_filter_view &&
              formik.errors.default_filter_view
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Story Left Panel Display Limit"
            name="articleLeftPanelDisplayLimitEnabled"
            checked={formik.values.articleLeftPanelDisplayLimitEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomInput
            name="article_left_panel_display_limit"
            type="number"
            value={formik.values.article_left_panel_display_limit}
            onChange={formik.handleChange}
            error={
              formik.touched.article_left_panel_display_limit &&
              Boolean(formik.errors.article_left_panel_display_limit)
            }
            helperText={
              formik.touched.article_left_panel_display_limit &&
              formik.errors.article_left_panel_display_limit
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Enable Alert New Page"
            name="enable_alert_new_page"
            checked={formik.values.enable_alert_new_page}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Search Inside Filter"
            name="search_inside_filter"
            checked={formik.values.search_inside_filter}
            onChange={formik.handleChange}
          />
        </Grid>
      </Grid>
    </Card>
  );
};

UserSettingsSection.propTypes = {
  formik: PropTypes.object.isRequired,
  channelOptions: PropTypes.array.isRequired,
  channelLoading: PropTypes.bool.isRequired,
  sectionOptions: PropTypes.array.isRequired,
  sectionLoading: PropTypes.bool.isRequired,
  storyStatusOptions: PropTypes.array.isRequired,
  storyStatusLoading: PropTypes.bool.isRequired,
  storyFlagsOptions: PropTypes.array.isRequired,
  storyFlagsLoading: PropTypes.bool.isRequired,
  imageStatusOptions: PropTypes.array.isRequired,
  imageStatusLoading: PropTypes.bool.isRequired,
  pageStatusOptions: PropTypes.array.isRequired,
  pageStatusLoading: PropTypes.bool.isRequired,
  homePageOptions: PropTypes.array.isRequired,
  homePageLoading: PropTypes.bool.isRequired,
  permissionOptions: PropTypes.array.isRequired,
  permissionLoading: PropTypes.bool.isRequired,
  addHostOptions: PropTypes.array.isRequired,
  addHostLoading: PropTypes.bool.isRequired,
  numberOfPagesOptions: PropTypes.array.isRequired,
  numberOfPagesLoading: PropTypes.bool.isRequired,
  allowedFiltersOptions: PropTypes.array.isRequired,
  allowedFiltersLoading: PropTypes.bool.isRequired,
};

export default UserSettingsSection;

