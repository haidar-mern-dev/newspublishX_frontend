import { Box } from '@mui/material';
import {
  LaptopMinimal,
  Tablet,
  Smartphone,
  Play,
  Upload,
  GalleryHorizontalEnd,
} from 'lucide-react';
import PropTypes from 'prop-types';
import CustomButton from '../../form/Button';

const DeviceSizeControls = ({
  parentSize,
  setParentSize,
  handleplayStoryVisibility,
  playStoryVisibility,
}) => (
  <Box
    className="topIcons"
    sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}
  >
    <CustomButton
      variant="text"
      color="primary"
      onClick={() => setParentSize('laptop')}
      className={parentSize === 'laptop' ? 'active' : ''}
    >
      <LaptopMinimal size={20} />
    </CustomButton>
    <CustomButton
      variant="text"
      color="primary"
      onClick={() => setParentSize('tablet')}
      className={parentSize === 'tablet' ? 'active' : ''}
    >
      <Tablet size={20} />
    </CustomButton>
    <CustomButton
      variant="text"
      color="primary"
      onClick={() => setParentSize('smartphone')}
      className={parentSize === 'smartphone' ? 'active' : ''}
    >
      <Smartphone size={20} />
    </CustomButton>
    <CustomButton
      variant="text"
      color="primary"
      onClick={handleplayStoryVisibility}
      className={playStoryVisibility ? 'active' : ''}
    >
      <Play size={20} />
    </CustomButton>
    <CustomButton variant="text" color="primary" disabled>
      <Upload size={20} />
    </CustomButton>
    <CustomButton variant="text" color="primary" disabled>
      <GalleryHorizontalEnd size={20} />
    </CustomButton>
  </Box>
);

DeviceSizeControls.propTypes = {
  parentSize: PropTypes.string.isRequired,
  setParentSize: PropTypes.func.isRequired,
  handleplayStoryVisibility: PropTypes.func.isRequired,
  playStoryVisibility: PropTypes.bool.isRequired,
};

export default DeviceSizeControls; 