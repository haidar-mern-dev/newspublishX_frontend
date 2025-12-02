import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Download, Filter } from 'lucide-react';
import React, { useState } from 'react';
// import PropTypes from "prop-types";
import { CustomButton, CustomDatePicker, CustomDrawer, CustomSearchBar, CustomSelect } from '../ui';

const AdsDetailedReportFilters = () => {
  const [publication, setPublication] = React.useState([]);
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);

  const options = [
    { value: 'Reference', label: 'Reference' },
    { value: 'Reference2', label: 'Reference2' },
  ];

  return (
    <>
      <CustomDrawer
        title="Filters"
        open={filterDrawerOpen}
        handleClose={() => toggleFilterDrawer(false)}
      >
        <Box
          className="filter-scroll"
          display="flex"
          flexDirection="column"
          gap={5}
        >
          <CustomSelect
            label="Company Name"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />
          <CustomSelect
            label="Ad Type"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />
          <CustomSelect
            label="Channel"

            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />
          <CustomSelect
            label="Status"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />
          <CustomSelect
            label="Category"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />
        </Box>

        <Box
          className="filter-bottom-btn"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <CustomButton
            variant="contained"
            color="primary"

          >
            Apply
          </CustomButton>
          <CustomButton
            variant="outlined"
            color="primary"

          >
            Reset
          </CustomButton>
        </Box>
      </CustomDrawer>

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
            <Grid
              sx={{
                width: '95px !important',
                textAlign: 'center',
              }}
            >
              <CustomButton
                variant="text"
                color="secondary"

                onClick={() => toggleFilterDrawer(true)}
                startIcon={<Filter size={16} />}
                fullWidth
              >
                Filters
              </CustomButton>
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
          <Box className="viewsIcons"
            sx={{
              width: 'auto !important'
            }}
          >
            <CustomButton
              variant="outlined"
              color="primary"

              startIcon={<Download size={16} />}
            >
              Export
            </CustomButton>
          </Box>
        </Box>

      </Box>
    </>
  );
};

// AdsDetailedReportFilters.propTypes = {
//   isAuthor2: PropTypes.bool.isRequired,
// };

export default AdsDetailedReportFilters;
