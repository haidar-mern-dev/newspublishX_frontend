import { Box, Typography } from '@mui/material';
import { FileQuestion } from 'lucide-react';
import PropTypes from 'prop-types';

import palette from '../../theme/palette';
import { CustomButton } from '../ui';

const NoDataFound = ({
  title = 'No Data Found',
  description = 'There are no items matching your current filters. Try changing your search criteria.',
  icon: Icon = FileQuestion,
  iconSize = 64,
  iconColor = palette.neutral[400],
  buttonText = 'Reset Filters',
  onButtonClick,
  maxWidth = '500px',
  showButton = true,
  customStyles = {},
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        py: 10,
        textAlign: 'center',
        backgroundColor: palette.background.paper,
        borderRadius: 2,
        border: `1px dashed ${palette.neutral[300]}`,
        ...customStyles,
      }}
    >
      <Icon size={iconSize} color={iconColor} />
      <Box>
        <Typography variant="h5" fontWeight={600} gutterBottom>
          {title}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth, mb: showButton ? 3 : 0 }}
        >
          {description}
        </Typography>
        {showButton && onButtonClick && (
          <CustomButton
            onClick={onButtonClick}
            variant="contained"
            color="primary"
          >
            {buttonText}
          </CustomButton>
        )}
      </Box>
    </Box>
  );
};

NoDataFound.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  icon: PropTypes.elementType,
  iconSize: PropTypes.number,
  iconColor: PropTypes.string,
  buttonText: PropTypes.string,
  onButtonClick: PropTypes.func,
  maxWidth: PropTypes.string,
  showButton: PropTypes.bool,
  customStyles: PropTypes.object,
};

export default NoDataFound; 