import { Box, CircularProgress, Typography } from '@mui/material';
import { Fragment, useEffect, useState } from 'react';

import { getCmsDashboard, getServerList } from '../../api/cms';
import Header from '../../components/common/Header';
import NoDataFound from '../../components/common/NoDataFound';
import TableComponent from '../../components/common/TableComponent';
import { CustomSelect } from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';

const CMSDashboard = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [serverList, setServerList] = useState([]);
  const [selectedServer, setSelectedServer] = useState(serverList[0]?.value);
  const [data, setData] = useState([]);
  const [publishingInfo, setPublishingInfo] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingServer, setLoadingServer] = useState(false);
  const { handleApiError } = useError();

  useEffect(() => {
    setBreadcrumps([
      { label: 'Pubilsh', to: PATHS.DIGITAL_BUILDER },
      { label: 'CMS Dashboard', to: PATHS.CMS_DASHBOARD },
    ]);
  }, []);

  const columns = [
    {
      label: 'Name',
      key: 'name',
      type: 'text',
    },
    {
      label: 'Updated',
      key: 'updated',
      type: 'text',
    },
    {
      label: 'Date',
      key: 'date',
      type: 'text',
    },
  ];

  const fetchServerList = async () => {
    setLoadingServer(true);
    const response = await getServerList(handleApiError);
    if (response.success) {
      const serverList = response.data.map((server) => ({
        label: server.name,
        value: server.id,
      }));
      setServerList(serverList);
      if (serverList.length > 0) {
        setSelectedServer(serverList[0]);
      }
    }
    setLoadingServer(false);
  };

  const fetchCmsDashboard = async () => {
    setLoading(true);
    const response = await getCmsDashboard(
      { server_id: selectedServer.value },
      handleApiError
    );
    if (response.success) {
      const { publishing_info, last_updates } = response.data;

      // Map publishing_info to state
      setPublishingInfo(publishing_info || []);

      // Map last_updates to table format
      const tableData =
        last_updates?.map((update) => ({
          name: update.action,
          updated: update.interval,
          date: update.last_update_date,
        })) || [];

      setData(tableData);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServerList();
  }, []);

  useEffect(() => {
    if (selectedServer) {
      fetchCmsDashboard();
    }
  }, [selectedServer]);

  const handleServerChange = (e) => {
    const { value } = e.target;
    setSelectedServer(value);
  };

  // Helper function to get publishing info value by name
  const getPublishingValue = (name) => {
    const item = publishingInfo.find((info) => info.name === name);
    return item ? item.value : 0;
  };

  return (
    <Fragment>
      <Header title="CMS Dashboard" breadcrumbs={breadcrumbs} />
      {loadingServer ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
          }}
        >
          <CircularProgress />
        </Box>
      ) : serverList.length === 0 ? (
        <NoDataFound
          title="No Servers Available"
          description="There are no CMS servers configured. Please contact your administrator to set up servers."
          showButton={false}
        />
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <Box className="cmsDashboard">
            <Typography
              variant="h5"
              fontWeight={700}
              color={palette.neutral[900]}
            >
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ marginRight: '16px' }}>
                  API Server:
                </Typography>
                <CustomSelect
                  value={selectedServer}
                  name="serverList"
                  defaultValue={selectedServer}
                  onChange={handleServerChange}
                  options={serverList}
                  minWidth="60%"
                  sx={{ maxWidth: '200px' }}
                />
              </Box>
            </Typography>
            <Box className="cmsDashboard_grid">
              <Box
                className="wave-wrapper"
                sx={{ marginTop: '0', marginBottom: '20px' }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 600, color: '#6B6F80' }}
                >
                  Pending Articles
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  {getPublishingValue('pending_articles')}
                </Typography>
                <div className={`wave large light-green one`}></div>
                <div className={`wave large light-green two`}></div>
                <div className={`wave large light-green three`}></div>
              </Box>
              <Box
                className="wave-wrapper"
                sx={{ marginTop: '0', marginBottom: '20px' }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 600, color: '#6B6F80' }}
                >
                  Pending Images
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  {getPublishingValue('pending_images')}
                </Typography>
                <div className={`wave large light-blue one`}></div>
                <div className={`wave large light-blue two`}></div>
                <div className={`wave large light-blue three`}></div>
              </Box>
              <Box
                className="wave-wrapper"
                sx={{ marginTop: '0', marginBottom: '20px' }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 600, color: '#6B6F80' }}
                >
                  Image Size
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  {getPublishingValue('image_sizes')}
                </Typography>
                <div className={`wave large light-yellow one`}></div>
                <div className={`wave large light-yellow two`}></div>
                <div className={`wave large light-yellow three`}></div>
              </Box>
            </Box>
          </Box>
          {!loading && data.length > 0 ? (
            <Box>
              <Typography
                variant="h5"
                fontWeight={700}
                color={palette.neutral[900]}
                mb={4}
              >
                Last Updates
              </Typography>

              <TableComponent columns={columns} data={data} hasAction={false} />
            </Box>
          ) : loading ? (
            <>
            </>
          ) : (
            <Box>
              <Typography
                variant="h5"
                fontWeight={700}
                color={palette.neutral[900]}
                mb={4}
              >
                Last Updates
              </Typography>
              <NoDataFound
                title="No Updates Found"
                description="There are no recent updates to display for the selected server. Try changing the server."
                showButton={false}
              />
            </Box>
          )}
        </Box>
      )}
    </Fragment>
  );
};

export default CMSDashboard;
