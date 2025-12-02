import { Box, Button, ButtonGroup, FormControl } from '@mui/material';
import 'assets/scss/Filters.scss';
import dayjs from 'dayjs';
import { Grid2X2, StretchHorizontal } from 'lucide-react';
import theme from 'theme';
import { CustomSelect, CustomDatePicker } from '../ui';

const Filters = ({ changeView }) => {
  return (
    <>
      <Box className="topPageFilters">
        <Box
          className="innerSearch formPad noPad noBg"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <FormControl
              className={`inputMain dynamicFormInput_select noBottomMargin`}
            >
              <CustomSelect
                placeholder="Select"
                options={[
                  { value: 'timeGridWeek', label: 'Week' },
                  { value: 'timeGridDay', label: 'Day' },
                  { value: 'dayGridMonth', label: 'Month' },
                ]}
              />
            </FormControl>
            <FormControl
              className={`inputMain dynamicFormInput_date noBottomMargin`}
              fullWidth
              sx={{ marginBottom: theme.spacing(0), marginTop: 0 }}
            >
              <CustomDatePicker
                label={'Date'}
                value={dayjs('').isValid() ? dayjs('') : null}
              />
            </FormControl>
          </Box>
        </Box>
        <Box className="viewsIcons formPad noPad noBg">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
            className={'rightHeadActions'}
          >
            <FormControl
              className={`inputMain dynamicFormInput_select noBottomMargin`}
            >
              <CustomSelect
                placeholder="Select"
                options={[
                  { value: 'timeGridWeek', label: 'Week' },
                  { value: 'timeGridDay', label: 'Day' },
                  { value: 'dayGridMonth', label: 'Month' },
                ]}
              />
            </FormControl>

            <Box className="viewsIcons">
              <ButtonGroup variant="outlined" aria-label="Loading button group">
                <Button onClick={() => changeView('list')}>
                  <StretchHorizontal size={18} />
                </Button>
                <Button onClick={() => changeView('grid')}>
                  <Grid2X2 size={18} />
                </Button>
              </ButtonGroup>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Filters;
