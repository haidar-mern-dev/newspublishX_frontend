import { Box, Grid } from '@mui/material';
import React from 'react';
import Images from '../../../utils/images';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const AssignLibrariesPopup = ({ open, handleClose }) => {
  const [channel, setChannel] = React.useState([]);
  const [section, setSection] = React.useState([]);
  const [page, setPage] = React.useState([]);

  const channelOptions = [{ value: 'Layoutprint', label: 'Layoutprint' }];
  const sectionOptions = [
    { value: 'Economics', label: 'Economics' },
    { value: 'Features', label: 'Features' },
    { value: 'International', label: 'International' },
    { value: 'Lifestyle', label: 'Lifestyle' },
    { value: 'Local', label: 'Local' },
    { value: 'Opinion', label: 'Opinion' },
    { value: 'Politics', label: 'Politics' },
    { value: 'Sports', label: 'Sports' },
    { value: 'Technology', label: 'Technology' },
  ];
  const pageOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

  return (
    <>
      <ReusableModal open={open} handleClose={handleClose} title="Reserve_File">
        <Box className="noBg">
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            <Box
              className="images-full"
              sx={{
                width: '220px',
              }}
            >
              <UiComponents.CustomImage src={Images.defaultImage} />
            </Box>
            <Box className="template-right-content">
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <UiComponents.CustomSelect
                    label="Channel"
                    size="large"
                    value={channel}
                    onChange={(event) => setChannel(event.target.value)}
                    options={channelOptions}
                  />
                </Grid>
                <Grid item xs={12}>
                  <UiComponents.CustomSelect
                    label="Section"
                    size="large"
                    value={section}
                    onChange={(event) => setSection(event.target.value)}
                    options={sectionOptions}
                  />
                </Grid>

                <Grid item xs={12}>
                  <UiComponents.CustomDatePicker
                    label="Issue Date"
                    placeholder="Select Date"
                  />
                </Grid>

                <Grid item xs={12}>
                  <UiComponents.CustomSelect
                    label="Page"
                    size="large"
                    value={page}
                    onChange={(event) => setPage(event.target.value)}
                    options={pageOptions}
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>

          <Box mt={7} display="flex" justifyContent="flex-end" gap={5}>
            <UiComponents.CustomButton
              variant="outlined"
              size="large"
              color="primary"
              onClick={handleClose}
            >
              Close
            </UiComponents.CustomButton>
            <UiComponents.CustomButton
              variant="contained"
              size="large"
              color="primary"
            >
              Download
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

export default AssignLibrariesPopup;
