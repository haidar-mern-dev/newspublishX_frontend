
import { useEffect, useState } from 'react';
import { fetchAdfsHosts } from '../../../api/adfsHosts';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Adfs Hosts', to: PATHS.ADFS_HOSTS },
];

const AdfsHosts = () => {
  const { handleApiError, showError } = useError();
  const [adfsHosts, setAdfsHosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const per_page = 10;


  const columns = [
    {
      label: 'Name',
      key: 'adh_name',
      render: (value) => value?.adh_name || 'N/A',
    },
    {
      label: 'Description',
      key: 'adh_description',
      render: (value) => value?.adh_description || 'N/A',
    },
  ];

  const fetchAdfsHostsData = async () => {
    setLoading(true);
    const response = await fetchAdfsHosts({ page, per_page }, handleApiError);
    if (response?.success) {
      setAdfsHosts(response?.data);
      setTotalPages(response?.pagination?.total_pages);
    } else {
      showError('Failed to fetch ADFS hosts');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAdfsHostsData();
  }, [page]);

  const handlePageChange = (e, value) => {
    setPage(value);
  };

  return (
    <>
      <Header
        title="Adfs Hosts"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
      </Header>
      <TableComponent
        columns={columns}
        data={adfsHosts}
        hasAction={false}
        hasCheckbox={false}
        onEdit={() => {}}
        onDelete={() => {}}
        totalPages={totalPages}
        currentPage={page}
        onPageChange={handlePageChange}
        loading={loading}
      />
    </>
  );
};

export default AdfsHosts;
