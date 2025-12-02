import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Filter } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { getChannels, getSection } from '../../api/digitalBuilder';
import { getGroups } from '../../api/stories';
import * as UiComponents from '../ui';

const Filters = ({
  filterDrawerOpen,
  toggleFilterDrawer,
  activeButton,
  btnFilterList,
  handleButtonClick,
}) => {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedStartDate, setSelectedStartDate] = useState(() => {
    const today = new Date();
    const oneMonthAgo = new Date(today);
    oneMonthAgo.setMonth(today.getMonth() - 1);
    return oneMonthAgo;
  });
  const [savedFilters, setSavedFilters] = useState([]);
  const [selectedEndDate, setSelectedEndDate] = useState(() => new Date());
  const [groups, setGroups] = useState([]);
  const [channels, setChannels] = useState([]);
  const [sections, setSections] = useState([]);
  const [loadingDropdowns, setLoadingDropdowns] = useState(false);

  useEffect(() => {
    const fetchDropdownData = async () => {
      setLoadingDropdowns(true);
      try {
        const [groupsRes, channelsRes, sectionsRes] = await Promise.all([
          getGroups(),
          getChannels(),
          getSection(),
        ]);

        const mappedGroups = groupsRes?.data?.map((g) => ({
          value: g.gm_id,
          label: g.gm_name,
        }));
        const mappedChannels = channelsRes?.data?.map((c) => ({
          value: c.PUB_ID,
          label: c.PUB_NAME,
        }));
        const mappedSections = sectionsRes?.data?.map((s) => ({
          value: s.SEC_ID,
          label: s.SEC_NAME,
        }));

        setGroups(mappedGroups);
        setChannels(mappedChannels);
        setSections(mappedSections);
      } catch (err) {
        console.error('Dropdown fetch error:', err);
      } finally {
        setLoadingDropdowns(false);
      }
    };

    fetchDropdownData();
  }, []);

  const handleResetFilters = () => {
    setSelectedGroup('');
    setSelectedChannel('');
    setSelectedType('');
    const today = new Date();
    const oneMonthAgo = new Date(today);
    oneMonthAgo.setMonth(today.getMonth() - 1);
    setSelectedStartDate(oneMonthAgo);
    setSelectedEndDate(today);
  };

  const handleSaveFilters = () => {
    const filters = [];

    if (selectedGroup?.label) {
      filters.push({ key: 'group', label: selectedGroup.label });
    }

    if (selectedChannel?.label) {
      filters.push({ key: 'channel', label: selectedChannel.label });
    }

    if (selectedType?.label) {
      filters.push({ key: 'section', label: selectedType.label });
    }

    if (selectedStartDate) {
      filters.push({
        key: 'startDate',
        label: `From: ${selectedStartDate.toLocaleDateString()}`,
      });
    }

    if (selectedEndDate) {
      filters.push({
        key: 'endDate',
        label: `To: ${selectedEndDate.toLocaleDateString()}`,
      });
    }
    toggleFilterDrawer(false);
    setSavedFilters(filters);
  };

  const handleRemoveFilter = (keyToRemove) => {
    setSavedFilters((prev) => keyToRemove === 'all' ? [] : prev.filter((f) => f.key !== keyToRemove));

    if (keyToRemove === 'group' || keyToRemove === 'all') setSelectedGroup('');
    if (keyToRemove === 'channel' || keyToRemove === 'all') setSelectedChannel('');
    if (keyToRemove === 'section' || keyToRemove === 'all') setSelectedType('');
    if (keyToRemove === 'startDate' || keyToRemove === 'all') setSelectedStartDate(null);
    if (keyToRemove === 'endDate' || keyToRemove === 'all') setSelectedEndDate(null);
  };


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
            label="Groups"
            value={selectedGroup}
            onChange={(event) => setSelectedGroup(event.target.value)}
            options={groups}
            loading={loadingDropdowns}
          />

          <UiComponents.CustomSelect
            label="Publications"
            value={selectedChannel}
            onChange={(event) => setSelectedChannel(event.target.value)}
            options={channels}
            loading={loadingDropdowns}
          />

          <UiComponents.CustomSelect
            label="Section"
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
            options={sections}
            loading={loadingDropdowns}
          />
          <Box sx={{ display: 'flex', gap: 4 }}>
            <UiComponents.CustomDatePicker
              label="Start Date"
              placeholder="Select Date"
              size="large"
              value={selectedStartDate}
              onChange={(newDate) => {
                const rawDate = newDate?.target?.value ?? newDate;
                const parsedDate = new Date(rawDate);
                setSelectedStartDate(parsedDate);
              }}
            />
            <UiComponents.CustomDatePicker
              label="End Date"
              placeholder="Select Date"
              size="large"
              value={selectedEndDate}
              onChange={(newDate) => {
                const rawDate = newDate?.target?.value ?? newDate;
                const parsedDate = new Date(rawDate);
                setSelectedEndDate(parsedDate);
              }}
            />
          </Box>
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
            // onClick={handleResetFilters}
            onClick={() => handleRemoveFilter('all')}
          >
            Reset
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
            onClick={handleSaveFilters}
          >
            Save
          </UiComponents.CustomButton>
        </Box>
      </UiComponents.CustomDrawer>

      <Box
        className="topPageFilters"
        mb={4}
        sx={{
          display: 'block !important',
        }}
      >
        <Box
          className="innerSearch"
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'flex-start',
            margin: '10px',
          }}
        >
          <Box className={'leftHeadActions'}>
            <Box
              sx={{
                width: '105px !important',
                textAlign: 'center',
                display: 'flex',
                gap: 2,
                alignItems: 'flex-end',
              }}
            >
              <UiComponents.CustomButton
                variant="text"
                color="secondary"
                size="large"
                onClick={() => toggleFilterDrawer(true)}
                startIcon={<Filter size={16} />}
              >
                Filters
              </UiComponents.CustomButton>
              {savedFilters.length > 0 && (
                <Box
                  display="flex"
                  // flexWrap="wrap"
                  gap={2}
                  mb={3}
                  justifyContent="flex-end"
                  pr={2}
                >
                  {savedFilters.map((filter, index) => (
                    <UiComponents.CustomBadge
                      key={index}
                      label={filter.label}
                      onDelete={() => handleRemoveFilter(filter.key)}
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                  <UiComponents.CustomBadge
                    label="Reset All"
                    onDelete={() => handleRemoveFilter('all')}
                    color="primary"
                      variant="outlined"
                  />
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Box>

      <Box
        className="topPageFilters"
        mb={7}
        sx={{
          display: 'block !important',
        }}
      >
        <Box className="innerSearch ">
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            <Grid
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
              }}
            >
              <Box
                className="calenderFilterTab"
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <Box
                  className="calenderFilterbtn"
                  sx={{
                    display: 'inline-flex',

                    '& > *': {
                      borderBottom: '1px solid #DCDEE6',
                      borderRadius: '0',
                    },
                  }}
                >
                  <Box>
                    {btnFilterList.map((btn) => (
                      <UiComponents.CustomButton
                        key={btn.id}
                        variant="text"
                        size="medium"
                        className={activeButton === btn.id ? 'active' : ''}
                        onClick={() => handleButtonClick(btn.id)}
                      >
                        {btn.label}
                        <UiComponents.CustomBadge
                          label={btn.count}
                          color=""
                          variant="text"
                        />
                      </UiComponents.CustomButton>
                    ))}
                  </Box>
                </Box>
                <Box
                  sx={{
                    marginLeft: '4px',
                  }}
                >
                </Box>
              </Box>
            </Grid>

            
          </Box>
        </Box>
      </Box>
    </>
  );
};

Filters.propTypes = {
  filterDrawerOpen: PropTypes.bool.isRequired,
  toggleFilterDrawer: PropTypes.func.isRequired,
  activeButton: PropTypes.string.isRequired,
  btnFilterList: PropTypes.array.isRequired,
  handleButtonClick: PropTypes.func.isRequired,
};
export default Filters;
