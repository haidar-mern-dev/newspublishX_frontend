import { Box, Typography, Grid, Button, InputAdornment, ButtonGroup } from '@mui/material';
import { useState, useEffect } from 'react';
import 'assets/scss/AdItem.scss';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const AddPlacementPosition = () => {
  const [adElements, setAdElements] = useState([
    {
      left: 50,
      top: 50,
      right: 250,
      bottom: 150
    },
    {
      left: 300,
      top: 100,
      right: 500,
      bottom: 200
    }
  ]);
  
  const [selectedAdIndex, setSelectedAdIndex] = useState(0);

  const selectedAd = adElements[selectedAdIndex];
  const width = selectedAd ? selectedAd.right - selectedAd.left : 0;
  const height = selectedAd ? selectedAd.bottom - selectedAd.top : 0;

  const updateAdPosition = () => {
    if (window.updateAdPosition) {
      window.updateAdPosition(selectedAdIndex, adElements[selectedAdIndex]);
    }
  };

  const switchAd = (index) => {
    if (index >= 0 && index < adElements.length) {
      setSelectedAdIndex(index);
    }
  };

  useEffect(() => {
    const handlePositionUpdateFromLayout = (index, newPosition) => {
      setAdElements(prev => prev.map((ad, i) => 
        i === index ? newPosition : ad
      ));
    };
    
    const handleAdSelectionChange = (index) => {
      setSelectedAdIndex(index);
    };
    
    window.updatePositionState = handlePositionUpdateFromLayout;
    window.onAdSelectionChange = handleAdSelectionChange;
    
    if (window.getAdElements) {
      setAdElements(window.getAdElements());
    }
    
    if (window.getSelectedAdIndex) {
      setSelectedAdIndex(window.getSelectedAdIndex());
    }
    
    return () => {
      window.updatePositionState = null;
      window.onAdSelectionChange = null;
    };
  }, []);

  // Maintain fixed width and height when values change
  const handleChange = (e) => {
    const { name, value } = e.target;
    const numValue = Number(value);
    
    setAdElements(prev => {
      const newElements = [...prev];
      const updated = { ...newElements[selectedAdIndex] };
      
      if (name === 'left') {
        updated.left = numValue;
        updated.right = numValue + width;
      } 
      else if (name === 'right') {
        updated.right = numValue;
        updated.left = numValue - width;
      }
      else if (name === 'top') {
        updated.top = numValue;
        updated.bottom = numValue + height;
      }
      else if (name === 'bottom') {
        updated.bottom = numValue;
        updated.top = numValue - height;
      }
      
      newElements[selectedAdIndex] = updated;
      return newElements;
    });
  };

  const handleMove = (direction, amount) => {
    setAdElements(prev => {
      const newElements = [...prev];
      const currentAd = { ...newElements[selectedAdIndex] };
      const currentWidth = currentAd.right - currentAd.left;
      const currentHeight = currentAd.bottom - currentAd.top;
      
      switch (direction) {
        case 'left':
          currentAd.left = Math.max(0, currentAd.left - amount);
          currentAd.right = currentAd.left + currentWidth;
          break;
        case 'right':
          currentAd.right = Math.max(currentAd.right + amount, 0);
          currentAd.left = currentAd.right - currentWidth;
          break;
        case 'up':
          currentAd.top = Math.max(0, currentAd.top - amount);
          currentAd.bottom = currentAd.top + currentHeight;
          break;
        case 'down':
          currentAd.bottom = Math.max(currentAd.bottom + amount, 0);
          currentAd.top = currentAd.bottom - currentHeight;
          break;
        default:
          break;
      }
      
      newElements[selectedAdIndex] = currentAd;
      return newElements;
    });
    
    if (window.updateAdPosition) {
      window.updateAdPosition(selectedAdIndex, adElements[selectedAdIndex]);
    }
  };

  return (
    <>
      <Box
        className="card-bg"
        sx={{
          border: '1px solid',
          borderColor: palette.neutral[200],
          height: 'auto',
          padding: '20px'
        }}
        mb={6}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{
              letterSpacing: '-0.5px',
              color: palette.neutral[800],
            }}
          >
            Position{' '}
            <Typography
              component="span"
              fontWeight={400}
              sx={{
                fontSize: '14px',
                lineHeight: '20px',
                letterSpacing: '-0.25px',
                color: palette.neutral[500],
              }}
            >
              (pixels)
            </Typography>
          </Typography>
          
          <Box>
            <ButtonGroup>
              <Button 
                variant={selectedAdIndex === 0 ? "contained" : "outlined"} 
                color="primary" 
                onClick={() => switchAd(0)}
              >
                Ad 1
              </Button>
              <Button 
                variant={selectedAdIndex === 1 ? "contained" : "outlined"} 
                color="primary" 
                onClick={() => switchAd(1)}
              >
                Ad 2
              </Button>
            </ButtonGroup>
          </Box>
        </Box>

        <Box mb={2}>
          <Typography variant="body2" sx={{ color: palette.neutral[600] }}>
            Size: {width} × {height} px (fixed)
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={6}>
            <Typography variant="body2" gutterBottom>Left</Typography>

            <UiComponents.CustomInput
                name="left"
                type="number"
                value={selectedAd.left}
                onChange={handleChange}
                size="small"
                fullWidth
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ marginRight: '0px' }}>
                      px
                    </InputAdornment>
                  ),
                }}
              />            
          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2" gutterBottom>Top</Typography>
       

            <UiComponents.CustomInput
                name="top"
                type="number"
                value={selectedAd.top}
                onChange={handleChange}
                size="small"
                fullWidth
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ marginRight: '0px' }}>
                      px
                    </InputAdornment>
                  ),
                }}
              />    

          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2" gutterBottom>Right</Typography>
        
            <UiComponents.CustomInput
                name="right"
                type="number"
                value={selectedAd.right}
                onChange={handleChange}
                size="small"
                fullWidth
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ marginRight: '0px' }}>
                      px
                    </InputAdornment>
                  ),
                }}
              />   
          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2" gutterBottom>Bottom</Typography>            

          <UiComponents.CustomInput
                name="bottom"
                type="number"
                value={selectedAd.bottom}
                onChange={handleChange}
                size="small"
                fullWidth
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ marginRight: '0px' }}>
                      px
                    </InputAdornment>
                  ),
                }}
              /> 
          </Grid>

          <Grid item xs={12}>
            <Typography variant="body2" gutterBottom>Move Ad</Typography>
            <Box display="flex" justifyContent="center" flexDirection="column" alignItems="center">
              <Button 
                variant="outlined" 
                size="small" 
                onClick={() => handleMove('up', 5)}
                sx={{ mb: 1, width: '100px' }}
              >
                Up
              </Button>
              <Box display="flex" justifyContent="center">
                <Button 
                  variant="outlined" 
                  size="small" 
                  onClick={() => handleMove('left', 5)}
                  sx={{ mr: 1, ml: 1, width: '100px' }}
                >
                  Left
                </Button>
                <Button 
                  variant="outlined" 
                  size="small" 
                  onClick={() => handleMove('right', 5)}
                  sx={{ ml: 1, mr: 1, width: '100px' }}
                >
                  Right
                </Button>
              </Box>
              <Button 
                variant="outlined" 
                size="small" 
                onClick={() => handleMove('down', 5)}
                sx={{ mt: 1, width: '100px' }}
              >
                Down
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Button 
              variant="contained" 
              color="primary"
              fullWidth
              onClick={updateAdPosition}
            >
              Apply
            </Button>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddPlacementPosition;
