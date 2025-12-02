import { Box, Grid, ButtonGroup} from '@mui/material';
import 'assets/scss/Filters.scss';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';


const Filters = ({ adsVisible, setAdsVisible }) => {

  const [channel, setChannel] = React.useState([]);    
    const channelOptions=[
      { value: 'Layoutprint', label: 'Layoutprint' },
    ]

  return (
    <>
      <Box className="topPageFilters">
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
                  value={channel}
                  onChange={(event) => setChannel(event.target.value)}
                  options={channelOptions}
                  minWidth={200}
                  placeholder='Select Channel'
                />
            </Grid>   

            <Grid>
              <UiComponents.CustomDatePicker label="" size="large" />
            </Grid>  

            <Grid
                sx={{
                  width: '90px !important',
                  marginRight: '16px',
                }}
              >
                
                <ButtonGroup
                  className='ar-np'
                  sx={{
                    backgroundColor: palette.background.default,
                    border: `1px solid ${palette.neutral[200]}`,
                    borderRadius: '4px',
                    padding: '3px',
                    gap: 2,                    
                  }}
                >
                  <UiComponents.CustomIconButton size="large" color="secondary">
                    <ChevronLeft />
                  </UiComponents.CustomIconButton>
                  <UiComponents.CustomIconButton color="secondary" size="large">
                    <ChevronRight />
                  </UiComponents.CustomIconButton>
                </ButtonGroup>
              </Grid>

          </Box>
        </Box>
        {/* <Box className="viewsIcons">
          <Box
            mb={4}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
            className={'rightHeadActions'}
          >
            <Box className="viewsIcons">
              <UiComponents.CustomButton
                variant="outlined"
                color="primary"
                size="large"
                onClick={setAdsVisible}
              >
                Ads Panel
              </UiComponents.CustomButton>
            </Box>
          </Box>
        </Box> */}
      </Box>
    </>
  );
};

export default Filters;
