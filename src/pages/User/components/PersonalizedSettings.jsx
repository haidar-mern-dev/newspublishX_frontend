import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Divider,
  Grid,
} from "@mui/material";
import { ChevronUp } from "lucide-react";
import PropTypes from 'prop-types';
import { memo } from 'react';

import ColorPicker from "../../../components/form/ColorPicker";
import { CustomCheckbox, CustomInput, CustomSelect } from "../../../components/ui";


const PersonalizedSettings = memo(({ 
  formik, 
  expanded, 
  handleAccordionToggle, 
  style,
  dropdowns
}) => {
  return (
    <Accordion
      expanded={expanded === 'personalizedSettings'}
      sx={{
        border: 'none',
        boxShadow: 'none',
        '&::before': { display: 'none' },
        '&::after': { display: 'none' }
      }}
      onChange={handleAccordionToggle('personalizedSettings')}
    >
      <AccordionSummary
        expandIcon={<ChevronUp />}
        id="panel1-header"
      >
        <p className={style.subHeading}>Personalized Settings</p>
      </AccordionSummary>
      <AccordionDetails>
        <Divider sx={{ marginTop: "-25px", marginBottom: "25px" }} />
        <Grid container spacing={8}>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="Auto-Refresh Rate"
              id="auto_refresh_rate"
              name="auto_refresh_rate"
              type="number"
              value={formik.values.auto_refresh_rate}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.auto_refresh_rate
                && Boolean(formik.errors.auto_refresh_rate)}
              helperText={
                formik.touched.auto_refresh_rate
                && formik.errors.auto_refresh_rate
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Default News Search Criteria"
              name="default_news_search_criteria"
              value={formik.values.default_news_search_criteria}
              onChange={formik.handleChange}
              options={dropdowns.default_news_search_criteria}
              error={
                formik.touched.default_news_search_criteria
                && formik.errors.default_news_search_criteria
              }
              helperText={
                formik.touched.default_news_search_criteria
                && formik.errors.default_news_search_criteria
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Title Font Family"
              name="title_font_family"
              value={formik.values.title_font_family}
              onChange={formik.handleChange}
              options={dropdowns.font_family}
              error={
                formik.touched.title_font_family
                && formik.errors.title_font_family
              }
              helperText={
                formik.touched.title_font_family
                && formik.errors.title_font_family
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Title Font Size"
              name="title_font_family_criteria"
              value={formik.values.title_font_family_criteria}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.title_font_family_criteria}
              error={
                formik.touched.title_font_family_criteria
                && formik.errors.title_font_family_criteria
              }
              helperText={
                formik.touched.title_font_family_criteria
                && formik.errors.title_font_family_criteria
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <ColorPicker
              label="Title Font Color"
              name="title_font_color"
              value={formik.values.title_font_color}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <ColorPicker
              label="High Priority News Item"
              name="highlight_new_items_color"
              value={formik.values.highlight_new_items_color}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <ColorPicker
              label="High Priority News Color"
              name="high_priority_news_color"
              value={formik.values.high_priority_news_color}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item sm={12} md={6}
          >
            <CustomSelect
              label="Free Drawing Default Color"
              name="free_drawing_default_color"
              value={formik.values.free_drawing_default_color}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.free_drawing_default_color}
              error={
                formik.touched.free_drawing_default_color
                && formik.errors.free_drawing_default_color
              }
              helperText={
                formik.touched.free_drawing_default_color
                && formik.errors.free_drawing_default_color
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Body Font"
              name="font_family"
              value={formik.values.font_family}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.font_family}
              error={formik.touched.font_family
                && formik.errors.font_family}
              helperText={
                formik.touched.font_family
                && formik.errors.font_family
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Body Font Size"
              name="body_font_size"
              value={formik.values.body_font_size}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.title_font_family_criteria}
              error={formik.touched.body_font_size
                && formik.errors.body_font_size}
              helperText={
                formik.touched.body_font_size
                && formik.errors.body_font_size
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Free Drawing Default Pen Size"
              name="free_drawing_default_pen_size"
              value={formik.values.free_drawing_default_pen_size}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.free_drawing_default_pen_size}
              error={
                formik.touched.free_drawing_default_pen_size
                && formik.errors.free_drawing_default_pen_size
              }
              helperText={
                formik.touched.free_drawing_default_pen_size
                && formik.errors.free_drawing_default_pen_size
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              label="Expand Body Style"
              name="expand_body_style"
              value={formik.values.expand_body_style}
              required={false}
              onChange={formik.handleChange}
              options={dropdowns.expand_body_style}
              error={
                formik.touched.expand_body_style
                && formik.errors.expand_body_style
              }
              helperText={
                formik.touched.expand_body_style
                && formik.errors.expand_body_style
              }
            />
          </Grid>

          <Grid item sm={12}>
            <CustomCheckbox
              label="Hide Preview Pane"
              name="hide_preview_pane"
              checked={formik.values.hide_preview_pane}
              onChange={formik.handleChange}
            />
            <CustomCheckbox
              label="Show Recent News Pane"
              name="show_recent_news_pane"
              checked={formik.values.show_recent_news_pane}
              onChange={formik.handleChange}
            />
            <CustomCheckbox
              label="Display News Marquee"
              name="news_marquee_display"
              checked={formik.values.news_marquee_display}
              onChange={formik.handleChange}
            />
            <CustomCheckbox
              label="Preview News on Click"
              name="preview_news_onclick"
              checked={formik.values.preview_news_onclick}
              onChange={formik.handleChange}
            />
          </Grid>
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
});

PersonalizedSettings.displayName = 'PersonalizedSettings';

PersonalizedSettings.propTypes = {
  formik: PropTypes.object.isRequired,
  expanded: PropTypes.string.isRequired,
  handleAccordionToggle: PropTypes.func.isRequired,
  style: PropTypes.object.isRequired,
  dropdowns: PropTypes.object.isRequired,
};


export default PersonalizedSettings;
