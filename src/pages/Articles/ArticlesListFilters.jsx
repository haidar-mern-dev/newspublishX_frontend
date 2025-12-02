import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Filter } from 'lucide-react';
import PropTypes from "prop-types";
import React, { useState } from 'react';
import { CustomButton, CustomDatePicker, CustomDrawer, CustomSelect } from '../../components/ui';

const ArticlesListFilters = () => {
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
            label="Channel"

            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />
          <CustomSelect
            label="Section"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />
          <CustomSelect
            label="Author Name"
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
              placeholder="From"
              value={null}
            />
          </Grid>
          <Grid>
            <CustomDatePicker
              onChange={() => console.log('sdf')}
              name="date"
              placeholder="To"
              value={null}
            />
          </Grid>
        </Box>
      </Box>
    </>
  );
};

ArticlesListFilters.propTypes = {
  isAuthor2: PropTypes.bool.isRequired,
};

export default ArticlesListFilters;
