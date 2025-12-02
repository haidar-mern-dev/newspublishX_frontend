import { Box, ButtonGroup, Grid, Typography } from '@mui/material';
import 'assets/scss/Filters.scss';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { useState } from 'react';
import palette from '../../../theme/palette';
import * as UiComponents from '../../ui';

const TrackAdFilters = ({ listStyle, setListStyle }) => {
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);
  const [category, setCategory] = useState([]);
  const [statuss, setStatuss] = useState([]);
  const [page, setPage] = useState([]);
  const [channel, setChannel] = useState([]);
  const [agency, setAgency] = useState([]);
  const [publication, setPublication] = useState([]);
  

  const channelOptions = [
    { value: 'Layoutprint', label: 'Layoutprint' },
  ];
  const categoryOptions = [
    { value: 'Astrology', label: 'Astrology' },
    { value: 'Buisness', label: 'Buisness' },
    { value: 'Computer', label: 'Computer' },
    { value: 'Lost Found', label: 'Lost Found' },
    { value: 'Services', label: 'Services' },
    { value: 'tt', label: 'tt' },
    { value: 'Vehicles', label: 'Vehicles' },
  ];
  const statussOptions = [    
    { value: 'Cancelled', label: 'Cancelled' },
    { value: 'For Publishing', label: 'For Publishing' },
    { value: 'New', label: 'New' },
    { value: 'Old', label: 'Old' },
    { value: 'Published', label: 'Published' },
  ];

  const agencyOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];
  const pageOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];
  const publicationOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

  return (
    <>
      <UiComponents.CustomDrawer
        open={filterDrawerOpen}
        title="Filters"
        handleClose={() => toggleFilterDrawer(false)}
      >
        <Box
          className="filter-scroll"
          display="flex"
          flexDirection="column"
          gap={5}
        >
          <UiComponents.CustomSelect
            label="Channel
"
            size="large"
            value={channel}
            onChange={(event) => setChannel(event.target.value)}
            options={channelOptions}
          />

          <UiComponents.CustomInput
            label="Ad Number"
            size="large"
          />

          <UiComponents.CustomSelect
            label="Category"
            size="large"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            options={categoryOptions}
          />

          <UiComponents.CustomSelect
            label="Status"
            size="large"
            value={statuss}
            onChange={(event) => setStatuss(event.target.value)}
            options={statussOptions}
          />

          <UiComponents.CustomInput label="company" size="large" />

          <UiComponents.CustomSelect
            label="Agency"
            size="large"
            value={agency}
            onChange={(event) => setAgency(event.target.value)}
            options={agencyOptions}
          />

          <UiComponents.CustomInput label="Representative" size="large" />

          <UiComponents.CustomSelect
            label="Page"
            size="large"
            value={page}
            onChange={(event) => setAgency(event.target.value)}
            options={pageOptions}
          />

          <UiComponents.CustomDatePicker
            label=""
            size="large"
            placeholder="From"
          />

          <UiComponents.CustomDatePicker
            label=""
            size="large"
            placeholder="To"
          />

          <Box className="ar-radio-lists">
            <UiComponents.CustomRadio
              label=""
              id="radioName"
              name="radioName"
              options={[
                { value: '1', label: 'Date Created' },
                { value: '2', label: 'Date Published' },
              ]}
              groupStyles={{
                flexDirection: 'row',
                marginLeft: '-7px',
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
            variant="contained"
            color="primary"
            size="large"
          >
            Apply
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            size="large"
          >
            Reset
          </UiComponents.CustomButton>
        </Box>
      </UiComponents.CustomDrawer>

      <Box className="topPageFilters adsFilter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Grid>
              <UiComponents.CustomSearchBar />
            </Grid>

            {listStyle === 'list' && (
              <>
                <Grid>
                  <UiComponents.CustomSelect
                    label=""
                    placeholder="Select Page"
                    size="large"
                    value={page}
                    onChange={(event) => setPage(event.target.value)}
                    options={pageOptions}
                  />
                </Grid>

                <Grid>
                  <UiComponents.CustomSelect
                    label=""
                    placeholder="Select Publication"
                    size="large"
                    value={publication}
                    onChange={(event) => setPublication(event.target.value)}
                    options={publicationOptions}
                  />
                </Grid>
                <Grid
                  sx={{
                    width: 'auto !important',
                  }}
                >
                  <UiComponents.CustomButton
                    variant="contained"
                    size="large"
                    className="btn-filter-icons"
                  >
                    Remove Ads
                  </UiComponents.CustomButton>
                </Grid>
              </>
            )}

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
                width: '95px !important',
                textAlign: 'center',
              }}
            >
              <UiComponents.CustomButton
                variant="text"
                color="secondary"
                size="large"
                onClick={() => toggleFilterDrawer(true)}
                startIcon={<Filter size={16} />}
                className="btn-filter-icons"
              >
                Filters
              </UiComponents.CustomButton>
            </Grid>

            <Grid
              sx={{
                width: 'auto !important',
              }}
            >
              <Typography
                variant="body2"
                className="paginationResult"
                sx={{
                  letterSpacing: '-0.25px',
                }}
              >
                Found 24 results
              </Typography>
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
              <UiComponents.CustomGridToggle
                listStyle={listStyle}
                setListStyle={setListStyle}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default TrackAdFilters;
