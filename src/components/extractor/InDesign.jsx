import { Box, Grid, Typography } from '@mui/material';
import { Info } from 'lucide-react';
import { useState } from 'react';
import IndesignInfo from '../popups/Extractor/IndesignInfo';
import * as UiComponents from '../ui';
import { CustomAccordion } from '../ui';


const InDesign = () => {
  const [open, setOpen] = useState(false);
  const panels = [
    {
      id: '1',
      title: (
        <>

          <Box className="" sx={{ mb: '0 !important', display: 'flex', gap: '10px', }}>
            <Typography variant="h6" fontWeight={700}>
              InDesign Pages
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
                    label="Extract Indesign Pages"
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
      {open && <IndesignInfo open={open} setOpen={setOpen} title="InDesign" />}
    </>
  );
};

export default InDesign;
