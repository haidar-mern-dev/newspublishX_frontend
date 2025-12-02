import { ButtonGroup } from '@mui/material';
import { Grip, StretchHorizontal } from 'lucide-react';
import palette from '../../../theme/palette';
import CustomIconButton from '../CustomIconButton';

const CustomGridToggle = ({ listStyle, setListStyle, size='large' }) => {
  return (
    <ButtonGroup
      sx={{
        backgroundColor: palette.neutral[50],
        border: `1px solid ${palette.neutral[200]}`,
        borderRadius: '4px',
        padding: '3px',
        gap: 2,
      }}
    >
      <CustomIconButton
        color={listStyle == 'grid' ? 'primary' : 'secondary'}
        size={size}
        sx={
          listStyle === 'grid' ? { backgroundColor: palette.primary[100] } : {}
        }
        onClick={() => setListStyle('grid')}
      >
        <Grip />
      </CustomIconButton>
      <CustomIconButton
        sx={
          listStyle === 'list' ? { backgroundColor: palette.primary[100] } : {}
        }
        color={listStyle == 'list' ? 'primary' : 'secondary'}
        size={size}
        onClick={() => setListStyle('list')}
      >
        <StretchHorizontal />
      </CustomIconButton>
    </ButtonGroup>
  );
};

export default CustomGridToggle;
