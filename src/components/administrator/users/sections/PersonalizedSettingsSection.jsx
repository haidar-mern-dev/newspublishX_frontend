import { Grid, Typography, Divider, Card, InputAdornment } from '@mui/material';
import PropTypes from 'prop-types';
import ColorPicker from '../../../form/ColorPicker';
import { CustomCheckbox, CustomInput, CustomSelect } from '../../../ui';
import { staticOptions } from '../staticDropdowns';
import style from '../style.module.scss';

const PersonalizedSettingsSection = ({ formik }) => {
  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
      }}
      id="personalizedSettings"
    >
      <Typography
        variant="h6"
        className="sectionTitle"
        sx={{ marginBottom: '8px' }}
      >
        Personalized Settings
      </Typography>
      <Divider sx={{ margin: '12px 0px' }} />
      <Grid container spacing={8}>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Default News Search Criteria"
            name="defaultNewsSearchCriteriaEnabled"
            checked={formik.values.defaultNewsSearchCriteriaEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="default_news_search_criteria"
            value={formik.values.default_news_search_criteria}
            onChange={formik.handleChange}
            options={staticOptions.defaultNewsSearchCriteria}
            minWidth={200}
            error={
              formik.touched.default_news_search_criteria &&
              Boolean(formik.errors.default_news_search_criteria)
            }
            helperText={
              formik.touched.default_news_search_criteria &&
              formik.errors.default_news_search_criteria
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Headline Font"
            name="titleFontFamilyEnabled"
            checked={formik.values.titleFontFamilyEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <div className={style.flexSpaceBetween}>
            <CustomSelect
              isMultiple={false}
              name="title_font_family"
              value={formik.values.title_font_family}
              onChange={formik.handleChange}
              options={staticOptions.fontFamily}
              minWidth={120}
              error={
                formik.touched.title_font_family &&
                Boolean(formik.errors.title_font_family)
              }
              helperText={
                formik.touched.title_font_family &&
                formik.errors.title_font_family
              }
            />
            <CustomInput
              name="title_font_family_criteria"
              value={formik.values.title_font_family_criteria}
              onChange={formik.handleChange}
              minWidth={40}
            />
            <ColorPicker
              name="title_font_color"
              value={formik.values.title_font_color}
              onChange={(color) =>
                formik.setFieldValue(
                  'title_font_color',
                  color?.target?.value ?? color
                )
              }
            />
          </div>
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Free Drawing Default Color"
            name="freeDrawingColorEnabled"
            checked={formik.values.freeDrawingColorEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <ColorPicker
            name="user_free_drawing_default_color"
            value={formik.values.user_free_drawing_default_color}
            onChange={(color) =>
              formik.setFieldValue(
                'user_free_drawing_default_color',
                color?.target?.value ?? color
              )
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Body Font"
            name="fontFamilyEnabled"
            checked={formik.values.fontFamilyEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <div className={style.flex}>
            <CustomSelect
              isMultiple={false}
              name="font_family"
              value={formik.values.font_family}
              onChange={formik.handleChange}
              options={staticOptions.fontFamily}
              minWidth={150}
              error={
                formik.touched.font_family && Boolean(formik.errors.font_family)
              }
              helperText={formik.touched.font_family && formik.errors.font_family}
            />
            <CustomInput
              name="font_family_criteria"
              value={formik.values.font_family_criteria}
              onChange={formik.handleChange}
              minWidth={40}
            />
          </div>
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Free Drawing Default Pen Size"
            name="freeDrawingPenSizeEnabled"
            checked={formik.values.freeDrawingPenSizeEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomInput
            name="user_free_drawing_default_pen_size"
            type="number"
            value={formik.values.user_free_drawing_default_pen_size}
            onChange={formik.handleChange}
            error={
              formik.touched.user_free_drawing_default_pen_size &&
              Boolean(formik.errors.user_free_drawing_default_pen_size)
            }
            helperText={
              formik.touched.user_free_drawing_default_pen_size &&
              formik.errors.user_free_drawing_default_pen_size
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Expand Body Style"
            name="expandBodyStyleEnabled"
            checked={formik.values.expandBodyStyleEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            name="user_expand_body_style"
            isMultiple={false}
            value={formik.values.user_expand_body_style}
            onChange={formik.handleChange}
            options={staticOptions.expandBodyStyle}
            minWidth={200}
            error={
              formik.touched.user_expand_body_style &&
              Boolean(formik.errors.user_expand_body_style)
            }
            helperText={
              formik.touched.user_expand_body_style &&
              formik.errors.user_expand_body_style
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Auto-Refresh Rate"
            name="autoRefreshRateEnabled"
            checked={formik.values.autoRefreshRateEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomInput
            name="auto_refresh_rate"
            type="number"
            endAdornment={
              <InputAdornment position="end">Seconds</InputAdornment>
            }
            value={formik.values.auto_refresh_rate}
            onChange={formik.handleChange}
            error={
              formik.touched.auto_refresh_rate &&
              Boolean(formik.errors.auto_refresh_rate)
            }
            helperText={
              formik.touched.auto_refresh_rate && formik.errors.auto_refresh_rate
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="High Priority News Color"
            name="highPriorityNewsColorEnabled"
            checked={formik.values.highPriorityNewsColorEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <ColorPicker
            name="high_priority_news_color"
            value={formik.values.high_priority_news_color}
            onChange={(color) =>
              formik.setFieldValue(
                'high_priority_news_color',
                color?.target?.value ?? color
              )
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Highlight New Items"
            name="highlightNewItemsColorEnabled"
            checked={formik.values.highlightNewItemsColorEnabled}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <ColorPicker
            name="highlight_new_items_color"
            value={formik.values.highlight_new_items_color}
            onChange={(color) =>
              formik.setFieldValue(
                'highlight_new_items_color',
                color?.target?.value ?? color
              )
            }
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Preview News on Click"
            name="preview_news_onclick"
            checked={formik.values.preview_news_onclick}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Display News Marquee"
            name="news_marquee_display"
            checked={formik.values.news_marquee_display}
            onChange={formik.handleChange}
          />
        </Grid>

        <Grid item xs={6}>
          <CustomCheckbox
            label="Hide Preview Pane"
            name="hide_preview_pane"
            checked={formik.values.hide_preview_pane}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Show Recent News Pane"
            name="show_recent_news_pane"
            checked={formik.values.show_recent_news_pane}
            onChange={formik.handleChange}
          />
        </Grid>
      </Grid>
    </Card>
  );
};

PersonalizedSettingsSection.propTypes = {
  formik: PropTypes.object.isRequired,
};

export default PersonalizedSettingsSection;

