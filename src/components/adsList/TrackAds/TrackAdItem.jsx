import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import { EllipsisVertical } from 'lucide-react';
import { useState } from 'react';

import 'assets/scss/AdItem.scss';

import { useNavigate } from 'react-router-dom';

import { PATHS } from '../../../routes/routePaths';
import palette from '../../../theme/palette';
import * as UiComponents from '../../ui';
import { CustomImage } from '../../ui';

const TrackAdItem = ({ item, view }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  // const handleMenuOpen = (event) => {
  //   setAnchorEl(event.currentTarget);
  // };

  // const handleMenuClose = () => {
  //   setAnchorEl(null);
  // };

  return (
    <Card>
      <CardContent>
        <Box
          flexDirection={view === 'list' ? 'row' : 'column'}
          className="internalPageItem"
        >
          {view === 'grid' && (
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
                  <Typography variant="body2" color={palette.neutral[600]}>
                    Page Number:{' '}
                    <Typography variant="span" className="grids-text">
                      {item.page_number}
                    </Typography>
                  </Typography>
                </Grid>
                <Grid item sm={6}>
                  <Typography variant="body2" color={palette.neutral[600]}>
                    Ad Link Id:{' '}
                    <Typography variant="span" className="grids-text">
                      {item.ad_link_id}
                    </Typography>
                  </Typography>
                </Grid>
                <Grid item sm={6}>
                  <Typography variant="body2" color={palette.neutral[600]}>
                    Ad Size:{' '}
                    <Typography variant="span" className="grids-text">
                      {item.ad_size}
                    </Typography>
                  </Typography>
                </Grid>
                <Grid item sm={6}>
                  <Typography variant="body2" color={palette.neutral[600]}>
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
    </Card>
  );
};

export default TrackAdItem;
