import { Grid, Typography, Divider, Card } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomCheckbox, CustomSelect } from '../../../ui';

const GeneralInformationSection = ({
  formik,
  languageOptions,
  languageLoading,
}) => {
  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
      }}
      id="generalInfo"
    >
      <Typography
        variant="h6"
        className="sectionTitle"
        sx={{ marginBottom: '8px' }}
      >
        General Information
      </Typography>
      <Divider sx={{ margin: '12px 0px' }} />
      <Grid container spacing={8}>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Language"
            name="languageEnabled"
            checked={formik.values.languageEnabled}
            onChange={(e) =>
              formik.setFieldValue('languageEnabled', e.target.checked)
            }
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            isMultiple={false}
            name="language_id"
            value={formik.values.language_id}
            onChange={formik.handleChange}
            options={languageOptions}
            loading={languageLoading}
            minWidth={200}
            error={
              formik.touched.language_id && Boolean(formik.errors.language_id)
            }
            helperText={formik.touched.language_id && formik.errors.language_id}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Author"
            name="add_to_author"
            checked={formik.values.add_to_author}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Show in Assign"
            name="show_in_assign"
            checked={formik.values.show_in_assign}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Create My Basket"
            name="create_my_basket"
            checked={formik.values.create_my_basket}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomCheckbox
            label="Allow External Access"
            name="allow_external_access"
            checked={formik.values.allow_external_access}
            onChange={formik.handleChange}
          />
        </Grid>
      </Grid>
    </Card>
  );
};

GeneralInformationSection.propTypes = {
  formik: PropTypes.object.isRequired,
  languageOptions: PropTypes.array.isRequired,
  languageLoading: PropTypes.bool.isRequired,
};

export default GeneralInformationSection;

