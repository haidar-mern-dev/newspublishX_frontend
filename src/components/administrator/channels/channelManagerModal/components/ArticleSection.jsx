import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomSelect } from '../../../../ui';
import FormSection from './FormSection';

const ArticleSection = ({ formik, articleStatus }) => {
  return (
    <FormSection id="allowedArticleStatus" title="Article">
      <Grid item xs={6}>
        <CustomSelect
          name="status"
          label="Article Status"
          IsTag={true}
          isMultiple={true}
          value={formik.values.status}
          onChange={formik.handleChange}
          options={articleStatus?.map((item) => ({ value: item.STA_ID, label: item.STA_NAME }))}
        />
      </Grid>
    </FormSection>
  );
};

ArticleSection.propTypes = {
  formik: PropTypes.object.isRequired,
  articleStatus: PropTypes.array.isRequired,
};

export default ArticleSection; 