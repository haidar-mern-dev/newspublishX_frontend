import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomSelect } from '../../../../ui';
import FormSection from './FormSection';

const TemplateSection = ({ formik, storyTemplateList }) => {
  return (
    <FormSection id="template" title="Template">
      <Grid item xs={6}>
        <CustomSelect
          isMultiple={true}
          IsTag={true}
          name="template_publication_articles"
          label="Article Template"
          value={formik.values.template_publication_articles}
          options={storyTemplateList?.map((item) => ({ value: item.A_ID, label: item.A_TITLE }))}
          onChange={formik.handleChange}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          label="Default Selected Template"
          id="default_template_story"
          name="default_template_story"
          value={formik.values.default_template_story}
          options={storyTemplateList?.map((item) => ({ value: item.A_ID, label: item.A_TITLE }))}
          onChange={formik.handleChange}
        />
      </Grid>
    </FormSection>
  );
};

TemplateSection.propTypes = {
  formik: PropTypes.object.isRequired,
  storyTemplateList: PropTypes.array.isRequired,
};

export default TemplateSection; 