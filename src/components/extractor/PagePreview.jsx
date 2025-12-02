import { Box, Grid, Typography } from '@mui/material';
import { Info } from 'lucide-react';
import { useState } from 'react';
import PreviewPagesInfo from '../popups/Extractor/PreviewPagesInfo';
import * as UiComponents from '../ui';
import { CustomAccordion } from '../ui';

const PagePreview = () => {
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
          <Box className="" sx={{ mb: '0 !important', display: 'flex', gap: '10px' }}>
            <Typography variant="h6" fontWeight={700}>
              Page Preview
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
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <UiComponents.CustomTextarea
                  label="Path And Naming"
                  id="textareaName"
                  minRows={2}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Box
                  className="tick-right-gaps"
                  sx={{
                    marginLeft: '-8px',
                    marginTop: '-5px',
                  }}
                >
                  <UiComponents.CustomCheckbox
                    label="Extract High Resolution Page Previews"
                    name="checked"
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <UiComponents.CustomTextarea
                  label="Path And Naming"
                  id="textareaName"
                  minRows={2}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Box
                  className="tick-right-gaps"
                  sx={{
                    marginLeft: '-8px',
                    marginTop: '-5px',
                  }}
                >
                  <UiComponents.CustomCheckbox
                    label="Extract High Resolution Page Previews"
                    name="checked"
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={4}>
                <UiComponents.CustomInput
                  label="Page Dimension"
                  id="inputName"
                  size="large"
                  type="number"
                  helperText="For High Resolution page preview only"
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={4}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Page Dimension"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
                <Typography
                  variant="small"
                  sx={{
                    marginTop: '4px',
                    display: 'block',
                  }}
                >
                  For High Resolution page preview only
                </Typography>
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={4}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Page Quality"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
                <Typography
                  variant="small"
                  sx={{
                    marginTop: '4px',
                    display: 'block',
                  }}
                >
                  For High Resolution page preview only
                </Typography>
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
      {open && <PreviewPagesInfo open={open} setOpen={setOpen} />}
    </>
  );
};

export default PagePreview;
