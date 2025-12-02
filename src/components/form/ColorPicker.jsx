import { Edit as EditIcon } from '@mui/icons-material';
import { Box, InputLabel } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { SketchPicker } from 'react-color';
import ReactDOM from 'react-dom';
import theme from 'theme';
import { CustomIconButton } from '../ui';

const ColorPicker = ({ label, name, value, onChange }) => {
  const [showPicker, setShowPicker] = useState(false);
  const [currentColor, setCurrentColor] = useState(value || 'rgba(0, 0, 0, 1)');
  const [pickerPosition, setPickerPosition] = useState({ top: 100, left: 0 });
  const buttonRef = useRef(null);

  useEffect(() => {
    if (value !== currentColor) {
      setCurrentColor(value);
    }
  }, [value]);

  const handleClick = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPickerPosition({
        top: rect.bottom + window.scrollY - 150,
        left: rect.left + window.scrollX,
      });
    }
    setShowPicker((prev) => !prev);
  };

  const handleClose = () => {
    setShowPicker(false);
  };

  const handleChangeComplete = (color) => {
    const rgba = `rgba(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b}, ${color.rgb.a})`;
    setCurrentColor(rgba);
    onChange({ target: { name, value: rgba } });
  };

  return (
    <div>
      <InputLabel
        sx={{
          transform: 'none',
          position: 'initial',
          marginBottom: theme.spacing(2),
          fontSize: '14px',
        }}
        disableAnimation
        htmlFor={name}
      >
        {label}
      </InputLabel>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            ref={buttonRef}
            onClick={handleClick}
            style={{
              width: theme.spacing(6),
              height: theme.spacing(6),
              backgroundColor: currentColor,
              border: '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          />
          <span>{currentColor}</span>
        </Box>
        <Box>
          <CustomIconButton onClick={handleClick}>
            <EditIcon sx={{fontSize: '16px !important'}} />
          </CustomIconButton>
        </Box>
      </Box>
      {showPicker &&
        ReactDOM.createPortal(
          <Box
            sx={{
              position: 'absolute',
              top: pickerPosition.top,
              left: pickerPosition.left,
              zIndex: 1300,
            }}
          >
            <div
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              }}
              onClick={handleClose}
            />
            <SketchPicker
              color={currentColor}
              onChangeComplete={handleChangeComplete}
              onChange={handleChangeComplete}
              disableAlpha={false}
            />
          </Box>,
          document.body
        )}
    </div>
  );
};

ColorPicker.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};

export default ColorPicker;
