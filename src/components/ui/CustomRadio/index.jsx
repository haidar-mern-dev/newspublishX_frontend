import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { styled } from '@mui/material/styles';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import CustomLabel from '../CustomLabel';
import styles from './style.module.scss';

const BpIcon = styled('span')(({ theme, size }) => ({
  borderRadius: '50%',
  width: size === 'large' ? 20 : 16,
  height: size === 'large' ? 20 : 16,
  backgroundColor: '#f5f8fa',
  backgroundImage:
    'linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))',
  border: `1px solid ${palette.neutral[400]}`,
  '.Mui-focusVisible &': {
    outline: `2px auto ${palette.primary[700]}`,
    outlineOffset: 2,
  },
  'input:hover ~ &': {
    backgroundColor: palette.neutral[50],
  },
  'input:disabled ~ &': {
    background: 'rgba(206,217,224,.5)',
    ...theme.applyStyles('dark', {}),
  },
}));

const BpCheckedIcon = styled(BpIcon)(({ size }) => ({
  backgroundColor: palette.primary[700],
  border: `1px solid ${palette.primary[700]}`,
  backgroundImage:
    'linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))',
  '&::before': {
    display: 'block',
    width: size === 'large' ? 18 : 14,
    height: size === 'large' ? 18 : 14,
    backgroundImage: `radial-gradient(${palette.neutral[50]},${palette.neutral[50]} 28%,transparent 32%)`,
    content: '""',
  },
  'input:hover ~ &': {
    backgroundColor: palette.primary[700],
  },
}));

// Inspired by blueprintjs
function BpRadio(props) {
  return (
    <Radio
      disableRipple
      color="default"
      checkedIcon={<BpCheckedIcon size={props.size} />}
      icon={<BpIcon size={props.size} />}
      {...props}
    />
  );
}

const CustomRadio = ({
  options,
  label,
  size = 'small',
  id,
  name,
  defaultValue,
  required = false,
  disabled = false,
  itemsSpacing = '16px',
  groupStyles,
  ...props
}) => {
  return (
    <FormControl fullWidth>
      <CustomLabel
        label={label}
        id={id}
        required={required}
        size={size}
        disabled={disabled}
      />
      <RadioGroup
        defaultValue={defaultValue}
        aria-labelledby={id}
        name={name}
        sx={groupStyles || {}}
        className={styles.radioGroup}
        {...props}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<BpRadio size={size} />}
            label={option.label}
            sx={{
              marginRight: itemsSpacing,
              '& .MuiFormControlLabel-label': {
                ...(size === 'large' && {
                  fontSize: '16px',
                  lineHeight: '20px',
                }),
              },
            }}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
};

CustomRadio.propTypes = {
  options: PropTypes.arrayOf(PropTypes.object).isRequired,
  label: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  defaultValue: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  itemsSpacing: PropTypes.string,
  groupStyles: PropTypes.object,
};

export default CustomRadio;
