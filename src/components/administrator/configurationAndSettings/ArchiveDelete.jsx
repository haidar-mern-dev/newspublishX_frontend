import { Box, Card, CircularProgress, Tab, Tabs } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ArchiveNews from './archiveDeletePages/ArchiveNews';
import ArchiveStoriesAndFiles from './archiveDeletePages/ArchiveStoriesAndFiles';
import Charts from './archiveDeletePages/Charts';
import DeleteImages from './archiveDeletePages/DeleteImages';
import DeleteLogs from './archiveDeletePages/DeleteLogs';
import DeleteNews from './archiveDeletePages/DeleteNews';
import DeleteStoriesAndFiles from './archiveDeletePages/DeleteStoriesAndFiles';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Archive Delete', to: PATHS.ARCHIVE_DELETE },
];

const ArchiveDelete = () => {
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState(0);
  
  function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }

  CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Header
        title="Archive Delete"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />
      <section className="privileges-box">
        <Card
          sx={{
            background: 'white',
            padding: '32px',
            marginBottom: '16px'
          }}
          id="generalInfo"
        >
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="archive delete tabs"
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab label="Archive Stories And Files" />
              <Tab label="Delete Stories And Files" />
              <Tab label="Delete Images" />
              <Tab label="Archive News" />
              <Tab label="Delete News" />
              <Tab label="Delete Logs" />
              <Tab label="Logs" />
              <Tab label="Charts" />
            </Tabs>
          </Box>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
              <CircularProgress />
            </div>
          ) : (
            <Box sx={{ mt: 3 }} >
              <CustomTabPanel value={value} index={0}>
                <ArchiveStoriesAndFiles />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={1}>
                <DeleteStoriesAndFiles />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={2}>
                <DeleteImages />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={3}>
                <ArchiveNews />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={4}>
                <DeleteNews />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={5}>
                <DeleteLogs />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={6}>
                <h1>Work in process</h1>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={7}>
                <Charts />
              </CustomTabPanel>
            </Box>
          )}
        </Card>
      </section>
    </>
  );
};

export default ArchiveDelete;