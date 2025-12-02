 
import { useEffect, useState } from 'react';

import { getNewsManager } from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import { formatDateYMD } from '../../../utils/storiesMediaUtils/storiesUtils';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
 

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'News Manager', to: PATHS.CLIENT },
];

const NewsManager = () => {
  const [newsManager, setNewsManager] = useState([]);
  const [pagination, setPagination] = useState({
    current_page: 1,
    limit: 10,
    total_pages: 0,
  });

  

  const columns = [
    {
      label: 'News Providers ID',
      key: 'np_id',
      type: 'text',
      render: (value) => value?.np_id || 'N/A',
    },
    {
      label: 'News Providers',
      key: 'np_name',
      type: 'text',
      render: (value) => value?.np_name || 'N/A',
    },
    {
      label: 'Last Received',
      key: 'np_last_received',
      render: (value) =>  formatDateYMD(value?.np_last_received) || 'N/A',
    },
  ];

  const getNewsManagerList = async () => {
    const params = {
      page: pagination.current_page,
      limit: pagination.limit,
    };

    try {
      const response = await getNewsManager(params);
      setNewsManager(response?.data);
      setPagination(response?.pagination);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getNewsManagerList();
  }, []);

  useEffect(() => {
    getNewsManagerList();
  }, [pagination.current_page]);

  const handlePageChange = (event, page) => {
    setPagination({ ...pagination, current_page: page });
  };

  return (
    <>
      <Header
        title="News Manager"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />
      

      {/* News Providers Table Section */}
      <section className="privileges-box">
        <TableComponent
          columns={columns}
          data={newsManager}
          hasAction={false}
          hasCheckbox={false}
          onEdit={() => {}}
          onDelete={() => {}}
          currentPage={pagination?.current_page}
          totalPages={pagination?.total_pages}
          onPageChange={handlePageChange}
          itemsPerPage={pagination?.per_page}
          totalItems={pagination?.total_items}
        />
      </section>
    </>
  );
};

export default NewsManager;
