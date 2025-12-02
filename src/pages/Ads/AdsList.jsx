import { Box, Container } from '@mui/material';

import 'assets/scss/Form.scss';
import { useEffect, useState } from 'react';

import { getAdsSearchList, getAdsCategoriesList, getAdsClientList } from '../../api/ads';
import { getPublications, getPageNumbers } from '../../api/stories';
import AdItemGrid from '../../components/adsList/AdItemGrid';
import AdItemList from '../../components/adsList/AdItemList';
import Filters from '../../components/adsList/Filters';
import Header from '../../components/common/Header';
import * as UiComponents from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import { PATHS } from '../../routes/routePaths';
import { transformCategoriesToDropdown, transformClientsToDropdown, transformPublicationsToDropdown, transformPagesToDropdown } from '../../utils/dataTransformers';

const initialFilters = {
  search_query: '',
  publication_id: '',
  page_id: '',
  date_from: '2010-04-01',
  date_to: '2025-05-05',
  company_id: '0',
  category_id: '0',
  date_criteria_search: 'date_created',
};

const AdsList = () => {
  const [adsData, setAdsData] = useState([]);
  const [listStyle, setListStyle] = useState('grid');
  const [categoriesList, setCategoriesList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [clientList, setClientList] = useState([]);
  const [publicationList, setPublicationList] = useState([]);
  const [pageList, setPageList] = useState([]);
  const [pagination, setPagination] = useState({
    total_pages: 1,
    total_items: 0,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState(initialFilters);
  const [selectedItems, setSelectedItems] = useState([]);
  const [breadcrumbs] = useState([
    { label: 'Print', to: PATHS.PRINT },
    { label: 'Ads', to: PATHS.ADS_LIST },
  ]);

  const { handleApiError, showSuccess } = useError();

  /**
   * CLEAN API CALL - No try/catch needed!
   * 
   * Old way:
   * try {
   *   const response = await getApiCall(endpoint);
   *   // handle success
   * } catch (error) {
   *   handleApiError(error); // Redundant!
   * }
   * 
   * New way:
   * const response = await getApiCallSafe(endpoint, params, allowPagination, handleApiError);
   * if (response.success) {
   *   // handle success
   * }
   * // Errors handled automatically!
   */
  
  const getAdsListData = async (filterParams) => {
    setIsLoading(true);
    
    const params = {
      category_id: filterParams.category_id.value || '0',
      company_id: filterParams.company_id.value || '0',
      date_from: filterParams.date_from,
      date_to: filterParams.date_to,
      date_criteria_search: filterParams.date_criteria_search,
      search_query: filterParams.search_query,
      page_id: filterParams.page_id,
      publication_id: filterParams.publication_id.value,
      page: currentPage,
    };

    const response = await getAdsSearchList(params, handleApiError);

    if (response.success) {
      setAdsData(response.data);
      setPagination(response.pagination);
    } else {
      setAdsData([]);
      setPagination({ total_pages: 1, total_items: 0 });
    }
    
    setIsLoading(false);
  };

  const getCategoriesList = async () => {
    const response = await getAdsCategoriesList(handleApiError);

    if (response.success) {
      setCategoriesList(transformCategoriesToDropdown(response.data) || []);
    } else {
      setCategoriesList([]);
    }
  };

  const getClientList = async () => {
    const response = await getAdsClientList(handleApiError);

    if (response.success) {
      setClientList(transformClientsToDropdown(response.data) || []);
    } else {
      setClientList([]);
    }
  };

  const getPublicationList = async () => {
    const response = await getPublications(handleApiError);

    if (response.success) {
      setPublicationList(transformPublicationsToDropdown(response.data) || []);
    } else {
      setPublicationList([]);
    }
  };

  const getPageList = async () => {
    const response = await getPageNumbers(handleApiError);

    if (response.success) {
      setPageList(transformPagesToDropdown(response.data) || []);
    } else {
      setPageList([]);
    }
  };

  const handleFilterApply = async (newFilters) => {
    await getAdsListData(newFilters);
    showSuccess('Filters applied');
  };

  const handleFilterReset = async () => {
    setFilters(initialFilters);
    await getAdsListData(initialFilters);
    showSuccess('Filters reset');
  };

  const handlePageChange = async (direction) => {
    const newPage = direction === 'next' ? currentPage + 1 : currentPage - 1;
    setCurrentPage(newPage);
    await getAdsListData({ ...filters, page: newPage });
  };

  const loadInitialData = async () => {
    await Promise.allSettled([
      getCategoriesList(),
      getClientList(),
      getPublicationList(),
      getPageList(),
    ]);
  };

  useEffect(() => {
    getAdsListData(filters);
  }, [filters]);

  useEffect(() => {
    loadInitialData();
  }, []);

  return (
    <>
      <Header title="Ads" breadcrumbs={breadcrumbs}>
        <Box className="btn-holder">
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
          >
            + Add New
          </UiComponents.CustomButton>
        </Box>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <Filters
          listStyle={listStyle}
          setListStyle={setListStyle}
          categoriesList={categoriesList}
          filters={filters}
          setFilters={setFilters}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          totalResults={pagination.total_items}
          clientList={clientList}
          publicationList={publicationList}
          pageList={pageList}
          defaultFilters={initialFilters}
          onFilterApply={handleFilterApply}
          onFilterReset={handleFilterReset}
          onPageChange={handlePageChange}
        />

        {listStyle === 'list' && (
          <AdItemList
            adsData={adsData}
            selectedItems={selectedItems}
            setSelectedItems={setSelectedItems}
          />
        )}

        {listStyle === 'grid' && (
          <AdItemGrid
            adsData={adsData}
            selectedItems={selectedItems}
            setSelectedItems={setSelectedItems}
          />
        )}
      </Container>
    </>
  );
};

export default AdsList;
