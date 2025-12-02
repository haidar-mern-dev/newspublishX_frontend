import { Box, Grid, Tooltip, Typography } from '@mui/material';
import { useFormik } from 'formik';
import { Info } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';

import Header from '../../components/common/Header';
import * as UiComponents from '../../components/ui';

const RichEditorConfig = () => {
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );

  const isArabic = currentLanguage === 'ar';
  const [configData, setConfigData] = useState({
    removeButtons: [
      'Styles',
      'Format',
      'JustifyBlock',
      'JustifyRight',
      'JustifyLeft',
      'JustifyCenter',
      'NumberedList',
      'Indent',
      'Outdent',
      'Italic',
      'Underline',
      'Strike',
      'Subscript',
    ],
    removePlugins: [
      'Blockquote',
      'Table',
      'Horizontal Rule',
      'Special Characters',
      'Sourcearea',
      'Show Blocks',
      'Iframe',
      'Social',
      'Auto Link',
      'Justify',
      'Node Embed',
      'Find',
    ],
    configs: ['Paste as Plain Text'],
  });
  const info = (
    <Box>
      <Typography variant="body1" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
        Important Note:
      </Typography>
      <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
        <span style={{ fontWeight: 'bold' }}>Social</span> and{' '}
        <span style={{ fontWeight: 'bold' }}>Iframe</span> plugins{' '}
        <span style={{ color: 'red' }}>can't work together</span>. You need to
        remove the unwanted one before using the other.
      </Typography>
    </Box>
  );
  const formik = useFormik({
    initialValues: {
      removeButtons: configData.removeButtons.reduce((acc, button) => {
        acc[button] = false;
        return acc;
      }, {}),
      removePlugins: configData.removePlugins.reduce((acc, plugin) => {
        acc[plugin] = false;
        return acc;
      }, {}),
      configs: configData.configs.reduce((acc, config) => {
        acc[config] = false;
        return acc;
      }, {}),
    },
    validationSchema: Yup.object().shape({}),
    onSubmit: (values) => {
      console.log('Form values:', values);
    },
  });

  const breadCrumbs = [
    { label: 'Dashboard', to: '/administrator' },
    { label: 'Rich Editor', to: '/rich_editor_config' },
  ];

  const handleCheckAll = (section) => {
    const allChecked = Object.values(formik.values[section]).every(Boolean);
    const newValues = Object.keys(formik.values[section]).reduce((acc, key) => {
      acc[key] = !allChecked;
      return acc;
    }, {});
    formik.setFieldValue(section, newValues);
  };

  useEffect(() => {
    const { Social = false, Iframe = false } = formik.values.removePlugins;
    if (Social && Iframe) {
      toast.error("You can't enable both Social and Iframe at the same time");
    }
  }, [formik.values.removePlugins]);

  return (
    <>
      <Header
        title="Rich Editor Config"
        breadcrumbs={breadCrumbs}
        isBackButton={true}
      >
        <UiComponents.CustomButton
          variant="contained"
          color="primary"
          size="large"
          onClick={formik.handleSubmit}
        >
          Save
        </UiComponents.CustomButton>
      </Header>

      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={4} position="relative">
          <Tooltip title={info} arrow>
            <Info
              size={24}
              style={{
                position: 'absolute',
                top: '10px',
                left: isArabic ? '20px' : 'auto',
                right: isArabic ? 'auto' : '20px',
                cursor: 'pointer',
                color: '#1976d2',
              }}
            />
          </Tooltip>
          <Grid item xs={12}>
            <Typography variant="h6">ENTER MODE</Typography>
            <UiComponents.CustomRadio
              id="enterMode"
              name="enterMode"
              options={[
                { value: '1', label: 'p' },
                { value: '2', label: 'br' },
                { value: '3', label: 'div' },
              ]}
              groupStyles={{
                flexDirection: 'row',
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="h6">Remove Buttons</Typography>

              <UiComponents.CustomCheckbox
                label="Check All"
                checked={Object.values(formik.values.removeButtons).every(
                  Boolean
                )}
                onChange={() => handleCheckAll('removeButtons')}
              />
            </Box>

            <Box display="flex" flexWrap="wrap" gap={6}>
              {configData.removeButtons.map((button, index) => (
                <UiComponents.CustomCheckbox
                  key={index}
                  label={button}
                  name={`removeButtons.${button}`}
                  checked={formik.values.removeButtons[button]}
                  onChange={formik.handleChange}
                />
              ))}
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="h6">Remove Plugins</Typography>

              <UiComponents.CustomCheckbox
                label="Check All"
                checked={Object.values(formik.values.removePlugins).every(
                  Boolean
                )}
                onChange={() => handleCheckAll('removePlugins')}
              />
            </Box>
            <Box display="flex" flexWrap="wrap" gap={6}>
              {configData.removePlugins.map((plugin, index) => (
                <UiComponents.CustomCheckbox
                  key={index}
                  label={plugin}
                  name={`removePlugins.${plugin}`}
                  checked={formik.values.removePlugins[plugin]}
                  onChange={formik.handleChange}
                />
              ))}
            </Box>
          </Grid>

          {/* Config Section */}
          <Grid item xs={12}>
            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="h6">Configs</Typography>

              <UiComponents.CustomCheckbox
                label="Check All"
                checked={Object.values(formik.values.configs).every(Boolean)}
                onChange={() => handleCheckAll('configs')}
              />
            </Box>
            <Box display="flex" flexWrap="wrap" gap={6}>
              {configData.configs.map((config, index) => (
                <UiComponents.CustomCheckbox
                  key={index}
                  label={config}
                  name={`configs.${config}`}
                  checked={formik.values.configs[config]}
                  onChange={formik.handleChange}
                />
              ))}
            </Box>
          </Grid>
          <Grid item xs={12}>
            <Box display={'flex'} flexDirection="column" gap={2}>
              <Typography variant="h6">Content Settings</Typography>
              <UiComponents.CustomRadio
                id="contentSettings"
                name="contentSettings"
                options={[
                  { value: '1', label: 'Allowed Content' },
                  { value: '2', label: 'Disallowed Content' },
                ]}
                groupStyles={{
                  flexDirection: 'row',
                }}
              />
              <UiComponents.CustomTextarea
                label="Value"
                id="textareaName"
                minRows={4}
              />
            </Box>
          </Grid>
        </Grid>
      </form>
    </>
  );
};

export default RichEditorConfig;
