import { Box, ButtonGroup, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const AdPlacementFilters = () => {
  const [publication, setPublication] = useState([]);
  const options = [
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];

  return (
    <>
      <Box className="topPageFilters adsFilter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid>
              <UiComponents.CustomSelect
                size="large"
                label=""
                value={publication}
                onChange={(event) => setPublication(event.target.value)}
                options={options}
                fullWidth
                minWidth={'auto'}
              />
            </Grid>

            <Grid>
              <UiComponents.CustomDatePicker label="" size="large" fullWidth />
            </Grid>

            <Grid
              sx={{
                width: '90px !important',
                marginRight: '16px',
              }}
            >
              <ButtonGroup
                sx={{
                  backgroundColor: palette.background.default,
                  border: `1px solid ${palette.neutral[200]}`,
                  borderRadius: '4px',
                  padding: '3px',
                  gap: 2,
                }}
                className='ar-np'
              >
                <UiComponents.CustomIconButton size="large" color="secondary">
                  <ChevronLeft />
                </UiComponents.CustomIconButton>
                <UiComponents.CustomIconButton color="secondary" size="large">
                  <ChevronRight />
                </UiComponents.CustomIconButton>
              </ButtonGroup>
            </Grid>

            <Grid
              sx={{
                width: '110px !important',
              }}
            >
              <UiComponents.CustomSelect
                size="large"
                label=""
                value={publication}
                onChange={(event) => setPublication(event.target.value)}
                options={options}
                fullWidth
                minWidth={'auto'}
              />
            </Grid>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default AdPlacementFilters;
