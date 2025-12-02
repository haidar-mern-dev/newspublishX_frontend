import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDropdownData } from '../../../store/actions/dropdownActions';
import { CustomSelect, CustomDatePicker } from '../../ui';

const DuplicateArticleStep3 = ({ formik }) => {
  const dispatch = useDispatch();

  const storyStatusData = useSelector(
    (state) => state.dropdown.dropdownData.statuses || []
  );

  useEffect(() => {
    if (storyStatusData.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [dispatch, storyStatusData.length]);

  const storyStatusOptions = storyStatusData.map((status) => ({
    value: status.STA_ID,
    label: status.STA_NAME,
  }));

  const handleDateChange = (e) => {
    const date = e.target.value;
    formik.setFieldValue('publishDate', date);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <CustomSelect
        label="Story Status"
        value={formik.values.storyStatus}
        onChange={(e) => formik.setFieldValue('storyStatus', e.target.value)}
        options={storyStatusOptions}
        error={formik.touched.storyStatus && Boolean(formik.errors.storyStatus)}
        helperText={formik.touched.storyStatus && formik.errors.storyStatus}
      />

      <CustomDatePicker
        label="Publish Date"
        value={formik.values.publishDate}
        onChange={handleDateChange}
        error={formik.touched.publishDate && Boolean(formik.errors.publishDate)}
        helperText={formik.touched.publishDate && formik.errors.publishDate}
      />
    </Box>
  );
};

DuplicateArticleStep3.propTypes = {
  formik: PropTypes.object.isRequired,
};

export default DuplicateArticleStep3;
