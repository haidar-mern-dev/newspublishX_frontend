import { Box, Typography } from '@mui/material';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import * as UiComponents from '../ui';


const NoResultFound = () => {
  return (
    <>
     {/* No result found */}
     <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '100px 0',
          }}
        >
          <UiComponents.CustomImage
            alt="image"
            src={Images.notFoundImg}
            className="img"
          ></UiComponents.CustomImage>

          <Typography
            fontWeight={700}
            variant="h2"
            mb={4}
            sx={{
              letterSpacing: '-0.5px',
              color: palette.primary[700],
              fontSize: '32px',
              lineHeight: '40px',
            }}
          >
            No Result Found
          </Typography>

          <Typography
            fontWeight={700}
            variant="small"
            mb={4}
            sx={{
              letterSpacing: '-0.25px',
              color: palette.neutral[800],
            }}
          >
            Try using the filters or a different keyword to find the articles
          </Typography>
        </Box>
        {/* No result found */}
    </>
  );
};

export default NoResultFound;
