import { Box, Typography, Drawer, Grid } from '@mui/material';
import { Filter, Share2, X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../../routes/routePaths';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import { formatDate } from '../../utils';
import * as UiComponents from '../ui';

const ArticleSocialFilter = ({filters, updateFilters, resetFilters}) => {
  const [filterDrawer, setFilterDrawer] = useState(false);
  const [tempFilters, setTempFilters] = useState(filters);

  const navigate = useNavigate();

  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);

  const channelOptions =
    dropdownData.channels?.map((channel) => ({
      value: channel.PUB_ID,
      label: channel.PUB_NAME,
    })) || [];

  useEffect(() => {
    if (
      !dropdownData.channels.length ||
      !dropdownData.sections.length ||
      !dropdownData.pageNumbers.length ||
      !dropdownData.statuses.length
    ) {
      dispatch(fetchDropdownData());
    }
  }, [dispatch, dropdownData]);

  useEffect(() => {
    setTempFilters(filters);
  }, [filters]);

  const handleSave = () => {
    updateFilters({ ...tempFilters, page: 1 });
    setFilterDrawer(false);
  };

  return (
    <>
      <Drawer
        anchor="right"
        open={filterDrawer}
        onClose={() => setFilterDrawer(false)}
      >
        <div className="drawerMain filterDrawer">
          <Box
            className="filter-top-event"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography
              className="formSectionTitle"
              variant="h5"
              fontWeight={700}
              letterSpacing="-0.5px"
            >
              Filters
            </Typography>

            <UiComponents.CustomIconButton
              size="large"
              onClick={() => setFilterDrawer(false)}
            >
              <X />
            </UiComponents.CustomIconButton>
          </Box>

          <Box
            className="filter-scroll"
            display="flex"
            flexDirection="column"
            gap={5}
          >
            <UiComponents.CustomSelect
              label="Publication"
              value={tempFilters.publication}
              onChange={(event) =>
                setTempFilters({ ...tempFilters, publication: event.target.value })
              }
              options={channelOptions}
              size="medium"
            />

            <UiComponents.CustomDatePicker
              label="Start Date"
              size="medium"
              value={tempFilters.startDate}
              onChange={(event) =>
                setTempFilters({
                  ...tempFilters,
                  startDate: formatDate(event.target.value),
                })
              }
            />

            <UiComponents.CustomDatePicker
              label="End Date"
              size="medium"
              value={tempFilters.endDate}
              onChange={(event) =>
                setTempFilters({
                  ...tempFilters,
                  endDate: formatDate(event.target.value),
                })
              }
            />

            <UiComponents.CustomSelect
              label="Sort by"
              value={tempFilters.sortBy}
              onChange={(event) =>
                setTempFilters({ ...tempFilters, sortBy: event.target.value })
              }
              options={[
                { value: 'A_ID', label: 'ID' },
                { value: 'A_TITLE', label: 'Title' },
                { value: 'A_ISSUEDATE', label: 'Issue Date' },
                { value: 'A_LASTEDITED', label: 'Last Edited' },
              ]}
              size="medium"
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
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => {
                resetFilters();
                setFilterDrawer(false);
              }}
            >
              Reset
            </UiComponents.CustomButton>
            <UiComponents.CustomButton
              variant="contained"
              color="primary"
              size="large"
              onClick={handleSave}
            >
              Save
            </UiComponents.CustomButton>
          </Box>
        </div>
      </Drawer>

      <Box className="topPageFilters article-sharing-filter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid
              sx={{
                width: '400px !important',
              }}
            >
              <UiComponents.CustomSearchBar />
            </Grid>

            <Grid
              sx={{
                width: '113px !important',
              }}
            >
              <UiComponents.CustomButton
                variant="text"
                color="secondary"
                size="large"
                onClick={() => setFilterDrawer(true)}
                startIcon={<Filter size={16} />}
              >
                Filters
              </UiComponents.CustomButton>
            </Grid>
          </Box>
        </Box>
        <Box className="viewsIcons">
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
                size="large"
                startIcon={<Share2 size={16} />}
                onClick={() => navigate(PATHS.SHARED_TIMELINE)}
              >
                Shared Timeline
              </UiComponents.CustomButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

ArticleSocialFilter.propTypes = {
  filters: PropTypes.object.isRequired,
  updateFilters: PropTypes.func.isRequired,
  resetFilters: PropTypes.func.isRequired,
};

export default ArticleSocialFilter;
