import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Divider,
  Grid,
} from "@mui/material";
import { ChevronUp } from "lucide-react";
import PropTypes from 'prop-types';
import { memo, useEffect, useRef } from 'react';
import { CustomCheckbox, CustomInput, CustomSelect } from "../../../components/ui";
import useProfileApi from '../../../hooks/useProfileApi';

const UserSettings = memo(({ 
  formik, 
  expanded, 
  handleAccordionToggle, 
  style,
  channels,
  sections,
  subSections,
  articleStatus,
  articlesFlag,
  filters,
  newsFilters,
  allowedHomePageList,
  adHosts,
  allowedMediaStatuses,
  pageStatuses,
  dropdowns
}) => {
  const { 
    fetchChannels, 
    fetchSections,
    fetchArticleStatus,
    fetchArticleFlags,
    fetchFilters,
    fetchNewsFilters,
    fetchAllowedHomePageList,
    fetchAdHosts,
    fetchAllowedMediaStatuses,
    fetchPageStatuses,
    fetchSubSections
  } = useProfileApi();
  
  const hasLoadedRef = useRef(false);
  
  useEffect(() => {
    if (expanded === 'userSetting' && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      
      if (channels?.length === 0) fetchChannels();
      if (sections?.length === 0) fetchSections();
      if (articleStatus?.length === 0) fetchArticleStatus();

      const timer = setTimeout(() => {
        if (articlesFlag?.length === 0) fetchArticleFlags();
        if (allowedHomePageList?.length === 0) fetchAllowedHomePageList();
        if (allowedMediaStatuses?.length === 0) fetchAllowedMediaStatuses();
        if (pageStatuses?.length === 0) fetchPageStatuses();
      }, 100);

      // Fetch least critical data with more delay
      const timer2 = setTimeout(() => {
        if (filters?.length === 0) fetchFilters();
        if (newsFilters?.length === 0) fetchNewsFilters();
        if (adHosts?.length === 0) fetchAdHosts();
      }, 300);

      return () => {
        clearTimeout(timer);
        clearTimeout(timer2);
      };
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  const prevSectionIdRef = useRef(null);
  
  useEffect(() => {
    const currentSectionId = formik?.values?.default_section_id?.value;
    
    if (currentSectionId && currentSectionId !== prevSectionIdRef.current) {
      fetchSubSections(currentSectionId);
      prevSectionIdRef.current = currentSectionId;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik?.values?.default_section_id?.value]);

  return (
    <Accordion
      onChange={handleAccordionToggle("userSetting")}
      expanded={expanded === 'userSetting'}
      sx={{
        border: 'none',
        boxShadow: 'none',
        '&::before': { display: 'none' },
        '&::after': { display: 'none' }
      }}
    >
      <AccordionSummary
        expandIcon={<ChevronUp />}
        id="panel1-header"
      >
        <p className={style.subHeading}>User Settings</p>
      </AccordionSummary>
      <AccordionDetails>
        <Divider sx={{ marginTop: "-25px", marginBottom: "25px" }} />

        <Grid container spacing={8}>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Channel"
              name="default_publication_id"
              value={formik.values.default_publication_id}
              onChange={formik.handleChange}
              // required={true}
              options={channels?.map((item) =>
                ({ value: item.PUB_ID, label: item.PUB_NAME }))}
              error={
                formik.touched.default_publication_id
                && formik.errors.default_publication_id
              }
              helperText={
                formik.touched.default_publication_id
                && formik.errors.default_publication_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Section"
              name="default_section_id"
              value={formik.values.default_section_id}
              // required={true}
              onChange={formik.handleChange}
              options={sections?.map((item) =>
                ({ value: item.SEC_ID, label: item.SEC_NAME }))}
              error={
                formik.touched.default_section_id
                && formik.errors.default_section_id
              }
              helperText={
                formik.touched.default_section_id
                && formik.errors.default_section_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Sub Section"
              name="default_sub_section_id"
              value={formik.values.default_sub_section_id}
              // required={true}
              onChange={formik.handleChange}
              options={subSections?.map((item) =>
                ({ value: item.subs_id, label: item.subs_name }))
              }
              error={formik.touched.default_sub_section_id && Boolean(formik.errors.default_sub_section_id)}
              helperText={formik.touched.default_sub_section_id && formik.errors.default_sub_section_id}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Article Status"
              name="default_article_status_id"
              value={formik.values.default_article_status_id}
              // required={true}
              onChange={formik.handleChange}
              options={articleStatus?.map((item) =>
                ({ value: item.STA_ID, label: item.STA_NAME }))
              }
              error={
                formik.touched.default_article_status_id
                && formik.errors.default_article_status_id
              }
              helperText={
                formik.touched.default_article_status_id
                && formik.errors.default_article_status_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Story Flag"
              name="default_articles_flag_id"
              value={formik.values.default_articles_flag_id}
              // required={true}
              onChange={formik.handleChange}
              options={articlesFlag?.map((item) =>
                ({ value: item.af_id, label: item.af_value }))
              }
              error={
                formik.touched.default_articles_flag_id
                && formik.errors.default_articles_flag_id
              }
              helperText={
                formik.touched.default_articles_flag_id
                && formik.errors.default_articles_flag_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Img Status"
              name="default_img_status_id"
              value={formik.values.default_img_status_id}
              onChange={formik.handleChange}
              options={allowedMediaStatuses?.map((item) =>
                ({ value: item.IMG_STA_ID, label: item.IMG_STA_NAME }))}
              error={formik.touched.default_img_status_id
                && formik.errors.default_img_status_id
              }
              helperText={
                formik.touched.default_img_status_id
                && formik.errors.default_img_status_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Page Status"
              name="default_page_status_id"
              value={formik.values.default_page_status_id}
              // required={true}
              onChange={formik.handleChange}
              options={pageStatuses?.map((item) =>
                ({ value: item.pagestatus_id, label: item.pagestatus_name }))}
              error={
                formik.touched.default_page_status_id
                && formik.errors.default_page_status_id
              }
              helperText={
                formik.touched.default_page_status_id
                && formik.errors.default_page_status_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              name="manage_article_page"
              label="Manage Story Page"
              value={formik.values.manage_article_page}
              // required={true}
              onChange={formik.handleChange}
              options={dropdowns.paperless_page}
              error={
                formik.touched.manage_article_page
                && formik.errors.manage_article_page
              }
              helperText={
                formik.touched.manage_article_page
                && formik.errors.manage_article_page
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              name="home_page"
              label="Home Page"
              value={formik.values.home_page}
              required={true}
              onChange={formik.handleChange}
              options={allowedHomePageList?.map((item) =>
                ({ value: item.value, label: item.name }))}
              error={
                formik.touched.home_page
                && formik.errors.home_page
              }
              helperText={
                formik.touched.home_page
                && formik.errors.home_page
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              name="default_production_view"
              label="Default Production View"
              value={formik.values.default_production_view}
              onChange={formik.handleChange}
              options={dropdowns.default_production_view}
              error={
                formik.touched.default_production_view
                && formik.errors.default_production_view
              }
              helperText={
                formik.touched.default_production_view
                && formik.errors.default_production_view
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="PM Default View"
              name="pm_default_view"
              value={formik.values.pm_default_view}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.pm_default_view}
              error={
                formik.touched.pm_default_view
                && formik.errors.pm_default_view
              }
              helperText={
                formik.touched.pm_default_view
                && formik.errors.pm_default_view
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Main Page Default View"
              name="main_page_default_view"
              value={formik.values.main_page_default_view}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.main_page_default_view}
              error={
                formik.touched.main_page_default_view
                && formik.errors.main_page_default_view
              }
              helperText={
                formik.touched.main_page_default_view
                && formik.errors.main_page_default_view
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Recent Images Page Default View"
              name="recent_images_page_default_view"
              value={formik.values.recent_images_page_default_view}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.recent_images_page_default_view}
              error={
                formik.touched.recent_images_page_default_view
                && formik.errors.recent_images_page_default_view
              }
              helperText={
                formik.touched.recent_images_page_default_view
                && formik.errors.recent_images_page_default_view
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Article Filter (check)"
              name="default_filter_id"
              value={formik.values.default_filter_id}
              required={false}
              onChange={formik.handleChange}
              options={filters?.map((item) =>
                ({ value: item.f_id, label: item.f_name }))
              }
              error={formik.touched.default_filter_id
                && formik.errors.default_filter_id
              }
              helperText={
                formik.touched.default_filter_id
                && formik.errors.default_filter_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default News Filter"
              name="default_news_filter_id"
              value={formik.values.default_news_filter_id}
              required={false}
              onChange={formik.handleChange}
              options={newsFilters?.map((item) =>
                ({ value: item.id, label: item.title }))}
              error={
                formik.touched.default_news_filter_id
                && formik.errors.default_news_filter_id
              }
              helperText={
                formik.touched.default_news_filter_id
                && formik.errors.default_news_filter_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="User Default Search Criteria"
              name="default_search_criteria"
              value={formik.values.default_search_criteria}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.default_search_criteria}
              error={
                formik.touched.default_search_criteria
                && formik.errors.default_search_criteria
              }
              helperText={
                formik.touched.default_search_criteria
                && formik.errors.default_search_criteria
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Active Directory Host"
              name="ad_host_id"
              value={formik.values.ad_host_id}
              required={false}
              onChange={formik.handleChange}
              options={adHosts?.map((item) =>
                ({ value: item.adh_id, label: item.adh_name }))}
              error={formik.touched.ad_host_id &&
                formik.errors.ad_host_id
              }
              helperText={
                formik.touched.ad_host_id
                && formik.errors.ad_host_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Search In"
              name="default_article_field_type_search"
              value={formik.values.default_article_field_type_search}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.default_article_field_type_search}
              error={formik.touched.default_article_field_type_search &&
                formik.errors.default_article_field_type_search
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="User Shortcuts"
              name="shortcuts"
              value={formik.values.shortcuts}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.shortcuts}
              error={
                formik.touched.shortcuts
                && formik.errors.shortcuts
              }
              helperText={
                formik.touched.shortcuts
                && formik.errors.shortcuts
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Story Page"
              name="default_article_page"
              value={formik.values.default_article_page}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.default_article_page}
              error={
                formik.touched.default_article_page
                && formik.errors.default_article_page
              }
              helperText={
                formik.touched.default_article_page
                && formik.errors.default_article_page
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Publish Window Sort"
              name="publish_window_sort"
              value={formik.values.publish_window_sort}
              onChange={formik.handleChange}
              options={dropdowns.publish_window_sort}
              error={
                formik.touched.publish_window_sort
                && formik.errors.publish_window_sort
              }
              helperText={
                formik.touched.publish_window_sort
                && formik.errors.publish_window_sort
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="Story Left Panel Display Limit"
              id="article_left_panel_display_limit"
              name="article_left_panel_display_limit"
              type="number"
              value={formik.values.article_left_panel_display_limit}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.article_left_panel_display_limit
                && Boolean(formik.errors.article_left_panel_display_limit)}
              helperText={
                formik.touched.article_left_panel_display_limit
                && formik.errors.article_left_panel_display_limit
              }
            />
          </Grid>

          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default Web Publication"
              name="default_web_publication_id"
              value={formik.values.default_web_publication_id}
              onChange={formik.handleChange}
              options={channels?.map((item) =>
                ({ value: item.PUB_ID, label: item.PUB_NAME }))}
              error={
                formik.touched.default_web_publication_id
                && formik.errors.default_web_publication_id
              }
              helperText={
                formik.touched.default_web_publication_id
                && formik.errors.default_web_publication_id
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Paperless Page"
              name="paperless_page"
              value={formik.values.paperless_page}
              onChange={formik.handleChange}
              options={dropdowns.paperless_page}
              error={
                formik.touched.paperless_page
                && formik.errors.paperless_page
              }
              helperText={
                formik.touched.paperless_page
                && formik.errors.paperless_page
              }
            />
          </Grid>
          <Grid item sm={4}>
            <CustomCheckbox
              label="Enable Alert New Page"
              name="enable_alert_new_pages"
              checked={formik.values.enable_alert_new_pages}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item sm={4}>
            <CustomCheckbox
              label="Search Inside Flagged"
              name="show_only_flagged"
              checked={formik.values.show_only_flagged}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item sm={4}>
            <CustomCheckbox
              label="Search Inside Filter"
              name="search_inside_filter"
              checked={formik.values.search_inside_filter}
              onChange={formik.handleChange}
            />
          </Grid>
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
});

UserSettings.displayName = 'UserSettings';

UserSettings.propTypes = {
  formik: PropTypes.object.isRequired,
  expanded: PropTypes.string.isRequired,
  handleAccordionToggle: PropTypes.func.isRequired,
  style: PropTypes.object.isRequired,
  channels: PropTypes.array.isRequired,
  sections: PropTypes.array.isRequired,
  subSections: PropTypes.array.isRequired,
  articleStatus: PropTypes.array.isRequired,
  articlesFlag: PropTypes.array.isRequired,
  filters: PropTypes.array.isRequired,
  newsFilters: PropTypes.array.isRequired,
  allowedHomePageList: PropTypes.array.isRequired,
  adHosts: PropTypes.array.isRequired,
  allowedMediaStatuses: PropTypes.array.isRequired,
  pageStatuses: PropTypes.array.isRequired,
  dropdowns: PropTypes.object.isRequired,
};

export default UserSettings;
