import CircularProgress from '@mui/material/CircularProgress';
import { useState } from 'react';

import { getProvidersDashboard } from '../../api/admin';
import Header from '../../components/common/Header';
import TableComponent from '../../components/common/TableComponent';
import { PATHS } from '../../routes/routePaths';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Providers Dashboard', to: PATHS.NEWS_MANAGER_DASHBOARD },
];

const data = [
  {
    newsProvider: 'BBC News',
    storiesCount: 100,
    firstStoryReceived: '2022-01-01 12:00:00',
    status: 'Active',
  },
  {
    newsProvider: 'CNN',
    storiesCount: 50,
    firstStoryReceived: '2022-01-05 10:00:00',
    status: 'Active',
  },
  {
    newsProvider: 'Al Jazeera',
    storiesCount: null,
    firstStoryReceived: '2022-01-10 14:00:00',
    status: 'Inactive',
  },
  {
    newsProvider: 'The New York Times',
    storiesCount: 200,
    firstStoryReceived: undefined,
    status: 'Active',
  },
  {
    newsProvider: 'Fox News',
    storiesCount: 150,
    firstStoryReceived: '2022-01-15 16:00:00',
    status: 'Active',
  },
  {
    newsProvider: 'NPR',
    storiesCount: 80,
    firstStoryReceived: '2022-01-20 18:00:00',
    status: 'Inactive',
  },
];

const columns = [
  {
    label: 'News Provider',
    key: 'newsProvider',
    type: 'text',
    render: (value) => value.newsProvider,
  },
  {
    label: 'Stories Count',
    key: 'storiesCount',
    type: 'text',
    render: (value) => value?.storiesCount || 'N/A',
  },
  {
    label: 'First Story Received',
    key: 'firstStoryReceived',
    type: 'text',
    render: (value) => value?.firstStoryReceived || 'N/A',
  },
  {
    label: 'Status',
    key: 'status',
    type: 'text',
    render: (value) => value?.status || 'N/A',
  },
];

const ProvidersDashboard = () => {
  const [tableData, setTableData] = useState(data);
  const [loading, setLoading] = useState(false);

  const refetchData = async () => {
    try {
      const response = await getProvidersDashboard();

      if (response.success) {
        const idToNameMap = {};
        response.data.forEach((item) => {
          idToNameMap[item.ns_id] = item.ns_name;
        });
        const updatedData = response.data.map((item) => ({
          ...item,
        }));
        setTableData(updatedData); // Update the table data state
      } else {
        console.error('Error fetching table data: API response failed');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <>
      <Header title="Providers Dashboard" breadcrumbs={breadcrumbs} />
      <section className="privileges-box">
        <div className="">
          {loading ? (
            <div
              className="loader-container"
              style={{ textAlign: 'center', padding: '20px' }}
            >
              <CircularProgress />
            </div>
          ) : (
            <TableComponent
              columns={columns}
              data={tableData}
              hasAction={false}
              isDelete={false}
              onEdit={() => {}}
              onDelete={() => {}}
              hasCheckbox={false}
              hasPagination={false}
            />
          )}
        </div>
      </section>
    </>
  );
};

export default ProvidersDashboard;
