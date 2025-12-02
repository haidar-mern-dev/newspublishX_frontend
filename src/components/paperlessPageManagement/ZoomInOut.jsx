import { ButtonGroup, Typography } from '@mui/material';

import { ZoomIn, ZoomOut } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../theme/palette';
import { CustomIconButton } from '../ui';

const ZoomInOut = ({ value, zoomIn, zoomOut }) => {
  const zoomPercentage = value * 100;
  return (
    <ButtonGroup
      sx={{
        position: 'fixed',
        bottom: 20,
        right: '80px',
        zIndex: 1,
        alignItems: 'center',
        backgroundColor: palette.neutral[50],
        border: `1px solid ${palette.neutral[200]}`,
        borderRadius: '4px',
        padding: '3px',
        gap: 2,
      }}
    >
      <CustomIconButton color="secondary" onClick={zoomOut}>
        <ZoomOut />
      </CustomIconButton>
      <Typography variant="body2" color={palette.neutral[500]}>
        {zoomPercentage.toFixed(0)}%
      </Typography>
      <CustomIconButton color="secondary" onClick={zoomIn}>
        <ZoomIn />
      </CustomIconButton>
    </ButtonGroup>
  );
};

ZoomInOut.propTypes = {
  value: PropTypes.number.isRequired,
  zoomIn: PropTypes.func.isRequired,
  zoomOut: PropTypes.func.isRequired,
};

export default ZoomInOut;
