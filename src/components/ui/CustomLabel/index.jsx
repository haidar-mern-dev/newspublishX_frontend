import PropTypes from 'prop-types';
import styles from './style.module.scss';

const CustomLabel = ({
  label,
  id,
  required = false,
  size = 'small',
  disabled = false,
}) => {
  return (
    <label
      htmlFor={id}
      className={`${
        size === 'small'
          ? styles.labelSm
          : size === 'medium'
          ? styles.labelMd
          : size === 'large'
          ? styles.labelLg
          : ''
      } ${disabled ? styles.disabledLabel : ''}`}
    >
      {label}
      {required && <span className={styles.required}>*</span>}
    </label>
  );
};

CustomLabel.propTypes = {
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  id: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  required: PropTypes.bool,
  disabled: PropTypes.bool,
};

export default CustomLabel;
