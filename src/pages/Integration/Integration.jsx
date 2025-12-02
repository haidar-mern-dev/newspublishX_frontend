import { Box, CircularProgress, Container } from '@mui/material';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import Header from 'components/common/Header';

import { changeActivateStatus, integrationCategories } from '../../api/admin';
import IntegrationsFilter from '../../components/integrations/IntegrationsFilter';
import IntegrationsGrid from '../../components/integrations/IntegrationsGrid';
import IntegrationsList from '../../components/integrations/IntegrationsList';

const Integration = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [listStyle, setListStyle] = useState('list');
  const [loading, setLoading] = useState(true);
  const [integrationData, setIntegrationData] = useState([]);
  const [allIntegrations, setAllIntegrations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState(null);

  const fetchIntegrationCategories = async () => {
    try {
      const data = await integrationCategories();
      if (data.success) {
        setIntegrationData(data?.data);
        setAllIntegrations(getAllIntegrations(data?.data));
        setCategories(getCategories(data?.data));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching integration categories:', error);
      setLoading(false);
    }
  };
  useEffect(() => {
    setBreadcrumps([
      { label: 'Settings', to: '' },
      { label: 'Integrations', to: '' },
    ]);

    fetchIntegrationCategories();
  }, []);

  const getAllIntegrations = (data) => {
    let allIntegrations = [];
    data.forEach((category) => {
      allIntegrations = [...allIntegrations, ...category.integrations];
    });
    return allIntegrations;
  };

  const getCategories = (data) => {
    return data.map((category) => ({
      id: category.id,
      title: category.title,
    }));
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
  };
  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleActivateStatusChange = async (integrationId, status) => {
    const payload = {
      integration_id: integrationId,
      enable: status === true ? false : true,
    };
    try {
      const response = await changeActivateStatus(payload);
      if (response.success) {
        toast.success('Status updated successfully');
        fetchIntegrationCategories();
      }
    } catch (error) {
      console.error('Error updating integration status:', error);
    }
  };

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
  };

  return (
    <>
      <Header title="Integrations" breadcrumbs={breadcrumbs}></Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <IntegrationsFilter
            setListStyle={setListStyle}
            listStyle={listStyle}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            setSearchQuery={setSearchQuery}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            onStatusChange={handleStatusChange}
          />

          {loading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="100vh"
            >
              <CircularProgress />
            </Box>
          ) : (
            <>
              {listStyle === 'list' && (
                <IntegrationsList
                  data={integrationData}
                  categories={categories}
                  integrations={allIntegrations}
                  selectedCategory={selectedCategory}
                  searchQuery={searchQuery}
                  handleActivateStatusChange={handleActivateStatusChange}
                  selectedStatus={selectedStatus}
                />
              )}
              {listStyle === 'grid' && (
                <IntegrationsGrid
                  data={integrationData}
                  selectedCategory={selectedCategory}
                  searchQuery={searchQuery}
                  handleActivateStatusChange={handleActivateStatusChange}
                  selectedStatus={selectedStatus}
                />
              )}
            </>
          )}
        </>
      </Container>
    </>
  );
};

export default Integration;
