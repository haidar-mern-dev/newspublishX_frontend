import { Container } from '@mui/material';
import { useState, useEffect, useCallback } from 'react';

import Header from 'components/common/Header';

import { fetchArchiveNewsReport } from '../../../api/reports';
import NoDataFound from '../../../components/common/NoDataFound';
import TableComponent from '../../../components/common/TableComponent';
import ArchiveNewsReportFilters from '../../../components/reports/ArchiveNewsReportFilters';
import { PATHS } from '../../../routes/routePaths';

const ArchiveNewsReport = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    from_date: '',
    to_date: '',
    user_ids: [],
  });

  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Archive News Report', to: '' },
  ];

  const columns = [
    {
      label: 'Name',
      key: 'name',
      type: 'text',
      render: (value) => value?.user?.name || 'N/A',
    },
    {
      label: 'Provider',
      key: 'np_name',
      type: 'text',
      render: (value) => value?.provider?.np_name || 'N/A',
    },
    {
      label: 'Total News Archive',  
      key: 'count',
      type: 'text',
      render: (value) => value?.count || 'N/A',
    },
  ];

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      from_date: '',
      to_date: '',
      user_ids: [],
    });
    setData([]);
    setError(null);
  };

  const loadArchiveNewsReport = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    const userIds = Array.isArray(filters?.user_ids) 
      ? filters.user_ids?.map(user => user?.value)
      : [];

    const payload = {
      from_date: filters.from_date,
      to_date: filters.to_date,
      user_ids: userIds,
    };

    const response = await fetchArchiveNewsReport(payload, (error, message) => {
      setError(message);
    });

    if (response.success && response.data) {
      setData(response?.data?.report_data);
    } else {
      setData([]);
      setError(response.message || 'Failed to load archive news report');
    }

    setIsLoading(false);
  }, [filters]);

  useEffect(() => {
    if (filters.from_date && filters.to_date) {
      loadArchiveNewsReport();
    }
  }, [filters, loadArchiveNewsReport]);

  const hasFiltersApplied = filters.from_date && filters.to_date;
  const isNoData = !isLoading && data.length === 0 && hasFiltersApplied;

  return (
    <>
      <Header
        title="Archive News Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <ArchiveNewsReportFilters onFilterChange={handleFilterChange} filters={filters} />
          
          {isNoData ? (
            <NoDataFound
              title="No Archive News Found"
              description="No archived news matches your current filters. Try changing the date range or user selection."
              buttonText="Reset Filters"
              onButtonClick={handleResetFilters}
            />
          ) : (
            <TableComponent
              columns={columns}
              data={data}
              hasAction={false}
              hasCheckbox={false}
              hasPagination={true}
              isLoading={isLoading}
              error={error}
            />
          )}
        </>
      </Container>
    </>
  );
};

export default ArchiveNewsReport;
