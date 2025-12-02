import { Box, Grid, Typography } from '@mui/material';
import { EllipsisVertical } from 'lucide-react';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import * as UiComponents from '../ui';

const PagesTab = () => {
  return (
    <>
      {/* Page tabs */}
      <Box
        className="page-libraries-row publish-page-tab"
        sx={{
          maxWidth: '100% !important',
        }}
      >
        <Box className="page-libraries-col">
          <Box
            className="page-image"
            sx={{
              minWidth: '96px',
              maxWidth: '96px',
              height: '96px',
            }}
          >
            <UiComponents.CustomImage src={Images.defaultImage} />
          </Box>
          <Box
            className="page-list-content"
            sx={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <UiComponents.CustomMoreIconDropdown
              options={['View Story', 'Comments', 'Add Images']}
              onOptionSelect={(option) => {}}
              icon={EllipsisVertical}
              className="custom-menu"
            />

            <Box mb={1}>
              <UiComponents.CustomBadge
                label="For Retouching"
                color="error"
                variant="outlined"
                extraStyles={{
                  width: 'auto',
                  fontSize: '12px',
                  lineHeight: '17px',
                }}
              />
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: palette.neutral[600],
                letterSpacing: '-0.25px',
              }}
            >
              Channel
              <Typography
                variant="span"
                fontWeight={600}
                sx={{
                  paddingLeft: '5px',
                }}
              >
                Layoutprint
              </Typography>
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: palette.neutral[600],
                letterSpacing: '-0.25px',
              }}
            >
              Section
              <Typography
                variant="span"
                fontWeight={600}
                sx={{
                  paddingLeft: '5px',
                }}
              >
                International
              </Typography>
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6} sm={6} md={6}>
                <Typography
                  variant="body2"
                  sx={{
                    color: palette.neutral[600],
                    letterSpacing: '-0.25px',
                  }}
                >
                  Status
                  <Typography
                    variant="span"
                    fontWeight={600}
                    sx={{
                      paddingLeft: '5px',
                    }}
                  >
                    661357
                  </Typography>
                </Typography>
              </Grid>
              <Grid item xs={6} sm={6} md={6}>
                <Typography
                  variant="body2"
                  sx={{
                    color: palette.neutral[600],
                    letterSpacing: '-0.25px',
                  }}
                >
                  Page
                  <Typography
                    variant="span"
                    fontWeight={600}
                    sx={{
                      paddingLeft: '5px',
                    }}
                  >
                    1
                  </Typography>
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
        <Box className="page-libraries-col">
          <Box
            className="page-image"
            sx={{
              minWidth: '96px',
              maxWidth: '96px',
              height: '96px',
            }}
          >
            <UiComponents.CustomImage src={Images.defaultImage} />
          </Box>
          <Box
            className="page-list-content"
            sx={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <UiComponents.CustomMoreIconDropdown
              options={['View Story', 'Comments', 'Add Images']}
              onOptionSelect={(option) => {}}
              icon={EllipsisVertical}
              className="custom-menu"
            />

            <Box mb={1}>
              <UiComponents.CustomBadge
                label="For Retouching"
                color="error"
                variant="outlined"
                extraStyles={{
                  width: 'auto',
                  fontSize: '12px',
                  lineHeight: '17px',
                }}
              />
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: palette.neutral[600],
                letterSpacing: '-0.25px',
              }}
            >
              Channel
              <Typography
                variant="span"
                fontWeight={600}
                sx={{
                  paddingLeft: '5px',
                }}
              >
                Layoutprint
              </Typography>
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: palette.neutral[600],
                letterSpacing: '-0.25px',
              }}
            >
              Section
              <Typography
                variant="span"
                fontWeight={600}
                sx={{
                  paddingLeft: '5px',
                }}
              >
                International
              </Typography>
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6} sm={6} md={6}>
                <Typography
                  variant="body2"
                  sx={{
                    color: palette.neutral[600],
                    letterSpacing: '-0.25px',
                  }}
                >
                  Status
                  <Typography
                    variant="span"
                    fontWeight={600}
                    sx={{
                      paddingLeft: '5px',
                    }}
                  >
                    661357
                  </Typography>
                </Typography>
              </Grid>
              <Grid item xs={6} sm={6} md={6}>
                <Typography
                  variant="body2"
                  sx={{
                    color: palette.neutral[600],
                    letterSpacing: '-0.25px',
                  }}
                >
                  Page
                  <Typography
                    variant="span"
                    fontWeight={600}
                    sx={{
                      paddingLeft: '5px',
                    }}
                  >
                    1
                  </Typography>
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>
      {/* Page tabs */}
    </>
  );
};

export default PagesTab;
