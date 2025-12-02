import { Card, Grid, Typography } from '@mui/material';
import { useEffect, useState, Fragment } from 'react';
import { toast } from 'sonner';
import {
  fetchSyncConfigurationServers,
  fetchSyncConfigurationActions,
  updateSyncConfigurationActions,
} from '../../../api/apiSyncConfiguration';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import { CustomButton, CustomCheckbox, CustomSelect } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Api Sync Configuration', to: PATHS.API_SYNC_CONF },
];

const APISyncConfiguration = () => {
  const [servers, setServers] = useState([]);
  const [selectedServer, setSelectedServer] = useState(null);
  const [actions, setActions] = useState([]);
  const [disable, setDisable] = useState(true);

  const fetchServer = async () => {
    try {
      const res = await fetchSyncConfigurationServers();
      if (res?.success) {
        setServers(res.data);
      } else {
        toast.error('Failed to fetch servers.');
      }
    } catch {
      toast.error('Error fetching servers.');
    }
  };

  const fetchActions = async () => {
    try {
      const res = await fetchSyncConfigurationActions(selectedServer.value);
      if (res?.success) {
        setActions(res.data);
      } else {
        toast.error('Failed to fetch actions.');
      }
    } catch {
      toast.error('Error fetching actions.');
    }
  };

  const updateSyncConfigurations = async () => {
    try {
      const res = await updateSyncConfigurationActions(actions);
      if (res?.success) {
        toast.success('Configuration updated successfully!');
      } else {
        toast.error('Failed to update configuration.');
      }
    } catch {
      toast.error('Error updating configuration.');
    }
  };

  useEffect(() => {
    fetchServer();
  }, []);

  useEffect(() => {
    if (selectedServer) {
      setDisable(true);
      fetchActions();
    }
  }, [selectedServer]);

  return (
    <>
      <Header title="API Sync Configuration" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          onClick={() => {
            updateSyncConfigurations();
          }}
          disabled={disable}
        >
          Save
        </CustomButton>
      </Header>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={3}>
          <CustomSelect
            label="Servers"
            name="server"
            options={servers.map((server) => ({
              value: server.ac_id,
              label: server.ac_name,
            }))}
            value={selectedServer}
            onChange={(e) => setSelectedServer(e.target.value)}
          />
        </Grid>
      </Grid>
      <Card className="card-bg" >
        <Grid container spacing={2}>
          <Grid item xs={3}>
            <Typography variant="h6" sx={{ fontWeight: 'bld' }}>
              Action
            </Typography>
          </Grid>
          <Grid item xs={8}>
            <Typography variant="h6" sx={{ fontWeight: 'bld' }}>
              Last Updated
            </Typography>
          </Grid>
          {
            actions.map((action) => (
              <Fragment key={action.action_id}>
                <Grid item xs={3}>
                  <CustomCheckbox
                    label={action.action}
                    name={action.action}
                    checked={action.enabled}
                    onChange={(e) => {
                      const updatedActions = actions.map((a) =>
                        a.id === action.id
                          ? { ...a, enabled: e.target.checked }
                          : a
                      );
                      setDisable(false);
                      setActions(updatedActions);
                    }}
                  />
                </Grid>
                <Grid item xs={8}>
                  <span>{action.last_update}</span>
                </Grid>
              </Fragment>
            ))
          }
        </Grid>
      </Card>
    </>
  );
};

export default APISyncConfiguration;
