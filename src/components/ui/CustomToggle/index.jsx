import { Switch, switchClasses } from '@mui/base/Switch';
import { Box } from '@mui/material';
import { styled } from '@mui/system';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import CustomLabel from '../CustomLabel';

const CustomToggle = ({
  label,
  id,
  required,
  size,
  checked,
  onChange,
  ...props
}) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Switch
        id={id}
        slots={{
          root: Root,
        }}
        required={required}
        checked={checked}
        onChange={onChange}
        {...props}
      />
      <CustomLabel
        label={label}
        id={id}
        required={required}
        size={size}
        {...props}
      />
    </Box>
  );
};
const blue = {
  200: '#99CCF3',
  500: '#007FFF',
  700: '#0059B2',
};

const Root = styled('span')(
  () => `
  box-sizing: border-box;
  font-size: 0;
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  cursor: pointer;

  &.${switchClasses.disabled} {
    opacity: 0.5;
    cursor: not-allowed;
  }

  & .${switchClasses.track} {
    box-sizing: border-box;
    background: ${palette.neutral[400]};
    border-radius: 24px;
    display: block;
    height: 100%;
    width: 100%;
    position: absolute;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 120ms;
  }

  &:hover .${switchClasses.track} {
  }

  &.${switchClasses.focusVisible} .${switchClasses.track} {
  }

  & .${switchClasses.thumb} {
    box-sizing: border-box;
    display: block;
    width: 16px;
    height: 16px;
    top: 2px;
    left: 2px;
    border-radius: 16px;
    background-color: #FFF;
    position: relative;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 120ms;
  }

  &.${switchClasses.checked} {
    .${switchClasses.thumb} {
      left: 18px;
      background-color: #fff;
      box-shadow: 0 1px 2px rgb(0 0 0 / 0.3);
    }

    .${switchClasses.track} {
      border: none;
      background: ${palette.primary[700]};
    }
  }

  &:hover .${switchClasses.checked} .${switchClasses.track} {
    background: ${blue[700]};
  }

  & .${switchClasses.input} {
    cursor: inherit;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    opacity: 0;
    z-index: 1;
    margin: 0;
  }
  `
);

CustomToggle.propTypes = {
  label: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  required: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium']),
  checked: PropTypes.bool,
  onChange: PropTypes.func,
};

export default CustomToggle;
