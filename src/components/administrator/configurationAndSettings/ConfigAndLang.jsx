import { Grid, Card, Box, CircularProgress } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  fetchConfigData,
  fetchCategoriesDropdownList,
  putConfig,
  postSyncConfig,
  postGenerateConfig,
} from '../../../api/configLang';
import { useError } from '../../../contexts/ErrorContext';
import useDebounce from '../../../hooks/useDebounce';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import { CustomButton, CustomSearchBar, CustomSelect } from '../../ui';
import AddModal from './configAndLangModal/AddModal';

const ConfigAndLang = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [configData, setConfigData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingTable, setLoadingTable] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const [selectedCategory, setSelectedCategory] = useState('');
  const debouncedSelectedCategory = useDebounce(selectedCategory, 300);
  const [categoryDropdown, setCategoryDropdown] = useState([]);
  const {handleApiError} = useError();
  const itemsPerPage = 100;
  const breadCrumbs = [
    { label: 'Settings', to: PATHS.ADMIN_PAGE },
    { label: 'Language Management', to: PATHS.CONFIG_AND_LANG },
  ];

  const fetchData = async (search = '', category = selectedCategory) => {
    setLoadingTable(true);
    const response = await fetchConfigData(search, category, handleApiError);
    if (response.success) {
      setConfigData(response.data);
    } else {
      toast.error('No data returned from getConfigurationsCategories');
      console.warn('No data returned from getConfigurationsCategories');
    }
    setLoading(false);
    setLoadingTable(false);
  };

  const fetchCategories = async () => {
    const res = await fetchCategoriesDropdownList(handleApiError);
    const { data } = res || {};
    if (data) {
      setCategoryDropdown(data);
    } else {
      toast.warn('No data returned from getConfigurationsCategories');
      console.warn('No data returned from getConfigurationsCategories');
    }
  };

useEffect(() => {
  setLoading(true);
  fetchData();
  fetchCategories();
}, []);

useEffect(() => {
  fetchData(debouncedSearchTerm);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [debouncedSearchTerm, debouncedSelectedCategory]);

const handleEditClick = (config) => {
  setSelectedConfig(config);
  setIsModalOpen(true);
};

const handleSave = async (values) => {
  setIsSaving(true);
  const response = await putConfig(selectedConfig.arr_index, values.value, handleApiError);
  if (response.success) {
  toast.success('Configuration updated successfully!');
    setIsSaving(false);
    setIsModalOpen(false);
    fetchData();
  }
};

const handleSyncClick = async () => {
  setIsSaving(true);
  const response = await postSyncConfig(handleApiError);
  if (response.success) {
  toast.success('Configuration Synced successfully!');
    fetchData();
  }
  setIsSaving(false);
};

const handleGenerateClick = async () => {
  setIsSaving(true);
  const response = await postGenerateConfig(handleApiError);
  if (!response.success) {
    toast.error('Failed to generate configuration!');
    return;
  }
  toast.success('Configuration Generated successfully!');
  fetchData();
  setIsSaving(false);
};

const totalPages = Math.ceil(configData.length / itemsPerPage);
const paginatedData = useMemo(() => {
  const startIndex = (currentPage - 1) * itemsPerPage;
  return configData.slice(startIndex, startIndex + itemsPerPage);
}, [configData, currentPage, itemsPerPage]);

const columns = [
  {
    label: 'Array Index',
    key: 'arrayIndex',
    render: (value) => value?.arr_index || 'N/A',
  },
  {
    label: 'Value',
    key: 'allowedValues',
    render: (value) =>
     value?.arr_value || 'N/A',
  },
  {
    label: 'Description',
    key: 'description',
    render: (value) =>
    value?.description || 'N/A',
  },
  {
    label: 'Allowed Values',
    key: 'allowedValues',
    render: (value) =>
      value?.arr_value?.length > 20
        ? value.arr_value.slice(0, 20) + '...'
        : value?.arr_value,
  },
  {
    label: 'Recommended Value',
    key: 'recommendedValue',
    render: (value) => value?.recommended_value || 'N/A',
  },
  {
    label: 'Default Value',
    key: 'defaultValue',
    render: (value) =>
      value?.arr_value?.length > 20
        ? value.arr_value.slice(0, 20) + '...'
        : value?.arr_value || 'N/A',
  },
];

if (loading) {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 10,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(255, 255, 255, 0.7)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
      }}
    >
      <CircularProgress />
    </Box>
  );
}

return (
  <>
    <Header title="Language Management" breadcrumbs={breadCrumbs} />
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
      }}
      id="SelectUser"
    >
      <Grid container spacing={3}>
        <Grid item xs={3} sx={{ marginBottom: '16px', mr: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2 }}>
            <CustomButton
              variant="outlined"
              color="primary"
              sx={{ marginTop: '27px' }}
              onClick={handleGenerateClick}
            >
              Generate
            </CustomButton>
            <CustomButton
              variant="outlined"
              color="primary"
              sx={{ marginTop: '27px' }}
              onClick={() => fetchData()}
            >
              Refresh
            </CustomButton>

            <CustomButton
              variant="outlined"
              color="primary"
              sx={{ marginTop: '27px' }}
              onClick={handleSyncClick}
            >
              Sync
            </CustomButton>

            <CustomButton
              variant="outlined"
              color="primary"
              sx={{ marginTop: '27px' }}
              onClick={() => {
                if (searchTerm) {
                  setSearchTerm('');
                } else {
                  fetchData();
                }
              }}
            >
              Validate
            </CustomButton>
          </Box>
        </Grid>
        <Grid item xs={3} sx={{ mt: '28px' }}>
          <CustomSearchBar
            value={searchTerm}
            size="medium"
            onChange={e => setSearchTerm(e.target.value)}
          />
        </Grid>
        <Grid item xs={3}>
          <CustomSelect
            isMultiple={false}
            name="category"
            label="Category"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value)
            }}
            options={categoryDropdown.map((category) => ({
              value: category.id,
              label: category.label,
            }))}
            minWidth={200}
          />
        </Grid>
      </Grid>
    </Card>
    {
      loadingTable ? (
        <Box
          sx={{
            position: 'absolute',
            top: 10,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(255, 255, 255, 0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          <CircularProgress />
        </Box>
      ) : <TableComponent
        columns={columns}
        data={paginatedData}
        isDelete={false}
        hasAction={true}
        onEdit={handleEditClick}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(event, page) => {
          event.preventDefault();
          setCurrentPage(page);
        }}
        itemsPerPage={itemsPerPage}
        totalItems={configData.length}
        columnWidths={{
          arrayIndex: '180px',
          allowedValues: '200px',
          description: '300px',
          recommendedValue: '150px',
          defaultValue: '200px',
        }}
        enableTextWrap={true}
      />
    }
    <AddModal
      isModalOpen={isModalOpen}
      setIsModalOpen={setIsModalOpen}
      handleSave={handleSave}
      selectedConfig={selectedConfig}
      isSaving={isSaving}
    />
  </>
);
};

export default ConfigAndLang;
