import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { Box, IconButton, Grid } from '@mui/material';
import { useState } from 'react';
import { CustomImage } from '../../ui';

const iconData = [
  'https://fastly.picsum.photos/id/866/536/354.jpg?hmac=tGofDTV7tl2rprappPzKFiZ9vDh5MKj39oa2D--gqhA',
  'https://fastly.picsum.photos/id/1084/536/354.jpg?grayscale&hmac=Ux7nzg19e1q35mlUVZjhCLxqkR30cC-CarVg-nlIf60',
  'https://fastly.picsum.photos/id/1060/536/354.jpg?blur=2&hmac=0zJLs1ar00sBbW5Ahd_4zA6pgZqCVavwuHToO6VtcYY',
  'https://fastly.picsum.photos/id/768/536/354.jpg?hmac=NRHUkUbZ0FtSPMgfC1o-9Z6TM0jd9cbrcbAtU7A-KVQ',
  'https://fastly.picsum.photos/id/237/536/354.jpg?hmac=i0yVXW1ORpyCZpQ-CknuyV-jbtU7_x9EBQVhvT5aRr0',
];

const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const goNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % iconData.length);
  };

  const goPrevious = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? iconData.length - 1 : prevIndex - 1
    );
  };

  const goToIndex = (index) => {
    setActiveIndex(index);
  };

  return (
    <Box sx={{ maxWidth: '550px', textAlign: 'center', position: 'relative' }}>
      {/* Icon Display */}
      <Grid container direction="column" alignItems="center" sx={{ marginBottom: 2 }}>
        <CustomImage src={iconData[activeIndex]} alt={`icon ${activeIndex}`} style={{ width: '85%', marginBottom: 20 }} />
      </Grid>

      {/* Navigation Dots */}
      <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
        {iconData.map((_, index) => (
          <Box
            key={index}
            sx={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: activeIndex === index ? 'blue' : 'gray',
              margin: '0 5px',
              cursor: 'pointer',
            }}
            onClick={() => goToIndex(index)}
          />
        ))}
      </Box>

      {/* Carousel Controls */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', position: 'absolute', top: '50%', width: '100%', transform: 'translateY(-50%)' }}>
        <IconButton onClick={goPrevious} color="primary">
          <ChevronLeft sx={{fontSize: '16px !important'}} />
        </IconButton>
        <IconButton onClick={goNext} color="primary">
          <ChevronRight sx={{fontSize: '16px !important'}} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Carousel;
