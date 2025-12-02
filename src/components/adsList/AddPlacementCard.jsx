import { Card, CardContent, Box, Typography, Grid } from '@mui/material';
import { EllipsisVertical } from 'lucide-react';
import { useState, useEffect } from 'react';
import 'assets/scss/AdItem.scss';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import * as UiComponents from '../ui';

const AddPlacementCard = () => {
  const [selectedAdIndex, setSelectedAdIndex] = useState(0);
  const adCards = [
    {
      id: 0,
      title: "AD reserv - Layoutprint",
      publishedDate: "09/04/2024",
      image: Images.defaultImage,
      pageNumber: 1,
      adLinkId: 74082,
      adSize: "200x150",
      adNumber: 74082
    },
    {
      id: 1,
      title: "AD reserv - International",
      publishedDate: "11/04/2024",
      image: Images.defaultImage,
      pageNumber: 2,
      adLinkId: 74083,
      adSize: "200x100",
      adNumber: 74083
    }
  ];
  
  useEffect(() => {
    const handleAdSelectionChange = (index) => {
      setSelectedAdIndex(index);
    };
    
    window.onAdSelectionChange = handleAdSelectionChange;
    
    if (window.getSelectedAdIndex) {
      setSelectedAdIndex(window.getSelectedAdIndex());
    }
    
    return () => {
      if (window.onAdSelectionChange === handleAdSelectionChange) {
        window.onAdSelectionChange = null;
      }
    };
  }, []);
  
  const currentAd = adCards[selectedAdIndex] || adCards[0];

  return (
    <>
      <Grid className="pagesItems gridPages" width={'100% !important'}>
        <Card>
          <CardContent>
            <Box
              className="internalPageItem"
              display={'block !important'}
              padding={'16px !important'}
            >
              <Box className="pageInfoHead" mb={2}>
                <Box>
                  <Typography variant="body2" color={palette.neutral[600]}>
                    {currentAd.title}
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
                      {currentAd.publishedDate}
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
                      onOptionSelect={() => {}}
                      icon={EllipsisVertical}
                      className="custom-menu"
                    />
                  </Box>
                </Box>
              </Box>
              <Box className="pageImage">
                <UiComponents.CustomImage src={currentAd.image} />
              </Box>
              <Box className="pageInfoMain" sx={{ flexGrow: 1 }}>
                <Box className="pageInfoFooter">
                  <Grid container spacing={1}>
                    <Grid item sm={6}>
                      <Typography variant="body2" color={palette.neutral[600]}>
                        Page Number:{' '}
                        <Typography variant="span" className="grids-text">
                          {currentAd.pageNumber}
                        </Typography>
                      </Typography>
                    </Grid>
                    <Grid item sm={6}>
                      <Typography variant="body2" color={palette.neutral[600]}>
                        Ad Link Id:{' '}
                        <Typography variant="span" className="grids-text">
                          {currentAd.adLinkId}
                        </Typography>
                      </Typography>
                    </Grid>
                    <Grid item sm={6}>
                      <Typography variant="body2" color={palette.neutral[600]}>
                        Ad Size:{' '}
                        <Typography variant="span" className="grids-text">
                          {currentAd.adSize}
                        </Typography>
                      </Typography>
                    </Grid>
                    <Grid item sm={6}>
                      <Typography variant="body2" color={palette.neutral[600]}>
                        Ad Number:{' '}
                        <Typography variant="span" className="grids-text">
                          {currentAd.adNumber}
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
    </>
  );
};

export default AddPlacementCard;
