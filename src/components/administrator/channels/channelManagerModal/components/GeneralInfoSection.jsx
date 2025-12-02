import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomInput, CustomSelect } from '../../../../ui';
import FormSection from './FormSection';

const GeneralInfoSection = ({ 
  formik, 
  channelsType, 
  platforms, 
  macrosList, 
  macrosPresetList, 
  language, 
  categoriesStatus,
  onTypeChange 
}) => {
  return (
    <FormSection id="generalInfo" title="General Info">
      <Grid item xs={6}>
        <CustomInput
          label="Channel Name"
          id="name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Channel Type"
          id="type"
          name="type"
          isMultiple={false}
          options={channelsType?.map((item) => ({ value: item.id + 1, label: item.value }))}
          value={formik.values.type}
          onChange={onTypeChange}
          error={formik.touched.type && Boolean(formik.errors.type)}
          helperText={formik.touched.type && formik.errors.type}
        />
      </Grid>
      
      {platforms.cms && (
        <>
          <Grid item xs={6}>
            <CustomSelect
              name="social"
              label="Social Sharing Platforms"
              IsTag={false}
              isMultiple={true}
              value={formik.values.social}
              onChange={formik.handleChange}
              options={[
                { value: 'facebook', label: 'Facebook' },
                { value: 'email', label: 'Email' },
                { value: 'twitter', label: 'Twitter' },
                { value: 'whatsapp', label: 'Whatsapp' },
                { value: 'telegram', label: 'Telegram' },
                { value: 'linkedin', label: 'LinkedIn' },
              ]}
            />
          </Grid>
          <Grid item xs={6}>
            <CustomSelect
              isMultiple={false}
              name="enabled_social_field"
              label="Custom Field"
              value={formik.values.enabled_social_field}
              onChange={formik.handleChange}
              options={categoriesStatus.map((item) => ({ value: item.ac_id, label: item.ac_value }))}
              minWidth={200}
            />
          </Grid>
        </>
      )}

      <Grid item xs={6}>
        <CustomSelect
          name="macros_ids"
          label="Macros"
          IsTag={true}
          isMultiple={true}
          value={formik.values.macros_ids}
          onChange={formik.handleChange}
          options={macrosList?.map((item) => ({ value: item.mm_id, label: item.mm_value })) || []}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={true}
          name="macros_preset_ids"
          label="Macros Presets"
          value={formik.values.macros_preset_ids}
          onChange={formik.handleChange}
          options={macrosPresetList?.map((item) => ({ value: item.mp_id, label: item.mp_name })) || []}
          minWidth={200}
          error={formik.touched.macros_preset_ids && formik.errors.macros_preset_ids}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          label="Secondary Language"
          id="info"
          name="info"
          value={formik.values.info}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.info && Boolean(formik.errors.info)}
          helperText={formik.touched.info && formik.errors.info}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={false}
          name="language"
          label="Language"
          value={formik.values.language}
          onChange={formik.handleChange}
          options={language?.map((item) => ({ value: item.lm_id, label: item.lm_lang_name })) || []}
          minWidth={200}
          error={formik.touched.language && formik.errors.language}
          helperText={formik.touched.language && formik.errors.language}
        />
      </Grid>
    </FormSection>
  );
};

GeneralInfoSection.propTypes = {
  formik: PropTypes.object.isRequired,
  channelsType: PropTypes.array.isRequired,
  platforms: PropTypes.object.isRequired,
  macrosList: PropTypes.array.isRequired,
  macrosPresetList: PropTypes.array.isRequired,
  language: PropTypes.array.isRequired,
  categoriesStatus: PropTypes.array.isRequired,
  onTypeChange: PropTypes.func.isRequired,
};

export default GeneralInfoSection; 