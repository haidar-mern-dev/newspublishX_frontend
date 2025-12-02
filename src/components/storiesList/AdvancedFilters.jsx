import { Box, Button, Typography, Checkbox, FormControlLabel, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import ReusableModal from '../common/ReusableModal';
import { CustomInput, CustomSelect } from '../ui';

const AdvancedFilters = ({
  advancedFilterOpen,
  toggleAdvancedFilter,
  onSave,
  currentAdvancedFilters,
}) => {
  const [formData, setFormData] = useState({
    algorithm: { value: 'exact', label: 'Exact' },
    name: '',
    headline: '',
    shortTitle: '',
    byline: '',
    body: '',
    npId: '',
    webId: '',
    // searchIn: '',
    searchInsideFilters: false,
    // filters: '',
    // dashboardDisplay: false,
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    // if (name === 'searchInsideFilters' && type === 'checkbox' && !checked) {
    //   setFormData((prev) => ({
    //     ...prev,
    //     searchInsideFilters: false,
    //     npId: '',
    //   }));
    //   return;
    // }

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Helper function to determine if a field should be disabled
  const isFieldDisabled = (fieldName) => {
    const textFields = ['name', 'headline', 'shortTitle', 'byline', 'body', 'npId', 'webId'];

    // if (fieldName === 'npId' && formData.searchInsideFilters) {
    //   return false;
    // }

    const hasOtherFieldValue = textFields
      .filter(field => field !== fieldName)
      .some(field => formData[field] && formData[field].trim() !== '');

    if (hasOtherFieldValue) {
      return true;
    }

    return false;
  };

  const handleSave = () => {
  
    const fieldMapping = {
      name: 'name',
      headline: 'title',
      shortTitle: 'subtitle',
      byline: 'byline',
      body: 'body',
      webId: 'web_id',
      npId: 'np_id',
    };

    let searchIn = null;
    for (const [fieldName, apiFieldName] of Object.entries(fieldMapping)) {
      if (formData[fieldName] && formData[fieldName].trim() !== '') {
        searchIn = {
          key: apiFieldName,
          value: formData[fieldName].trim(),
          mode: formData.algorithm.value,
        };
        break;
      }
    }

    const payload = {
      algorithm: formData.algorithm,
      searchInsideFilters: formData.searchInsideFilters,
    };

    // Add search_in only if a field has a value
    if (searchIn) {
      payload.search_in = searchIn;
    }

    onSave(payload);
    toggleAdvancedFilter(false);
  };

  const handleReset = () => {
    setFormData({
      algorithm: { value: 'exact', label: 'Exact' },
      name: '',
      headline: '',
      shortTitle: '',
      byline: '',
      body: '',
      npId: '',
      webId: '',
      // searchIn: '',
      searchInsideFilters: false,
      // filters: '',
      // dashboardDisplay: false,
    });
  };

  const handleCancel = () => {
    setFormData({
      algorithm: { value: 'exact', label: 'Exact' },
      name: '',
      headline: '',
      shortTitle: '',
      byline: '',
      body: '',
      npId: '',
      webId: '',
      searchInsideFilters: false,
    });
    toggleAdvancedFilter(false);
  };


  return (
    <>
      <ReusableModal
        open={advancedFilterOpen}
        handleClose={handleCancel}
        title="Advanced Filters"
        size={720}
      >
        <Box sx={{ padding: '9px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Algorithm Dropdown */}
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <CustomSelect
                label="Algorithm"
                name="algorithm"
                value={formData.algorithm}
                onChange={handleChange}
                options={[
                  { value: 'exact', label: 'Exact' },
                  { value: 'fuzzy', label: 'Fuzzy' },
                  { value: 'semantic', label: 'Semantic' },
                ]}
                placeholder="Exact"
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomInput
                label='Name'
                name='name'
                onChange={handleChange}
                value={formData.name}
                disabled={isFieldDisabled('name')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomInput
                label='Headline'
                name='headline'
                onChange={handleChange}
                value={formData.headline}
                disabled={isFieldDisabled('headline')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomInput
                label='Short Title'
                name='shortTitle'
                onChange={handleChange}
                value={formData.shortTitle}
                disabled={isFieldDisabled('shortTitle')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomInput
                label='Byline'
                name='byline'
                onChange={handleChange}
                value={formData.byline}
                disabled={isFieldDisabled('byline')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomInput
                label='Body'
                name='body'
                onChange={handleChange}
                value={formData.body}
                disabled={isFieldDisabled('body')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomInput
                label='Np Id'
                name='npId'
                onChange={handleChange}
                value={formData.npId}
                disabled={isFieldDisabled('npId')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomInput
                label='WEB ID'
                name='webId'
                onChange={handleChange}
                value={formData.webId}
                disabled={isFieldDisabled('webId')}
              />
            </Grid>
          </Grid>

          {/* Search Inside Filters Checkbox */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.searchInsideFilters}
                  onChange={handleChange}
                  name="searchInsideFilters"
                  sx={{
                    color: '#2960EC',
                    '&.Mui-checked': {
                      color: '#2960EC',
                    },
                  }}
                />
              }
              label={
                <Typography sx={{ color: '#6B6F80', fontSize: '14px', fontWeight: '400' }}>
                  Search inside Filters
                </Typography>
              }
            />
          </Box>

          {/* Filters Dropdown */}
          {/* <Box sx={{ width: '100%' }}>
            <CustomSelect
              label="Filters"
              name="filters"
              value={formData.filters}
              onChange={handleChange}
              options={[
                { value: 'all', label: 'All' },
                { value: 'published', label: 'Published' },
                { value: 'draft', label: 'Draft' },
                { value: 'archived', label: 'Archived' },
              ]}
              placeholder="All"
              fullWidth
            />
          </Box> */}

          {/* Dashboard Display Checkbox */}
          {/* <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.dashboardDisplay}
                  onChange={handleChange}
                  name="dashboardDisplay"
                  sx={{
                    color: '#2960EC',
                    '&.Mui-checked': {
                      color: '#2960EC',
                    },
                  }}
                />
              }
              label={
                <Typography sx={{ color: '#6B6F80', fontSize: '14px', fontWeight: '400' }}>
                  Dashboard Display
                </Typography>
              }
            />
          </Box> */}

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '24px' }}>
            <Button
              variant="outlined"
              onClick={handleReset}
              sx={{
                padding: '10px 20px',
                border: '1px solid #4375F4',
                color: '#2960EC',
                fontWeight: '600',
                fontSize: '16px',
                '&:hover': {
                  border: '1px solid #4375F4',
                  backgroundColor: 'transparent',
                },
              }}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              sx={{
                padding: '10px 20px',
                backgroundColor: '#2960EC',
                color: 'white',
                fontWeight: '600',
                fontSize: '16px',
                '&:hover': {
                  backgroundColor: '#2960EC',
                },
              }}
            >
              Search
            </Button>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

AdvancedFilters.propTypes = {
  advancedFilterOpen: PropTypes.bool.isRequired,
  toggleAdvancedFilter: PropTypes.func.isRequired,
  onSave: PropTypes.func,
  currentAdvancedFilters: PropTypes.object,
};

export default AdvancedFilters; 