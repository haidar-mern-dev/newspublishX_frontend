import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import { EllipsisVertical } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';

import 'assets/scss/AdItem.scss';

import { useNavigate } from 'react-router-dom';

import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';
import AdsLogsViewPopup from '../popups/Ads/AdsLogsViewPopup';
import CreateNewLinksPopup from '../popups/Ads/CreateNewLinksPopup';
import * as UiComponents from '../ui';

const AdItemGrid = ({ adsData }) => {
  const navigate = useNavigate();
  const [adsLogsViewPopup, setAdsLogsViewPopup] = useState(false);
  const [createNewLinksPopup, setCreateNewLinksPopup] = useState(false);
  return (
    <>
      <Grid className="add-items-grid">
        {adsData?.map((item) => (
          <Grid key={item.ac_id} className="pagesItems gridPages">
            <Card>
              <CardContent>
                <Box flexDirection="column" className="internalPageItem">
                  <Box className="pageInfoHead" mb={2}>
                    <Typography variant="body2" color={palette.neutral[600]}>
                      {item.publication_name}
                    </Typography>
                    <Box className="pageLastSide">
                      <Box>
                        <UiComponents.CustomMoreIconDropdown
                          options={item.menuOptions}
                          onOptionSelect={(option) => {
                            if (option === 'View Logs') {
                              setAdsLogsViewPopup(true);
                            } else if (option === 'Create New Links') {
                              setCreateNewLinksPopup(true);
                            }
                          }}
                          icon={EllipsisVertical}
                          className="custom-menu"
                        />
                      </Box>
                    </Box>
                  </Box>

                  <Box className="pageImage pointer">
                    <UiComponents.CustomImage
                      src={
                        item.file?.img_high_res_path ||
                        item.file?.img_low_res_path
                      }
                      onClick={() => navigate(PATHS.VIEW_AD)}
                    />
                  </Box>

                  <Box className="pageInfoMain">
                    <Box className="pageInfoFooter">
                      <Grid container spacing={1}>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Id:{' '}
                            <Typography
                              variant="span"
                              className="grids-text"
                              fontWeight={600}
                              color={palette.neutral[900]}
                            >
                              {item.ad_id}
                            </Typography>
                          </Typography>
                        </Grid>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Number:{' '}
                            <Typography
                              variant="span"
                              className="grids-text"
                              fontWeight={600}
                              color={palette.neutral[900]}
                            >
                              {item.a_ad_number}
                            </Typography>
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {adsLogsViewPopup && (
        <AdsLogsViewPopup
          open={adsLogsViewPopup}
          handleClose={() => setAdsLogsViewPopup(false)}
        />
      )}

      {createNewLinksPopup && (
        <CreateNewLinksPopup
          open={createNewLinksPopup}
          handleClose={() => setCreateNewLinksPopup(false)}
        />
      )}
    </>
  );
};

AdItemGrid.propTypes = {
  adsData: PropTypes.array.isRequired,
};

export default AdItemGrid;
