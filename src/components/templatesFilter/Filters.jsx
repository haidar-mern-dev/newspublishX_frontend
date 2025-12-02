import { Box, Grid } from '@mui/material';
import 'assets/scss/Filters.scss';
import { Filter } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { endPoints } from '../../api/endpoints';
import { getApiCallSafe } from '../../api/methods';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import { CONTENT_TYPE_LABELS } from '../../utils/print/printUtils';
import * as UiComponents from '../ui';

const Filters = ({ filters, setFilters, handleReset }) => {  
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);
  const [templateTypes, setTemplateTypes] = useState([]);
  const [localFilters, setLocalFilters] = useState(filters);
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);

  useEffect(() => {
    if (!dropdownData.channels.length || !dropdownData.sections.length || !dropdownData.pageNumbers.length) {
      dispatch(fetchDropdownData());
    }
  }, [dispatch, dropdownData]);

  const channelOptions = dropdownData.channels?.map((channel) => ({
    value: channel.PUB_ID,
    label: channel.PUB_NAME,
  })) || [];

  const sectionOptions = dropdownData.sections?.map((section) => ({
    value: section.SEC_ID,
    label: section.SEC_NAME,
  })) || [];
  
  const pageOptions = dropdownData.pageNumbers?.map((page) => ({
    value: page.value,
    label: page.title,
  })) || [];
  

  const handleChangeFilter = (event) => {
    setLocalFilters({ ...localFilters, [event.target.name]: event.target.value });
  };

  const handleInputChange = (event) => {
    setLocalFilters({ ...localFilters, [event.target.name]: event.target.value });
  };

  const handleApply = () => {
    setFilters(localFilters);
    toggleFilterDrawer(false);
  };

  const handleResetLocal = () => {
    const resetFilters = {
      category: null,
      channel_id: null,
      section_id: null,
      page: null,
      templateType: null,
      referenceNo: '',
      description: '',
      name: ''
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    handleReset();
  };

  const fetchTemplateOptions = async () => {
    const response = await getApiCallSafe(endPoints.templates.templateTypes, {});
    const rawTemplateTypes = response.data.map((item) => ({
        value: item.id,
        label: item.template_type_name,
      }))
    setTemplateTypes(rawTemplateTypes);
  };

  useEffect(() => {
    fetchTemplateOptions();
  }, []);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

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
            value={localFilters.category}
            onChange={handleChangeFilter}
            options={CONTENT_TYPE_LABELS}
            name="category"
          />

          <UiComponents.CustomSelect
            label="Channel"
            size="large"
            value={localFilters.channel_id}
            onChange={handleChangeFilter}
            options={channelOptions}
            name="channel_id"
          />

          <UiComponents.CustomSelect
            label="Section"
            size="large"
            value={localFilters.section_id}
            onChange={handleChangeFilter}
            options={sectionOptions}
            name="section_id"
          />

          <UiComponents.CustomSelect
            label="Page"
            size="large"
            value={localFilters.page}
            onChange={handleChangeFilter}
            options={pageOptions}
            name="page"
          />

          <UiComponents.CustomSelect
            label="Template Types"
            size="large"
            value={localFilters.templateType}
            onChange={handleChangeFilter}
            options={templateTypes}
            name="templateType"
          />

          <UiComponents.CustomInput
            label="Reference No."
            name="referenceNo"
            size="large"
            value={localFilters.referenceNo}
            onChange={handleInputChange}
          />

          <UiComponents.CustomTextarea
            label="Description"
            name="description"
            minRows={3}
            value={localFilters.description}
            onChange={handleInputChange}
          />

          <UiComponents.CustomInput 
            label="Name" 
            name="name" 
            size="large"
            value={localFilters.name}
            onChange={handleInputChange}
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
            onClick={handleResetLocal}
          >
            Reset
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
            onClick={handleApply}
          >
            Apply
          </UiComponents.CustomButton>
        </Box>
      </UiComponents.CustomDrawer>

      <Box className="topPageFilters template-filter">
        <Box
          mb={4}
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start', }}
        >
          <Box className={'leftHeadActions'}>
            <Grid
              sx={{
                width: '95px !important',
                textAlign: 'center',
                marginRight: '0px !important'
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

Filters.propTypes = {
  filters: PropTypes.object.isRequired,
  setFilters: PropTypes.func.isRequired,
  handleReset: PropTypes.func.isRequired,
};

export default Filters;
