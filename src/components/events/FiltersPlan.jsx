import { Box, Drawer, Typography, Chip } from '@mui/material';
import { Filter, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getChannels, getSection } from '../../api/digitalBuilder';
import { getGroups } from '../../api/stories';
import * as UiComponents from '../ui';

const FiltersPlan = ({
  filterDrawerOpen,
  toggleFilterDrawer,
  selectedGroup,
  setSelectedGroup,
  selectedChannel,
  setSelectedChannel,
  selectedType,
  setSelectedType,
  selectedStartDate,
  setSelectedStartDate,
  selectedEndDate,
  setSelectedEndDate,
  searchTerm,
  onSave,
}) => {
  // const [selectedGroup, setSelectedGroup] = useState(null);
  // const [selectedChannel, setSelectedChannel] = useState(null);
  // const [selectedType, setSelectedType] = useState(null);
  // const [selectedStartDate, setSelectedStartDate] = useState(() => {
  //   const today = new Date();
  //   const oneMonthAgo = new Date(today);
  //   oneMonthAgo.setMonth(today.getMonth() - 1);
  //   return oneMonthAgo;
  // });
  // const [selectedEndDate, setSelectedEndDate] = useState(() => new Date());
  const [savedFilters, setSavedFilters] = useState([]);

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
    setSelectedGroup(null);
    setSelectedChannel(null);
    setSelectedType(null);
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

    if (searchTerm) {
      filters.push({ key: 'search', label: `Search: ${searchTerm}` });
    }

    setSavedFilters(filters);
    toggleFilterDrawer(false);
    onSave();
  };

  const handleRemoveFilter = (keyToRemove) => {
    setSavedFilters((prev) => prev.filter((f) => f.key !== keyToRemove));

    if (keyToRemove === 'group') setSelectedGroup(null);
    if (keyToRemove === 'channel') setSelectedChannel(null);
    if (keyToRemove === 'section') setSelectedType(null);
    if (keyToRemove === 'startDate') setSelectedStartDate(null);
    if (keyToRemove === 'endDate') setSelectedEndDate(null);
    onSave();
  };

  return (
    <>
      {/* FILTER DRAWER */}
      <Drawer
        anchor="right"
        open={filterDrawerOpen}
        onClose={() => toggleFilterDrawer(false)}
      >
        <div className="drawerMain filterDrawer">
          <Box
            className="filter-top-event"
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h5" fontWeight={700} letterSpacing="-0.5px">
              Filters
            </Typography>
            <UiComponents.CustomIconButton
              onClick={() => toggleFilterDrawer(false)}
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

            <Box display="flex" gap={4}>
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
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <UiComponents.CustomButton
              variant="outlined"
              color="primary"
              size="large"
              onClick={handleResetFilters}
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
        </div>
      </Drawer>

      {/* TOP FILTER BUTTON + CHIPS */}
      <Box className="topPageFilters" mb={4}>
        <Box className="innerSearch" display="flex" alignItems="flex-start">
          <Box
            className="leftHeadActions"
            display="flex"
            alignItems="center"
            gap={2}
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
              <Box display="flex" gap={2}>
                {savedFilters.map((filter) => (
                  <Chip
                    key={filter.key}
                    label={filter.label}
                    onDelete={() => handleRemoveFilter(filter.key)}
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default FiltersPlan;
