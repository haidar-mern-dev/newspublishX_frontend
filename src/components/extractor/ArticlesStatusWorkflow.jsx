import { Box, Grid, Typography } from '@mui/material';
import { useState } from 'react';
import * as UiComponents from '../ui';
import { CustomAccordion } from '../ui';

const ArticlesStatusWorkflow = () => {
  const [publication, setPublication] = useState([]);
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
          <Box className="" sx={{ mb: '0 !important' }}>
            <Typography variant="h6" fontWeight={700}>
              Articles Status Workflow
            </Typography>
          </Box>
        </>
      ),
      content: (
        <>
          <Grid className="initialSection subGreySection">
            <Grid container spacing={5}>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Story Status"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Change Status To"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomInput
                  label="Path And Naming"
                  id="inputName"
                  size="large"
                  type="number"
                  helperText="Minutes"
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
    </>
  );
};

export default ArticlesStatusWorkflow;
