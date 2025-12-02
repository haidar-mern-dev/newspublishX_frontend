import { Box, Grid, Stack } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Download, Filter, X } from 'lucide-react';
import PropTypes from "prop-types";
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { endPoints } from '../../api/endpoints';
import { getApiCallSafe } from '../../api/methods';
import { setDropdownAuthorsList, setDropdownChannelsList, setDropdownSectionList, setStoryStatusList } from '../../store/actions/dropdownActions';
import {
  CustomBadge,
  CustomButton,
  CustomDatePicker,
  CustomDrawer,
  CustomRadio,
  CustomSelect
} from '../ui';

const AuthorsDetailedReportFilters = ({ isAuthor2 = false, setFormattedFilters = () => { } }) => {
  const {
    channels = [],
    sections = [],
    authors = [],
    statuses = [],
  } = useSelector((state) => state.dropdown.dropdownData);

  const dispatch = useDispatch();

  const [badges, setBadges] = useState([]);
  const [filterDrawerOpen, toggleFilterDrawer] = useState(true);
  const [formData, setFormData] = useState({
    channel_id: '',
    section_id: '',
    start_date: null,
    end_date: null,
    author_type: 'all',
    author_type_all: 'Internal',
    author_ids: [],
  });

  const fetchChannels = async () => {
    const res = await getApiCallSafe(
      endPoints.admin.getAdminChannelsList
    )
    if (res?.success) {
      dispatch(setDropdownChannelsList(res?.data));
    }
  };

  const fetchSections = async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getAllSections);
      dispatch(setDropdownSectionList(res.data));
    } catch (error) {
      console.log('something went wrong while fetching section', error);
    }
  };

  const fetchAuthors = async () => {
    try {
      const res = await getApiCallSafe(endPoints.storiesPrepare.allowedAuthors);
      dispatch(setDropdownAuthorsList(res.data));
    } catch (error) {
      console.log('something went wrong while fetching authors', error);
    }
  };

  const fetchStatuses = async () => {
    try {
      const res = await getApiCallSafe(endPoints.stories.statusOptions);
      dispatch(setStoryStatusList(res.data));
    } catch (error) {
      console.log('something went wrong while fetching status', error);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (Array.isArray(value)) {
      const selectedOptions = value?.map((item) => ({
        value: item.value, // ID
        label: item.label, // Label
      }));
      setFormData((prev) => ({
        ...prev,
        [name]: selectedOptions,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: {
          value: value.value, // ID
          label: value.label, // Label
        },
      }));
    }
  };

  useEffect(() => {
    if (channels?.length === 0)
      fetchChannels();
    if (sections?.length === 0)
      fetchSections();
    if (authors?.length === 0)
      fetchAuthors();
    if (statuses?.length === 0)
      fetchStatuses();
  }, []);

  useEffect(() => {
    if (formData.author_type === 'all') {
      setFormData((prev) => ({
        ...prev,
        author_ids: []
      }))
    }
    if (formData.author_type === 'choose') {
      setFormData((prev) => ({
        ...prev,
        author_type_all: ''
      }))
    }
  }, [formData.author_type])

  const handleSave = (e) => {
    e.preventDefault();
    // setLoading(true);

    const items = [];
    if (formData.channel_id?.label) items.push({ key: 'channel_id', label: formData.channel_id.label });
    if (formData.section_id?.label) items.push({ key: 'section_id', label: formData.section_id.label });
    // if (formData.start_date) items.push({ key: 'start_date', label: `From: ${formData.start_date}` });
    // if (formData.end_date) items.push({ key: 'end_date', label: `To: ${formData.end_date}` });
    if (formData.author_type_all) items.push({ key: 'author_type_all', label: formData.author_type_all });
    if (formData.author_ids?.length) {
      formData.author_ids.forEach((author) => {
        items.push({ key: `author_ids_${author.value}`, label: author.label });
      });
    }

    setBadges(() => items);
    setFormattedFilters(formData);
    toggleFilterDrawer(false);
  };


  // Remove an individual filter by its key
  const handleRemoveFilter = (e, key) => {
    e.preventDefault();
    setFormData(prev => ({
      ...prev,
      // reset arrays to empty array, radios/text to empty string,
      // dates to null, author_type back to 'all'
      [key]:
        key === 'author_ids'
          ? []
          : key === 'author_type'
            ? 'all'
            : key === 'author_type_all' || key === 'channel_id' || key === 'section_id'
              ? ''
              // : key === 'start_date' || key === 'end_date'
              //   ? null
              : ''
    }));
    handleSave(e);
  };


  return (
    <>
      <CustomDrawer
        title="Filters"
        open={filterDrawerOpen}
        handleClose={() => toggleFilterDrawer(false)}
      >
        <form onSubmit={handleSave}>
          <Box
            className="filter-scroll"
            display="flex"
            flexDirection="column"
            gap={5}
          >
            <CustomSelect
              label="Channel"
              name="channel_id"
              value={formData.channel_id}
              onChange={handleChange}
              options={channels?.map(
                (channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }
                ))}
              required={true}
            />
            <CustomSelect
              label="Section"
              value={formData.section_id}
              name="section_id"
              onChange={handleChange}
              options={sections?.map((section) => ({
                value: section.SEC_ID,
                label: section.SEC_NAME,
              }))}
            />
            <CustomSelect
              label={isAuthor2 ? 'Story Status' : 'Status'}
              value={formData.status_id}
              // =========================================== check name 
              onChange={handleChange}
              options={statuses?.map((status) => ({
                value: status.STA_ID,
                label: status.STA_NAME,
              })) || []
              }
            />

            <CustomRadio
              id="radioName"
              name="author_type"
              label="Authors"
              required={true}
              options={[
                { value: 'all', label: 'All' },
                { value: 'choose', label: 'Choose' },
              ]}
              // value={2}
              value={formData.author_type}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  author_type: e.target.value
                }))
              }}
              groupStyles={{
                flexDirection: 'row',
                marginLeft: '-7px'
              }}
            />
            {formData.author_type === 'all' && (
              <CustomRadio
                id="radioName"
                requi
                name="author_type_all"
                options={[
                  { value: 'Internal', label: 'Internal Authors' },
                  { value: 'External', label: 'External Authors' },
                ]}
                value={formData.author_type_all}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    author_type_all: e.target.value
                  }))
                }}
                groupStyles={{
                  flexDirection: 'row',
                  marginLeft: '-7px'
                }}
              />
            )}
            {formData.author_type === 'choose' && (
              <CustomSelect
                label='Authors'
                name='author_ids'
                isMultiple={true}
                value={formData.author_ids}
                onChange={handleChange}
                options={authors?.map((item) => ({
                  value: item.a_id,
                  label: item.name,
                }))}
              />
            )}
          </Box>
          <Box
            className="filter-bottom-btn"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <CustomButton
              variant="contained"
              color="primary"
              type="submit"
            >
              Apply
            </CustomButton>
            <CustomButton
              variant="outlined"
              color="primary"
              onClick={() => {
                setFormData(
                  {
                    channel_id: '',
                    section_id: '',
                    start_date: null,
                    end_date: null,
                    author_type: 'all',
                    author_type_all: '',
                    author_ids: [],
                  }
                )
                setBadges([]);
              }}
            >
              Reset
            </CustomButton>
          </Box>
        </form>


      </CustomDrawer >

      <Box className="topPageFilters article-report-filter">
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
              }}
            >
              <CustomButton
                variant="text"
                color="secondary"

                onClick={() => toggleFilterDrawer(true)}
                startIcon={<Filter size={16} />}
                fullWidth
              >
                Filters
              </CustomButton>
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
            <CustomDatePicker
              onChange={(e) => {
                setFormData(prev => ({ ...prev, start_date: e.target.value }))
                setFormattedFilters(prev => ({ ...prev, start_date: e.target.value }))
              }}
              name="date"
              label=""
              placeholder="From"
              value={null}
            />
          </Grid>
          <Grid>
            <CustomDatePicker
              onChange={(e) => {
                setFormData(prev => ({ ...prev, end_date: e.target.value }))
                setFormattedFilters(prev => ({ ...prev, end_date: e.target.value }))
              }}
              name="date"
              label=""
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

              startIcon={<Download size={16} />}
            >
              Export
            </CustomButton>
          </Box>
        </Box>
      </Box>
      <Box sx={{ m: 3 }}>
        <Stack direction="row" spacing={1}>
          {badges.map((filter) => (
            <CustomBadge
              key={filter.key}
              label={filter.label}
              variant="outlined"
              color="secondary"
              deleteIcon={<X />}
              onDelete={(e) => handleRemoveFilter(e, filter.key)}
            />
          ))}
        </Stack>
      </Box>
    </>
  );
};

AuthorsDetailedReportFilters.propTypes = {
  isAuthor2: PropTypes.bool.isRequired,
  setFormattedFilters: PropTypes.func.isRequired,
};

export default AuthorsDetailedReportFilters;
