import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Download, Filter } from 'lucide-react';
import React, { useState } from 'react';
import * as UiComponents from '../ui';

const PageProductionEfficiencyReportFilter = () => {
  const [publication, setPublication] = React.useState([]);
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);

  const options = [
    { value: 'Reference', label: 'Reference' },
    { value: 'Reference2', label: 'Reference2' },
  ];

  return (
    <>
      <UiComponents.CustomDrawer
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
          <UiComponents.CustomSelect
            label="Channel"
            size="large"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />

          <UiComponents.CustomSelect
            label="Role"
            size="large"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />

          <UiComponents.CustomSelect
            label="User"
            size="large"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />

          <UiComponents.CustomSelect
            label="Status"
            size="large"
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
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
          >
            Apply
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            size="large"
          >
            Reset
          </UiComponents.CustomButton>
        </Box>
      </UiComponents.CustomDrawer>

      <Box className="topPageFilters article-report-filter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid>
              <UiComponents.CustomSearchBar />
            </Grid>
            <Grid
              sx={{
                width: '95px !important',
                textAlign: 'center',
              }}
            >
              <UiComponents.CustomButton
                variant="text"
                color="secondary"
                size="large"
                onClick={() => toggleFilterDrawer(true)}
                startIcon={<Filter size={16} />}
                fullWidth
              >
                Filters
              </UiComponents.CustomButton>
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
            <UiComponents.CustomDatePicker
              onChange={() => console.log('sdf')}
              name="date"
              label=""
              size="large"
              placeholder="From"
              value={null}
            />
          </Grid>
          <Grid>
            <UiComponents.CustomDatePicker
              onChange={() => console.log('sdf')}
              name="date"
              label=""
              size="large"
              placeholder="To"
              value={null}
            />
          </Grid>
          <Box
            className="viewsIcons"
            sx={{
              width: 'auto !important',
            }}
          >
            <UiComponents.CustomButton
              variant="outlined"
              color="primary"
              size="large"
              startIcon={<Download size={16} />}
            >
              Export
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default PageProductionEfficiencyReportFilter;
