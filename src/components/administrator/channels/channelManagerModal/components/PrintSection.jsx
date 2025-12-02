import { Grid, Box } from '@mui/material';
import PropTypes from 'prop-types';
import {
  CustomInput,
  CustomSelect,
  CustomFileUpload,
  CustomTimePicker,
  CustomCheckbox
} from '../../../../ui';
import FormSection from './FormSection';

const PrintSection = ({
  formik,
  documentSizePresetList,
  nPressXTPresetList,
  editionList
}) => {
  return (
    <FormSection id="print" title="Print">
      <Grid item xs={6}>
        <CustomInput
          label="Pub Initials"
          id="pubInitials"
          name="initials"
          value={formik.values.initials}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.initials && Boolean(formik.errors.initials)}
          helperText={formik.touched.initials && formik.errors.initials}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Sub Type"
          name="sub_type"
          isMultiple={false}
          value={formik.values.sub_type}
          required={false}
          onChange={formik.handleChange}
          options={[
            { value: 'Newspaper', label: 'Newspaper' },
            { value: 'Magazine', label: 'Magazine' }
          ]}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Writing Direction"
          name="dir"
          isMultiple={false}
          value={formik.values.dir}
          onChange={formik.handleChange}
          options={[
            { value: "ltr", label: 'LTR' },
            { value: "rtl", label: 'RTL' }
          ]}
          error={formik.touched.dir && formik.errors.dir}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Document Size Presets"
          name="preset_id"
          isMultiple={false}
          value={formik.values.preset_id}
          onChange={formik.handleChange}
          options={documentSizePresetList?.map((item) => ({ value: item.dsp_id, label: item.dsp_name }))}
          error={formik.touched.preset_id && formik.errors.preset_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="NpressXT_presets"
          name="npressxt_presets_id"
          isMultiple={false}
          value={formik.values.npressxt_presets_id}
          onChange={formik.handleChange}
          options={nPressXTPresetList?.map((item) => ({ value: item.np_id, label: item.np_preset_name }))}
          error={formik.touched.npressxt_presets_id && formik.errors.npressxt_presets_id}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Issue On"
          name="issue_on"
          isMultiple={false}
          options={[
            { value: "today", label: 'toady' },
            { value: "yearly", label: 'Yearly' },
            { value: "monthly", label: 'Monthly' },
            { value: 'monday', label: 'Monday' },
            { value: 'tuesday', label: 'Tuesday' },
            { value: 'wednesday', label: 'Wednesday' },
            { value: 'thursday', label: 'Thursday' },
            { value: 'friday', label: 'Friday' },
            { value: 'saturday', label: 'Saturday' },
            { value: 'sunday', label: 'Sunday' },
          ]}
          value={formik.values.issue_on}
          onChange={formik.handleChange}
          error={formik.touched.issue_on && Boolean(formik.errors.issue_on)}
          helperText={formik.touched.issue_on && formik.errors.issue_on}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Editions"
          name="edition_ids"
          isMultiple={true}
          value={formik.values.edition_ids}
          onChange={formik.handleChange}
          options={editionList?.map((item) => ({ value: item.PUB_ID, label: item.PUB_NAME }))}
          error={formik.touched.edition_ids && formik.errors.edition_ids}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomFileUpload
          label="Select an image"
          subLabel="or drag and drop it here"
          setFiles={() => { }}
          files={[]}
          id="upload_media"
        />
      </Grid>
      <Grid item xs={6}>
        <span>Publication Time</span>
        <CustomTimePicker
          label="From"
          name="time_from"
          value={formik.values.time_from}
          onChange={formik.handleChange}
          error={formik.touched.time_from && formik.errors.time_from}
        />
        <Box sx={{ mt: 5 }} />
        <CustomTimePicker
          label="To"
          name="time_to"
          value={formik.values.time_to}
          onChange={formik.handleChange}
          error={formik.touched.time_to && formik.errors.time_to}
        />
      </Grid>
      <Grid item xs={12}>
        <CustomCheckbox
          label="Disable Page Plan"
          name="disable_page_plan"
          onChange={formik.handleChange}
          checked={formik.values.disable_page_plan}
        />
        <CustomCheckbox
          label="Show Folding Line"
          name="show_folding_line"
          onChange={formik.handleChange}
          checked={formik.values.show_folding_line}
        />
        <CustomCheckbox
          label="Image CMS Data"
          name="image_cms_data"
          onChange={formik.handleChange}
          checked={formik.values.image_cms_data}
        />
        <CustomCheckbox
          label="Image Alt Data"
          name="image_alt_data"
          onChange={formik.handleChange}
          checked={formik.values.image_alt_data}
        />
      </Grid>
      <Grid item xs={12}>
        <CustomCheckbox
          label="Hide Reserved Images Default Value"
          name="hide_reserved_images_default_value"
          onChange={formik.handleChange}
          checked={formik.values.hide_reserved_images_default_value}
        />
        <CustomCheckbox
          label="Enable Editions"
          name="enable_edition"
          onChange={formik.handleChange}
          checked={formik.values.enable_edition}
        />
        <CustomCheckbox
          label="Support In-design Server"
          name="support_indesign_server"
          onChange={formik.handleChange}
          checked={formik.values.support_indesign_server}
        />
      </Grid>
      <Grid item xs={12}>
        <CustomCheckbox
          label="Auto Assignment Generate"
          name="auto_assignment_generate"
          onChange={formik.handleChange}
          checked={formik.values.auto_assignment_generate}
        />
        <CustomCheckbox
          label="Update Story Issue Date"
          name="update_article_issue_date"
          onChange={formik.handleChange}
          checked={formik.values.update_article_issue_date}
        />
      </Grid>
    </FormSection>
  );
};

PrintSection.propTypes = {
  formik: PropTypes.object.isRequired,
  documentSizePresetList: PropTypes.array.isRequired,
  nPressXTPresetList: PropTypes.array.isRequired,
  editionList: PropTypes.array.isRequired,
};

export default PrintSection; 