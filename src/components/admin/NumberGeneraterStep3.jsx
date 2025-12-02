import { Box, Grid, Typography } from '@mui/material';

const NumberGeneraterStep3 = () => {
  const dummyData = {
    channel: 'Channel 1',
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    issueNumberId: '1001',
    issueNumberValue: '10',
    pageNumberType: 'Page Type 1',
    workingDays: ['Monday', 'Wednesday', 'Friday'],
    holidays: [
      { name: 'New Year', date: '2023-01-01' },
      { name: 'Christmas', date: '2023-12-25' },
    ],
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
        Preview of Generated Issue Numbers
      </Typography>

      {/* Display dummy data */}
      <Grid container spacing={4}>
        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Channel:
          </Typography>
          <Typography variant="body1">{dummyData.channel}</Typography>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Start Date:
          </Typography>
          <Typography variant="body1">{dummyData.startDate}</Typography>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            End Date:
          </Typography>
          <Typography variant="body1">{dummyData.endDate}</Typography>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Issue Number ID:
          </Typography>
          <Typography variant="body1">{dummyData.issueNumberId}</Typography>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Issue Number Value:
          </Typography>
          <Typography variant="body1">{dummyData.issueNumberValue}</Typography>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Page Number Type:
          </Typography>
          <Typography variant="body1">{dummyData.pageNumberType}</Typography>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Working Days:
          </Typography>
          <Typography variant="body1">
            {dummyData.workingDays.join(', ')}
          </Typography>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Holidays:
          </Typography>
          <ul>
            {dummyData.holidays.map((holiday, index) => (
              <li key={index}>
                {holiday.name} - {holiday.date}
              </li>
            ))}
          </ul>
        </Grid>
      </Grid>
    </Box>
  );
};

export default NumberGeneraterStep3;
