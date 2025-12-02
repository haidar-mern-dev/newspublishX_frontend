import { Badge, Box, IconButton, Typography } from '@mui/material';
import 'assets/scss/pageTracker/Header.scss';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  FileText,
  Image,
  Info,
  Printer,
  Search,
  TextCursorInput,
} from 'lucide-react';
import CustomButton from 'components/form/Button';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import { CustomBadge, CustomIconButton } from '../ui';
import * as UiComponents from '../ui';

const Header = ({ data, toggleExpand, expanded, setIsModalOpen }) => {
  return (
    <Box className="trackerItemHeader">
      <Box display={'flex'} alignItems={'center'}>
        <Box className="trackers-arrow" >
          <CustomIconButton onClick={toggleExpand} size="large" color='secondary'>
            {expanded ? <ChevronDown /> : <ChevronRight />}
          </CustomIconButton>
        </Box>
        <Box>
          <Typography variant="h6" sx={{fontWeight: '700'}}>
            {data?.pages.length}{' '}
            {data?.pages.length == 0 ? '<span>(not assigned pages)</span>' : ''}
          </Typography>
        </Box>
      </Box>
      <Box className="header-right">
        <Box className="buttonsGroup">
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            className="iconButton"
            size="large"
          >
            <Search size={16} />
          </UiComponents.CustomButton>
          <UiComponents.CustomButton size='large' variant="outlined" color="primary" onClick={() => setIsModalOpen(true)}>
            New Article
          </UiComponents.CustomButton>
          
        </Box>
        <Box className="buttonsGroup">
          <CustomBadge
            label={`${data?.status}`}
            color="primary"
            className="track-badges"
          />
          <Typography variant="body2" className="international-label"
            sx={{
              color: palette.neutral[800],
            }}
          >
            International
          </Typography>
          <Badge color="primary" className="badge">
            <FileText size={18} />
            <Typography
              variant='body2'
              className='labels-texts'              
            >955</Typography>
          </Badge>
          <Badge color="primary" className="badge">
            <Image size={18} />
            <Typography
              variant='body2'
              className='labels-texts'              
            >3</Typography>
          </Badge>
          <Badge color="primary" className="badge">
            <Info size={18} />
          </Badge>
        </Box>
        <Box className="buttonsGroup">
          <Badge color="primary" className="badge">
            <Printer size={20} />
          </Badge>
          <Badge color="primary" className="badge">
            <TextCursorInput size={20} />
          </Badge>
          <UiComponents.CustomImage
            alt="image"
            src={Images.idGraphics}
            className="id-img"
            
          ></UiComponents.CustomImage>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
