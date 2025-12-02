import { Box, Typography, Grid } from '@mui/material';
import { X } from 'lucide-react';
import Images from '../../../utils/images';
import * as UiComponents from '../../ui';

const PageManagementRightPanel = ({
  setManagmentInfoToggle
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
            Page Name
          </Typography>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'cemter'
            }}
          >          

          <UiComponents.CustomIconButton
            size="large"
            color="secondary"
            onClick={() => setManagmentInfoToggle(false)}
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
                  Dummy
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">Dummy</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                Dummy
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">try2</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                Dummy:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">Dummy</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                Dummy:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">-</Typography>
              </Box>
            </Grid>
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                Dummy:
                </Typography>
              </Box>
              <Box className="track-table-col">
                <Typography variant="body2">-</Typography>
              </Box>
            </Grid>
            

            
            <Grid className="track-table-row" gap={4}>
              <Box className="track-table-col">
                <Typography variant="body2" fontWeight={700}>
                Dummy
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

export default PageManagementRightPanel;
