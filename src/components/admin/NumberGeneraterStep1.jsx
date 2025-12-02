import { Box, Grid } from '@mui/material';

import PropTypes from 'prop-types';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

import IssueNumberVariableCopy from './IssueNumberVariableCopy';

const NumberGeneraterStep1 = ({ formData, handleInputChange }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: 4,
        minHeight: '500px',
      }}
    >
      {/* Left Section with the Form */}
      <Box sx={{ flex: 2 }}>
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12}>
            <UiComponents.CustomSelect
              label="Channel"
              value={formData.channel}
              onChange={handleInputChange}
              name="channel"
              options={[
                { label: 'Channel 1', value: 'channel1' },
                { label: 'Channel 2', value: 'channel2' },
                { label: 'Channel 3', value: 'channel3' },
              ]}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <UiComponents.CustomDatePicker
              name="startDate"
              label="Start Date"
              value={formData.startDate}
              onChange={handleInputChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <UiComponents.CustomInput
              label="Start Issue Type Number"
              name="startIssueNumber"
              value={formData.startIssueNumber}
              onChange={handleInputChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <UiComponents.CustomSelect
              label="Page Number Type"
              value={formData.pageNumberType}
              name="pageNumberType"
              onChange={handleInputChange}
              options={[
                { label: 'Type A', value: 'typeA' },
                { label: 'Type B', value: 'typeB' },
                { label: 'Type C', value: 'typeC' },
              ]}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <UiComponents.CustomSelect
              label="Report Type"
              value={formData.reportType}
              name="reportType"
              onChange={handleInputChange}
              options={[
                { label: 'Report 1', value: 'report1' },
                { label: 'Report 2', value: 'report2' },
                { label: 'Report 3', value: 'report3' },
              ]}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <UiComponents.CustomDatePicker
              name="endDate"
              label="End Date"
              value={formData.endDate}
              onChange={handleInputChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <UiComponents.CustomCheckbox
              label="Force Override"
              name="forceOverride"
              checked={formData.forceOverride}
              onChange={handleInputChange}
            />
          </Grid>
        </Grid>
      </Box>
      <UiComponents.CustomSeperator
        minHeight="100%"
        width="1px"
        color={palette.neutral[200]}
      />
      {/* Right Section with Text */}
      <Box sx={{ flex: 2 }}>
        <IssueNumberVariableCopy />
      </Box>
    </Box>
  );
};

NumberGeneraterStep1.propTypes = {
  formData: PropTypes.object.isRequired,
  handleInputChange: PropTypes.func.isRequired,
};

export default NumberGeneraterStep1;
