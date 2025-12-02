import { Box, Grid, Typography } from '@mui/material';
import * as UiComponents from '../ui';
import { CustomAccordion } from '../ui';

const PageSummary = () => {
  const panels = [
    {
      id: '1',
      title: (
        <>
          <Box className="" sx={{ mb: '0 !important' }}>
            <Typography variant="h6" fontWeight={700}>
              Page Summary
            </Typography>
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
                  sx={{
                    marginLeft: '-8px',
                    marginTop: '-5px',
                  }}
                  className="tick-right-gaps"
                >
                  <UiComponents.CustomCheckbox
                    label="Extract Page Plan Summary"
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
                    label="Extract Page Articles Info"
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
    </>
  );
};

export default PageSummary;
