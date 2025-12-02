import { Box, Grid, Typography } from '@mui/material';
import { Info } from 'lucide-react';
import { useState } from 'react';
import PdfInfo from '../popups/Extractor/PdfInfo';
import * as UiComponents from '../ui';
import { CustomAccordion } from '../ui';

const PdfPages = () => {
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
          <Box className="" sx={{ mb: '0 !important', display: 'flex', gap: '10px',  }}>
            <Typography variant="h6" fontWeight={700}>
              PDF Pages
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
            <Box mb={6}>
              <Typography variant="body1" fontWeight={600} mb={2}>
                Select One
              </Typography>
              <Box
                sx={{
                  marginLeft: '-8px',
                }}
                className="multiple-checkbox"
              >
                <UiComponents.CustomCheckbox
                  label="Extract PDF Pages"
                  name="unchecked"
                />
                <UiComponents.CustomCheckbox
                  label="Spilt PDF Pages"
                  name="unchecked"
                />
                <UiComponents.CustomCheckbox
                  label="If PDF Does Not Exist Use"
                  name="unchecked"
                />
                <UiComponents.CustomCheckbox
                  label="Send To CTP"
                  name="unchecked"
                />
              </Box>
            </Box>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Layout"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="PDF Naming"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>

              <Grid item xs={12} sm={12} md={12} lg={12}>
                <UiComponents.CustomTextarea
                  label="Path And Naming"
                  id="textareaName"
                  minRows={2}
                />
              </Grid>

              <Grid item xs={12} sm={12} md={12} lg={12}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Compression"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <UiComponents.CustomTextarea
                  label="Path And Award"
                  id="textareaName"
                  minRows={2}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Compression"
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
                    label="Extract Single Merged PDF"
                    name="checked"
                  />
                </Box>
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
      {open && <PdfInfo open={open} setOpen={setOpen} />}
    </>
  );
};

export default PdfPages;
