import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import 'assets/scss/AdItem.scss';
import { EllipsisVertical } from 'lucide-react';
import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { PATHS } from '../../../routes/routePaths';
import palette from '../../../theme/palette';
import Images from '../../../utils/images';
import AdsLogsViewPopup from '../../popups/Ads/AdsLogsViewPopup';
import CreateNewLinksPopup from '../../popups/Ads/CreateNewLinksPopup';
import * as UiComponents from '../../ui';

const adItems = [
  {
    id: 1,
    published_on: '09/04/2024',
    number: 'AD-0001',
    title: 'AD reserv -Layoutprint',
    image: Images.defaultImage,
    page_number: '1',
    ad_link_id: '74082',
    ad_size: '24cm x 12cm',
    ad_number: '1',
    badge: {
      label: 'New',
      color: 'warning',
    },
    menuOptions: [
      'View',
      'PDF - 73609.png',
      'Create New Links',
      'View Logs',
      'download image',
    ],
  },
  {
    id: 2,
    published_on: '09/04/2024',
    number: 'AD-0001',
    title: 'AD reserv',
    image: Images.defaultImage,
    page_number: '1',
    ad_link_id: '74082',
    ad_size: '24cm x 12cm',
    ad_number: '1',
    badge: {
      label: 'New',
      color: 'warning',
    },
    menuOptions: ['Create New Links', 'View Logs'],
  },
  {
    id: 3,
    published_on: '09/04/2024',
    number: 'AD-0001',
    title: 'AD reserv',
    image: Images.defaultImage,
    page_number: '1',
    ad_link_id: '74082',
    ad_size: '24cm x 12cm',
    ad_number: '1',
    badge: {
      label: 'New',
      color: 'warning',
    },
    menuOptions: ['Create New Links', 'View Logs'],
  },
  {
    id: 4,
    published_on: '09/04/2024',
    number: 'AD-0001',
    title: 'AD reserv',
    image: Images.defaultImage,
    page_number: '1',
    ad_link_id: '74082',
    ad_size: '24cm x 12cm',
    ad_number: '1',
    badge: {
      label: 'New',
      color: 'warning',
    },
    menuOptions: ['Create New Links', 'View Logs'],
  },
];

const TrackAdsItemGrid = () => {
  const navigate = useNavigate();
  const [adsLogsViewPopup, setAdsLogsViewPopup] = useState(false);
  const [createNewLinksPopup, setCreateNewLinksPopup] = useState(false);
  return (
    <>
      <Grid className="add-items-grid">
        {adItems.map((item) => (
          <Grid key={item.id} className="pagesItems gridPages">
            <Card>
              <CardContent>
                <Box flexDirection="column" className="internalPageItem">
                  <Box className="pageInfoHead" mb={2}>
                    <Box>
                      <Typography variant="body2" color={palette.neutral[600]}>
                        {item.title}
                      </Typography>
                      <Typography
                        variant="small"
                        mt={2}
                        sx={{
                          display: 'block',
                        }}
                        color={palette.neutral[600]}
                      >
                        Published on:
                        <Typography
                          variant="span"
                          color={palette.neutral[900]}
                          fontWeight={600}
                          className="grids-text"
                        >
                          {' '}
                          {item.published_on}
                        </Typography>
                      </Typography>
                    </Box>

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
                      src={item.image}
                      onClick={() => navigate(PATHS.VIEW_AD)}
                    />
                  </Box>

                  <Box className="pageInfoMain">
                    <Box className="pageInfoFooter">
                      <Box mb={2} className="grids-badges">
                        <UiComponents.CustomBadge
                          label={item.badge.label}
                          color={item.badge.color}
                          variant="outlined"
                          extraStyles={{
                            width: '100%',
                            borderRadius: '50px',
                            fontSize: '14px',
                            lineHeight: '20px',
                          }}
                        />
                      </Box>

                      <Grid container spacing={1}>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Page Number:{' '}
                            <Typography
                              variant="span"
                              fontWeight={700}
                              color={palette.neutral[900]}
                              className="grids-text"
                            >
                              {item.page_number}
                            </Typography>
                          </Typography>
                        </Grid>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Ad Link Id:{' '}
                            <Typography
                              variant="span"
                              className="grids-text"
                              fontWeight={700}
                              color={palette.neutral[900]}
                            >
                              {item.ad_link_id}
                            </Typography>
                          </Typography>
                        </Grid>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Ad Size:{' '}
                            <Typography
                              variant="span"
                              className="grids-text"
                              fontWeight={700}
                              color={palette.neutral[900]}
                            >
                              {item.ad_size}
                            </Typography>
                          </Typography>
                        </Grid>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Ad Number:{' '}
                            <Typography
                              variant="span"
                              className="grids-text"
                              fontWeight={700}
                              color={palette.neutral[900]}
                            >
                              {item.ad_number}
                            </Typography>
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* <Card>
              <CardContent>
                <Box
                  flexDirection={view === 'list' ? 'row' : 'column'}
                  className="internalPageItem"
                >
                  {view === 'grid' && (
                    <Box className="pageInfoHead" mb={2}>
                      <Box>
                        <Typography
                          variant="body2"
                          color={palette.neutral[600]}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          variant="small"
                          mt={2}
                          sx={{
                            display: 'block',
                          }}
                          color={palette.neutral[600]}
                        >
                          Published on:
                          <Typography variant="span" className="grids-text">
                            {' '}
                            {item.published_on}
                          </Typography>
                        </Typography>
                      </Box>
                      <Box className="pageLastSide">
                        <Box>
                          <UiComponents.CustomMoreIconDropdown
                            options={[
                              'Lock',
                              'Add Edit Link',
                              'Preview',
                              'Add Details',
                              'Bring to Back',
                              'Download Image',
                            ]}
                            onOptionSelect={(option) => {}}
                            icon={EllipsisVertical}
                            className="custom-menu"
                          />
                        </Box>
                      </Box>
                    </Box>
                  )}
                  <Box
                    className="pageImage"
                    sx={{
                      cursor: 'pointer',
                    }}
                  >
                    <CustomImage
                      src={item.image}
                      alt={item.title}
                      onClick={() => navigate(PATHS.VIEW_AD)}
                    />
                  </Box>
                  <Box className="pageInfoMain" sx={{ flexGrow: 1 }}>
                    {view === 'list' && (
                      <Box className="pageInfoHead">
                        <Box>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            {item.title}
                          </Typography>
                          <Typography
                            variant="small"
                            mt={2}
                            sx={{
                              display: 'block',
                            }}
                            color={palette.neutral[600]}
                          >
                            Published on:
                            <Typography variant="span" className="grids-text">
                              {' '}
                              {item.published_on}
                            </Typography>
                          </Typography>
                        </Box>
                        <Box className="pageLastSide">
                          <Box>
                            <UiComponents.CustomMoreIconDropdown
                              options={[
                                'Lock',
                                'Add Edit Link',
                                'Preview',
                                'Add Details',
                                'Bring to Back',
                                'Download Image',
                              ]}
                              onOptionSelect={(option) => {}}
                              icon={EllipsisVertical}
                              className="custom-menu"
                            />
                          </Box>
                        </Box>
                      </Box>
                    )}
                    <Box className="pageInfoFooter">
                      <Box mb={2} className="grids-badges">
                        <UiComponents.CustomBadge
                          label="New"
                          color="warning"
                          variant="outlined"
                          extraStyles={{
                            width: '100%',
                            borderRadius: '50px',
                            fontSize: '14px',
                            lineHeight: '20px',
                          }}
                        />
                      </Box>
                      <Grid container spacing={1}>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Page Number:{' '}
                            <Typography variant="span" className="grids-text">
                              {item.page_number}
                            </Typography>
                          </Typography>
                        </Grid>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Ad Link Id:{' '}
                            <Typography variant="span" className="grids-text">
                              {item.ad_link_id}
                            </Typography>
                          </Typography>
                        </Grid>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Ad Size:{' '}
                            <Typography variant="span" className="grids-text">
                              {item.ad_size}
                            </Typography>
                          </Typography>
                        </Grid>
                        <Grid item sm={6}>
                          <Typography
                            variant="body2"
                            color={palette.neutral[600]}
                          >
                            Ad Number:{' '}
                            <Typography variant="span" className="grids-text">
                              {item.ad_number}
                            </Typography>
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card> */}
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

export default TrackAdsItemGrid;
