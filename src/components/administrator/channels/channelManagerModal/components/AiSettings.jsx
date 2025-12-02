import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomSelect } from '../../../../ui';
import FormSection from './FormSection';

const AiSettings = ({ formik, aiStylebooksList }) => {
  console.log(aiStylebooksList, "aiStylebooksList");
  console.log(formik.values.ai_stylebook_id, "formik.values.ai_stylebook_id");
  return (
    <FormSection id="aiSettings" title="Ai Settings">
      <Grid item xs={6}>
        <CustomSelect
          name="ai_stylebook_id"
          label="AI Stylebook"
          isMultiple={false}
          value={formik.values.ai_stylebook_id ?
            {
              value: formik.values.ai_stylebook_id.id,
              label: formik.values.ai_stylebook_id.title
            }
            : ''}
          onChange={formik.handleChange}
          options={aiStylebooksList?.map((item) => ({ value: item.id, label: item.title }))}
        />
      </Grid>
    </FormSection>
  );
};

AiSettings.propTypes = {
  formik: PropTypes.object.isRequired,
  aiStylebooksList: PropTypes.array.isRequired,
};

export default AiSettings; 