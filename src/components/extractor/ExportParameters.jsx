import { Box, Grid, Typography } from '@mui/material';
import { FileText } from 'lucide-react';
import { useState } from 'react';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';
import { CustomAccordion } from '../ui';

const ExportParameters = () => {
  const [items, setItems] = useState(['1', '2']);
  const options = [
    { value: 'Run As Maintance', label: 'Run As Maintance' },
    { value: 'Export As Text', label: 'Export As Text' },
    { value: 'Write Logs', label: 'Write Logs' },
    { value: 'Version 1', label: 'Version 1' },
    { value: 'Version 2', label: 'Version 2' },
  ]

  const panels = [
    {
      id: '1',
      title: (
        <>
          <Box className="" sx={{ mb: '0 !important' }}>
            <Typography variant="h6" fontWeight={700}>
              Export Parameters
            </Typography>
          </Box>
        </>
      ),
      content: (
        <>
          <Grid className="initialSection subGreySection">
            <Box mb={6}>
              <Typography
                variant="body1"
                fontWeight={600}
                mb={2}
                sx={{
                  letterSpacing: '-0.25px',
                  color: palette.neutral[900],
                }}
              >
                Export As Custom
              </Typography>
              <Box
                sx={{
                  marginLeft: '-8px',
                }}
                className="multiple-checkbox"
              >
                <UiComponents.CustomCheckbox label="XML" name="unchecked" />
                <UiComponents.CustomCheckbox label="JSON" name="unchecked" />
                <UiComponents.CustomCheckbox label="CSV" name="unchecked" />
              </Box>
            </Box>

            <Box mb={5}>
              <Typography
                variant="body1"
                fontWeight={600}
                mb={2}
                sx={{
                  letterSpacing: '-0.25px',
                  color: palette.neutral[900],
                }}
              >
                JSON
              </Typography>
              <Box
                sx={{
                  width: {
                    xs: '100%',
                    sm: '280px',
                    md: '410px'
                  }
                }}
              >
                <UiComponents.ListWithCheckbox
                  options={options}
                  size="small"
                  selectedItems={items}
                  onSelectionChange={(newItems) => setItems(newItems)}
                  height='auto'
                />
              </Box>
            </Box>


            {/* <Box pt={2}
                                sx={{
                                  width: '280px'
                                }}
                              >
                                <UiComponents.ListWithCheckbox
                                  size="large"
                                  options={selectMultiOption}
                                  height='auto'
                                />
                              </Box> */}

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box>
                <Typography
                  variant="boday1"
                  fontWeight={600}
                  sx={{
                    letterSpacing: '-0.25px',
                    color: palette.neutral[900],
                  }}
                >
                  Upload XML File
                </Typography>
              </Box>
              <Box>
                <UiComponents.CustomButton
                  variant="outlined"
                  startIcon={<FileText size={14} />}
                >
                  Upload File
                </UiComponents.CustomButton>
              </Box>
            </Box>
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

export default ExportParameters;
