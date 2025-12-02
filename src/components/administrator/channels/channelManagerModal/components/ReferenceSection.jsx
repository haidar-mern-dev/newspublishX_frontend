import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomInput, CustomSelect, CustomCheckbox } from '../../../../ui';
import FormSection from './FormSection';

const ReferenceSection = ({ 
  formik, 
  platforms, 
  reTouchImages 
}) => {
  return (
    <FormSection id="reference" title="Reference">
      <Grid item xs={6}>
        <CustomInput
          label=""
          id="reference"
          name="reference"
          required={false}
          type={'text'}
          sx={{ marginTop: '28px' }}
          value={formik.values.reference}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.reference && Boolean(formik.errors.reference)}
          helperText={formik.touched.reference && formik.errors.reference}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Retouch images"
          name="retouch_images"
          isMultiple={false}
          value={formik.values.retouch_images}
          required={false}
          onChange={formik.handleChange}
          options={reTouchImages?.map((item) => ({ value: item.sap_id, label: item.sap_value })) || []}
          error={formik.touched.retouch_images && formik.errors.retouch_images}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomCheckbox
          label="Enable Fck Editor"
          name="enable_fck_editor"
          onChange={formik.handleChange}
          checked={formik.values.enable_fck_editor}
        />
      </Grid>
      {platforms.print && (
        <Grid item xs={6}>
          <CustomCheckbox
            label="Support Of Chinese Display"
            name="support_of_chinese_display"
            onChange={formik.handleChange}
            checked={formik.values.support_of_chinese_display}
          />
        </Grid>
      )}
    </FormSection>
  );
};

ReferenceSection.propTypes = {
  formik: PropTypes.object.isRequired,
  platforms: PropTypes.object.isRequired,
  reTouchImages: PropTypes.array.isRequired,
};

export default ReferenceSection; 