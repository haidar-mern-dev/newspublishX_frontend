import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Filter } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { CustomButton, CustomDatePicker, CustomDrawer, CustomSelect } from '../../../../components/ui';


const PaymentFilter = ({ setSavedFilters, removeKey, setRemoveKey, toggleFilterDrawer,  filterDrawerOpen}) => {
  const [channel, setChannel] = useState({});
  const [section, setSection] = useState({});
  const [author, setAuthor] = useState({});
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  

  const channelOptions = [{ value: 'Layoutprint', label: 'Layoutprint' }];
  const pageOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

  const sectionOptions = [
    { value: 'Economics', label: 'Economics' },
    { value: 'Features', label: 'Features' },
    { value: 'International', label: 'International' },
    { value: 'Lifestyle', label: 'Lifestyle' },
    { value: 'Local', label: 'Local' },
    { value: 'Opinion', label: 'Opinion' },
    { value: 'Politics', label: 'Politics' },
    { value: 'Sports', label: 'Sports' },
    { value: 'Technology', label: 'Technology' },
  ];

  const handleSaveFilters = () => {
    const filters = [];

    if (channel?.label) {
      filters.push({ key: 'channel', label: channel.label });
    }

    if (section?.label) {
      filters.push({ key: 'section', label: section.label });
    }

    if (author?.label) {
      filters.push({ key: 'author', label: author.label });
    }

    if (startDate) {
      filters.push({
        key: 'startDate',
        label: `From: ${startDate.toLocaleDateString()}`,
      });
    }

    if (endDate) {
      filters.push({
        key: 'endDate',
        label: `To: ${endDate.toLocaleDateString()}`,
      });
    }
    toggleFilterDrawer(false);
    setSavedFilters(filters);
  };

  const handleRemoveFilter = (keyToRemove) => {
    setSavedFilters((prev) => keyToRemove === 'all' ? [] : prev.filter((f) => f.key !== keyToRemove));

    if (keyToRemove === 'group' || keyToRemove === 'all') setChannel({});
    if (keyToRemove === 'channel' || keyToRemove === 'all') setSection({});
    if (keyToRemove === 'section' || keyToRemove === 'all') setAuthor({});
    if (keyToRemove === 'startDate' || keyToRemove === 'all') setStartDate(null);
    if (keyToRemove === 'endDate' || keyToRemove === 'all') setEndDate(null);
  };

  useEffect(() => {
    if (removeKey) {
      console.log("key", removeKey);
      
      handleRemoveFilter(removeKey);
      setRemoveKey(null);
    } else {
      console.log("key 12", removeKey);
    }
  }, [removeKey]);

  

  return (
    <>
      <CustomDrawer
        title="Filters"
        variant='persistent'
        open={filterDrawerOpen}
        handleClose={() => toggleFilterDrawer(false)}
      >
        <Box
          className="filter-scroll"
          display="flex"
          flexDirection="column"
          gap={5}
        >
          < CustomSelect
            label="Channel"

            value={channel}
            onChange={(event) => setChannel(event.target.value)}
            options={channelOptions}
          />

          < CustomSelect
            label="Section"

            value={section}
            onChange={(event) => setSection(event.target.value)}
            options={sectionOptions}
          />
          <CustomDatePicker
            label="Date From"
            // value={dayjs(value).isValid() ? dayjs(value) : null}
            // onChange={(date) =>
            //   handleFieldChange({
            //     target: { name: field.name, value: date },
            //   })
            // }
            onChange={(newDate) => {
              const rawDate = newDate?.target?.value ?? newDate;
              const parsedDate = new Date(rawDate);
              setStartDate(parsedDate);
            }}
            value={startDate}
          />
          <CustomDatePicker
            label="Date To"
            // value={dayjs(value).isValid() ? dayjs(value) : null}
            // onChange={(date) =>
            //   handleFieldChange({
            //     target: { name: field.name, value: date },
            //   })
            // }
            value={endDate}
            onChange={(newDate) => {
              const rawDate = newDate?.target?.value ?? newDate;
              const parsedDate = new Date(rawDate);
              setEndDate(parsedDate);
            }}
          />
          < CustomSelect
            label="Author Name"

            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            options={pageOptions}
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
          < CustomButton
            variant="outlined"
            color="primary"
            onClick={() => handleRemoveFilter('all')}
          >
            Reset
          </ CustomButton>
          < CustomButton
            variant="contained"
            color="primary"
            onClick={() => handleSaveFilters()}
          >
            Apply
          </ CustomButton>
        </Box>
      </CustomDrawer>

      <Box className="topPageFilters template-filter">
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
                marginRight: '0px !important',
              }}
            >
              < CustomButton
                variant="text"
                color="secondary"

                onClick={() => toggleFilterDrawer(true)}
                startIcon={<Filter size={16} />}
                fullWidth
              >
                Filters
              </ CustomButton>
            </Grid>
          </Box>
        </Box>
      </Box>
    </>
  );
};

PaymentFilter.propTypes = {
  setSavedFilters: PropTypes.func.isRequired,
  removeKey: PropTypes.string,
  setRemoveKey: PropTypes.func.isRequired,
  toggleFilterDrawer: PropTypes.func.isRequired,
  filterDrawerOpen: PropTypes.bool.isRequired,
};

export default PaymentFilter;
