import { Box, Grid, Typography } from '@mui/material';
import { Info } from 'lucide-react';
import { useState } from 'react';
import ImagesInfo from '../popups/Extractor/ImagesInfo';
import * as UiComponents from '../ui';
import { CustomAccordion } from '../ui';

const Images = () => {
  const [publication, setPublication] = useState([]);
  const [open, setOpen] = useState(false);

  const options = [
    {
      value: 'In publishing',
      label: 'In publishing',
    },
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];

  const panels = [
    {
      id: '1',
      title: (
        <>

          <Box className="" sx={{ mb: '0 !important', display: 'flex', gap: '10px', }}>
            <Typography variant="h6" fontWeight={700}>
              Images
            </Typography>
            <Box sx={{ mr: 10, mt: '7px', alignItems: 'center' }}>
              <Info size={18} onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
              }} />
            </Box>
          </Box>
        </>
      ),
      content: (
        <>
          <Grid className="initialSection subGreySection">
            <Grid container spacing={5}>
              <Grid item xs={12} sm={12} md={6} lg={4}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Image Status"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={4}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Change Status To"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={4}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Format"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <UiComponents.CustomTextarea
                  label="Path"
                  id="textareaName"
                  minRows={2}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Box
                  sx={{
                    marginLeft: '-8px',
                    marginTop: '-5px',
                  }}
                  className="tick-right-gaps"
                >
                  <UiComponents.CustomCheckbox
                    label="Export Directly Linked Images"
                    name="checked"
                  />
                </Box>
              </Grid>

              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomInput id="inputName" size="large" />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Box
                  sx={{
                    marginLeft: '-8px',
                    marginTop: '-5px',
                  }}
                  className="tick-right-gaps"
                >
                  <UiComponents.CustomCheckbox
                    label="Give Priority To Images In Temp Folder"
                    name="checked"
                  />
                </Box>
              </Grid>

              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomInput id="inputName" size="large" />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomInput id="inputName" size="large" />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Box
                  sx={{
                    marginLeft: '-8px',
                    marginTop: '-5px',
                  }}
                  className="tick-right-gaps"
                >
                  <UiComponents.CustomCheckbox
                    label=" Export Original Images"
                    name="checked"
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomInput id="inputName" size="large" />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
            </Grid>
          </Grid>
        </>
      ),
    },
  ];

  return (
    <>
      <Box className="accordion-right-icon accordion-arrow-down remove-accordion-styles">
        <CustomAccordion panels={panels} defaultExpanded={true} />
      </Box>
      {open && <ImagesInfo open={open} setOpen={setOpen} title="InDesign" />}
    </>
  );
};

export default Images;
