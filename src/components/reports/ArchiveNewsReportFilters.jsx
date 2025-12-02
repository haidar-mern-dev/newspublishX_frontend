import { Box, Grid } from '@mui/material';
import { Download } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';


import 'assets/scss/Filters.scss';
import { CustomButton, CustomDatePicker, CustomSelect } from '../ui';
import { getUsersByGroup } from '../../api/reports';

const ArchiveNewsReportFilters = ({ filters, onFilterChange }) => {
  const [usersByGroup, setUsersByGroup] = useState([]);


  const fetchUsersByGroup = async () => {
    const response = await getUsersByGroup();
    if (response?.success) {
      setUsersByGroup(response?.data?.map((user) => ({
          value: user?.USERID,
          label: user?.name,
        })) || []
      );
    }
  };

  useEffect(() => {
    fetchUsersByGroup();
  }, []);


  const handleFromDateChange = (event) => {
    const date = event.target.value || null;
    onFilterChange({ ...filters, from_date: date });
  };

  const handleToDateChange = (event) => {
    const date = event.target.value || null;
    onFilterChange({ ...filters, to_date: date });
  };

  const handleUserChange = (event) => {
    const selectedValue = event.target.value || [];
    const userArray = Array.isArray(selectedValue) ? selectedValue : [];
    onFilterChange({ ...filters, user_ids: userArray });
  };

  return (
    <>
      <Box className="topPageFilters article-report-filter">
        <Box
          mb={4}
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid>
              <CustomSelect
                label="Users"
                value={Array.isArray(filters?.user_ids) ? filters?.user_ids : []}
                onChange={handleUserChange}
                options={usersByGroup}
                placeholder="Select Users"
                isMultiple={true}
              />
            </Grid>
          </Box>
        </Box>

        <Box
          mb={4}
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
              onChange={handleFromDateChange}
              name="from_date"
              label=""
              size="small"
              placeholder="From"
              value={filters.from_date || null}
            />
          </Grid>
          <Grid>
            <CustomDatePicker
              onChange={handleToDateChange}
              name="to_date"
              label=""
              size="small"
              placeholder="To"
              value={filters.to_date || null}
            />
          </Grid>
          <Box
            className="viewsIcons"
            sx={{
              width: 'auto !important',
            }}
          >
            <CustomButton
              variant="outlined"
              color="primary"
              size="small"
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

ArchiveNewsReportFilters.propTypes = {
  filters: PropTypes.shape({
    from_date: PropTypes.string,
    to_date: PropTypes.string,
    user_ids: PropTypes.array,
  }).isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default ArchiveNewsReportFilters;
