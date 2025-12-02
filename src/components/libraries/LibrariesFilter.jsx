import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Filter } from 'lucide-react';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
import * as UiComponents from '../ui';

const LibrariesFilter = ({ setTemplatesUploadModal }) => {
  const [category, setCategory] = React.useState([]);
  const [channel, setChannel] = React.useState([]);
  const [section, setSection] = React.useState([]);
  const [page, setPage] = React.useState([]);
  const [templateType, setTemplateType] = React.useState([]);
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);

  const channelOptions = [{ value: 'Layoutprint', label: 'Layoutprint' }];
  const pageOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

  const categoryOptions = [
    { value: 'Page Libraries', label: 'Page Libraries' },
    { value: 'Templates', label: 'Templates' },
  ];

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

  const templateTypesOptions = [
    { value: 'Template', label: 'Template' },
    { value: 'Template 1', label: 'Template 1' },
    { value: 'Content Type', label: 'Content Type' },
  ];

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
            label="Category"
            size="large"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            options={categoryOptions}
          />

          <UiComponents.CustomSelect
            label="Channel"
            size="large"
            value={channel}
            onChange={(event) => setChannel(event.target.value)}
            options={channelOptions}
          />

          <UiComponents.CustomSelect
            label="Section"
            size="large"
            value={section}
            onChange={(event) => setSection(event.target.value)}
            options={sectionOptions}
          />

          <UiComponents.CustomSelect
            label="Page"
            size="large"
            value={page}
            onChange={(event) => setPage(event.target.value)}
            options={pageOptions}
          />

          <UiComponents.CustomSelect
            label="Template Types"
            size="large"
            value={templateType}
            onChange={(event) => setTemplateType(event.target.value)}
            options={templateTypesOptions}
          />

          <UiComponents.CustomInput
            label="Reference No."
            id="inputName"
            size="large"
          />
          <UiComponents.CustomInput label="Name" id="inputName" size="large" />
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
          >
            Reset
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
          >
            Apply
          </UiComponents.CustomButton>
        </Box>
      </UiComponents.CustomDrawer>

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
              <UiComponents.CustomButton
                variant="text"
                color="secondary"
                size="large"
                onClick={() => toggleFilterDrawer(true)}
                startIcon={<Filter size={16} />}
                fullWidth
              >
                Filters
              </UiComponents.CustomButton>
            </Grid>
          </Box>
        </Box>
      </Box>
    </>
  );
};

LibrariesFilter.propTypes = {
  setTemplatesUploadModal: PropTypes.func.isRequired,
};

export default LibrariesFilter;
