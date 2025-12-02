import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
// import PropTypes from "prop-types";
import { CustomDatePicker, CustomSearchBar } from '../ui';

const AdsGeneralSalesReportFilters = () => {

  return (
    <>
      <Box className="topPageFilters article-report-filter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid>
              <CustomSearchBar />
            </Grid>
          </Box>
        </Box>
        <Box
          mb={4}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}
          className={'rightHeadActions'}
        >
          <Grid>
            <CustomDatePicker
              onChange={() => console.log('sdf')}
              name="date"
              label=""
              placeholder="From"
              value={null}
            />
          </Grid>
          <Grid>
            <CustomDatePicker
              onChange={() => console.log('sdf')}
              name="date"
              label=""
              placeholder="To"
              value={null}
            />
          </Grid>
        </Box>
      </Box>
    </>
  );
};

// AdsGeneralSalesReportFilters.propTypes = {
//   isAuthor2: PropTypes.bool.isRequired,
// };

export default AdsGeneralSalesReportFilters;
