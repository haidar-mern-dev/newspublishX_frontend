import { Box, Typography, Grid } from '@mui/material';
import { MoreVertical, X } from 'lucide-react';
import PropTypes from 'prop-types';
import Images from '../../utils/images';
import * as UiComponents from '../ui';

const LibrariesRightPanel = ({
  setLibrariesInfoToggle,
  setLibrariesUploadModal,
  setIsEdit,
}) => {
  return (
    <>
      <Box className="ai-recommedation-pannel side-panel-right open">
        <Box
          className="filter-top-event"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography
            className="formSectionTitle"
            variant="h5"
            fontWeight={700}
            letterSpacing="-0.5px"
          >
            315858
          </Typography>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'cemter',
            }}
          >
            <Box className="edit-tracks-template">
              <UiComponents.CustomMoreIconDropdown
                options={['Edit', 'Download', 'Delete']}
                onOptionSelect={(option) => {
                  if (option == 'Edit') {
                    setIsEdit(true);
                    setLibrariesUploadModal(true);
                  }
                }}
                icon={MoreVertical}
                size="large"
                className="custom-menu"
              />
            </Box>

            <UiComponents.CustomIconButton
              size="large"
              color="secondary"
              onClick={() => setLibrariesInfoToggle(false)}
            >
              <X />
            </UiComponents.CustomIconButton>
          </Box>
        </Box>

        <Box
          className="filter-scroll"
          display="flex"
          flexDirection="column"
          gap={5}
          sx={{
            height: 'calc(100vh - 162px)',
          }}
        >
          <Box className="images-full">
            <UiComponents.CustomImage src={Images.defaultImage} />
          </Box>

          <Box
            mb={5}
            sx={{
              position: 'relative',
            }}
          >
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                  Channel
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">Layoutprint</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                  Template File:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">try2</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                  Section:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">Lifestyle</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                  Description:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">-</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                  Page:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">-</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                  Reference Number:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">-</Typography>
              </Box>
            </Grid>

            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                  Number of Pages:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">-</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                  Template Types:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">-</Typography>
              </Box>
            </Grid>
          </Box>
        </Box>
      </Box>
    </>
  );
};

LibrariesRightPanel.propTypes = {
  setLibrariesInfoToggle: PropTypes.func.isRequired,
  setLibrariesUploadModal: PropTypes.func.isRequired,
  setIsEdit: PropTypes.func.isRequired,
};

export default LibrariesRightPanel;
