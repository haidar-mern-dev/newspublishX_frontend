import { Box, Grid, FormControlLabel, Checkbox } from '@mui/material';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { CustomSelect, CustomDatePicker, CustomCheckbox } from '../../ui';

const DuplicateArticleSingleStep = ({
  formik,
  publicationsData,
  sectionsData,
}) => {


  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <CustomSelect
        label="Publication"
        value={formik.values.publication}
        onChange={(e) => formik.setFieldValue('publication', e.target.value)}
        options={publicationsData?.map((channel) => ({
          value: channel.PUB_ID,
          label: channel.PUB_NAME,
        }))}
        error={formik.touched.publication && Boolean(formik.errors.publication)}
        helperText={formik.touched.publication && formik.errors.publication}
      />

      <CustomSelect
        label="Section"
        value={formik.values.section}
        onChange={(e) => formik.setFieldValue('section', e.target.value)}
        options={sectionsData}
        error={formik.touched.section && Boolean(formik.errors.section)}
        helperText={formik.touched.section && formik.errors.section}
      />

      <CustomCheckbox
        label="Apply Original Article Section"
        checked={formik.values.applyOriginalSection}
        onChange={(e) =>
          formik.setFieldValue('applyOriginalSection', e.target.checked)
        }
      />

      <CustomCheckbox
        label="Duplicate Related Articles"
        checked={formik.values.duplicateRelatedArticles}
        onChange={(e) =>
          formik.setFieldValue('duplicateRelatedArticles', e.target.checked)
        }
      />

      <CustomCheckbox
        label="Copy Images"
        checked={formik.values.copyImages}
        onChange={(e) => formik.setFieldValue('copyImages', e.target.checked)}
      />
    </Box>
  );
};

DuplicateArticleSingleStep.propTypes = {
  formik: PropTypes.object.isRequired,
  publicationsData: PropTypes.array.isRequired,
  sectionsData: PropTypes.array.isRequired,
};

export default DuplicateArticleSingleStep;
