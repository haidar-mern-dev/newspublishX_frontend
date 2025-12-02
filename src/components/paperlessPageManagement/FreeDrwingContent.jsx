import { Box, Typography } from '@mui/material';
import {
  Hand,
  Pencil,
  Square,
  Circle,
  PictureInPicture,
  Eraser,
  Camera,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { Fragment, useState, useEffect } from 'react';
import { CirclePicker } from 'react-color';
import palette from '../../theme/palette';
import {
  CustomButton,
  CustomIconButton,
  CustomSeperator,
} from '../ui';
import styles from './FreeDrawingContent.module.scss';

const FreeDrwingContent = ({
  onToolSelect,
  currentColor,
  onColorChange,
  brushSize,
  onBrushSizeChange,
  selectedTool: externalSelectedTool
}) => {
  const FreeDrawingOptions = [
    {
      id: 1,
      icon: Hand,
      title: 'Hand',
    },
    {
      id: 2,
      icon: Pencil,
      title: 'Pencil',
    },
    {
      id: 3,
      icon: Square,
      title: 'Square',
    },
    {
      id: 4,
      icon: Circle,
      title: 'Circle',
    },
    {
      id: 5,
      icon: PictureInPicture,
      title: 'Picture In Picture',
    },
    {
      id: 6,
      icon: Eraser,
      title: 'Eraser',
    },
    {
      id: 7,
      icon: Camera,
      title: 'Camera',
    },
  ];

  const [selectedTool, setSelectedTool] = useState(FreeDrawingOptions[0]);

  // Sync with external selected tool if provided
  useEffect(() => {
    if (externalSelectedTool) {
      setSelectedTool(externalSelectedTool);
    }
  }, [externalSelectedTool]);

  const brushSizes = [
    { size: 2, label: 'XS' },
    { size: 4, label: 'S' },
    { size: 6, label: 'M' },
    { size: 10, label: 'L' },
    { size: 14, label: 'XL' },
  ];

  const colors = [
    '#000000',
    '#FF0000',
    '#00FF00',
    '#0000FF',
    '#FFFF00',
    '#FF00FF',
    '#00FFFF',
    '#FFFFFF',
    '#808080',
    '#800000',
    '#808000',
    '#008000',
    '#800080',
    '#008080',
    '#000080',
    '#FFA500',
  ];

  const handleToolSelect = (tool) => {
    setSelectedTool(tool);
    onToolSelect && onToolSelect(tool);
  };

  return (
    <Fragment>
      <Box className={styles.leftSideWrap + ' noScrollBar'}>
        <Box>
          <Typography fontWeight="600" mb={3}>
            Tools
          </Typography>
          <Box className={styles.freeDrawingToolsWrap}>
            {FreeDrawingOptions.map((option) => (
              <CustomIconButton
                key={option.id}
                size="large"
                sx={
                  selectedTool.id === option.id
                    ? {
                        backgroundColor: palette.primary[800],
                        color: palette.background.default,
                        '&:hover': {
                          backgroundColor: palette.primary[800],
                        },
                      }
                    : { color: palette.neutral[600] }
                }
                color={selectedTool.id === option.id ? 'primary' : 'secondary'}
                onClick={() => handleToolSelect(option)}
              >
                <option.icon />
              </CustomIconButton>
            ))}
          </Box>
        </Box>
        <CustomSeperator
          width="100%"
          height="1px"
          color={palette.neutral[200]}
        />
        <Box className={styles.paperlessSlider}>
          <Typography fontWeight="600" mb={3}>
            Pen Size
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {brushSizes.map(({ size, label }) => (
              <CustomButton
                key={size}
                size="small"
                variant={brushSize === size ? 'contained' : 'outlined'}
                onClick={() => onBrushSizeChange(size)}
                sx={{
                  minWidth: '40px',
                  height: '40px',
                  borderRadius: '8px',
                }}
              >
                {label}
              </CustomButton>
            ))}
          </Box>
        </Box>
        <CustomSeperator
          width="100%"
          height="1px"
          color={palette.neutral[200]}
        />
        <Box className={styles.paperlessSlider}>
          <Typography fontWeight="600" mb={3}>
            Select Color
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              sx={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                border: `1px solid ${palette.neutral[200]}`,
                backgroundColor: currentColor,
              }}
            />
            <CirclePicker
              colors={colors}
              color={currentColor}
              onChange={(color) => onColorChange(color.hex)}
              width="100%"
              circleSize={24}
              circleSpacing={8}
            />
          </Box>
        </Box>
        <CustomSeperator
          width="100%"
          height="1px"
          color={palette.neutral[200]}
        />
        <Box className={styles.paperlessSlider}>
          <Typography fontWeight="600" mb={3}>
            Preview
          </Typography>
          <CustomButton size="large" sx={{ width: '100%' }}>
            Articles
          </CustomButton>
        </Box>
      </Box>
    </Fragment>
  );
};

FreeDrwingContent.propTypes = {
  onToolSelect: PropTypes.func,
  currentColor: PropTypes.string,
  onColorChange: PropTypes.func,
  brushSize: PropTypes.number,
  onBrushSizeChange: PropTypes.func,
  selectedTool: PropTypes.object,
};

export default FreeDrwingContent;
