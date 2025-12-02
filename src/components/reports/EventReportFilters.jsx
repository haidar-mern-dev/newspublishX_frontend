import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Download } from 'lucide-react';
import { useState } from 'react';
import { CustomButton, CustomDatePicker, CustomSelect } from '../ui';

const EnentReportFilters = () => {
  const [publication, setPublication] = useState([]);

  const options = [
    { value: 'Reference', label: 'Reference' },
    { value: 'Reference2', label: 'Reference2' },
  ];

  return (
    <>
     

      <Box className="topPageFilters article-report-filter">
        <Box
          mb={4}
          // className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid              
            >
              <CustomSelect
            label="Channel"
            
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
          />
            </Grid>
          </Box>
        </Box>
        
          <Box
            mb={4}
            // 
            sx={{
              mt: 8,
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
                 size='small' 
                placeholder="From"
                value={null}
              />
            </Grid>
            <Grid>
              <CustomDatePicker
                onChange={() => console.log('sdf')}
                name="date"
                label=""
                 size='small' 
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
                size='small'  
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

export default EnentReportFilters;
