import {
  Box,
  CircularProgress,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import AceEditor from 'react-ace';
import { toast } from 'sonner';
import { getConfigurationData, updateConfigurationData } from '../../api/admin';
import ParamsAndVariableCopy from '../../components/admin/ParamsAndVariablCopy';
import Header from '../../components/common/Header';
import * as UiComponents from '../../components/ui';

import 'ace-builds/src-noconflict/mode-text';
import 'ace-builds/src-noconflict/theme-github';
import { PATHS } from '../../routes/routePaths';

const IssueNumberManagement = () => {
  const [breadcrumbs, setBreadcrumps] = useState([
    { label: 'Dashboard', to: '/administrator' },
    {
      label: 'Notifications Configuration',
      to: PATHS.THIRDPARTY_INTEGRATION_CONFIG,
    },
  ]);
  const [editorData, setEditorData] = useState('');
  const [ticId, setTicId] = useState(null);
  const [ticActive, setTicActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [allowedParameters, setAllowedParameters] = useState([]);
  const [allowedVariables, setAllowedVariables] = useState([]);

  useEffect(() => {
    setLoading(true);
    const fetchConfig = async () => {
      try {
        const res = await getConfigurationData();
        const data = res?.data?.configurations_data;
        if (data) {
          setTicId(data.tic_id);
          setTicActive(data.tic_active === 1);
          setEditorData(JSON.stringify(data.tic_config_data, null, 2));
          setAllowedParameters(res?.data?.allowed_parameters || []);
          setAllowedVariables(res?.data?.allowed_message_variables || []);
        }
        setLoading(false);
      } catch (err) {
        setLoading(false);
        console.error('Failed to fetch configuration data', err);
      }
    };

    fetchConfig();
  }, []);

  const handleSave = async () => {
    if (!ticId) {
      console.error('tic_id is missing.');
      return;
    }

    let configDataJson;
    try {
      configDataJson = JSON.parse(editorData);
    } catch (e) {
      console.error('Invalid JSON in editor.', e);
      toast.error('Invalid JSON in Configuration Data.');
      return;
    }

    const payload = {
      id: ticId,
      active: ticActive,
      config_data: configDataJson,
    };

    try {
      setIsSaving(true);
      const res = await updateConfigurationData(payload);
      if (res?.success) {
        toast.success('Configuration updated successfully.');
      } else {
        toast.error(res?.message || 'Failed to update configuration.');
      }
    } catch (err) {
      console.error('Update failed:', err);
      toast.error('Error occurred while saving configuration.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          position: 'absolute',
          top: 0,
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
      <Header title="Notifications Configuration" breadcrumbs={breadcrumbs}>
        <UiComponents.CustomButton
          variant="contained"
          color="primary"
          size="large"
          onClick={handleSave}
          disabled={isSaving}
          startIcon={
            isSaving ? <CircularProgress size={20} color="inherit" /> : null
          }
        >
          {isSaving ? 'Saving...' : 'Save'}
        </UiComponents.CustomButton>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <Box sx={{ padding: 2 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <UiComponents.CustomCheckbox
                label="enable sending notification"
                name="enableSendingNotification"
                checked={ticActive}
                onChange={(e) => setTicActive(e.target.checked)}
              />
              <Typography variant="h6">Configuration Data</Typography>
              <AceEditor
                mode="text"
                theme="github"
                name="code_editor"
                width="100%"
                height="750px"
                value={editorData}
                onChange={(newValue) => setEditorData(newValue)}
                setOptions={{
                  enableBasicAutocompletion: true,
                  enableLiveAutocompletion: true,
                  enableSnippets: true,
                }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <ParamsAndVariableCopy
                parametersData={allowedParameters}
                variablesData={allowedVariables}
              />
            </Grid>
          </Grid>
          <p>
            *Use this page to configure the notifications queue, note that the
            queue will be processed using the maintenance "MM60 - process email
            queue"
          </p>
        </Box>
      </Container>
    </>
  );
};

export default IssueNumberManagement;
