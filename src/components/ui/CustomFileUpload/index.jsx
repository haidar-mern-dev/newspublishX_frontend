import { Typography } from '@mui/material';
import { Upload } from 'lucide-react';
import PropTypes from 'prop-types';
import styles from './style.module.scss';

const CustomFileUpload = ({
  label,
  subLabel,
  setFiles,
  files,
  id,
  onlyIcon = false,
  isMultiple = true
}) => {
  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    if (!isMultiple) {
      setFiles(selectedFiles.slice(0, 1));
    } else {
      setFiles(selectedFiles);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const selectedFiles = Array.from(event.dataTransfer.files);
    if (!isMultiple) {
      setFiles(selectedFiles.slice(0, 1));
    } else {
      setFiles(selectedFiles);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  return (
    <div
      className={!onlyIcon ? styles.customFileUpload : null}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <input
        type="file"
        id={id}
        multiple
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      <label htmlFor={id}>
        <span className={styles.customFileUpload__icon}>
          <Upload size={24} />
        </span>
        {label && (
          <Typography
            variant="body2"
            fontWeight={700}
            sx={{ textAlign: 'center !important' }}
          >
            {label}
          </Typography>
        )}
        {subLabel && (
          <Typography
            variant="body2"
            className={styles.subLabel}
            mb={1}
            sx={{ textAlign: 'center !important' }}
          >
            {subLabel}
          </Typography>
        )}
      </label>
    </div>
  );
};

CustomFileUpload.propTypes = {
  setFiles: PropTypes.func.isRequired,
  files: PropTypes.array.isRequired,
  label: PropTypes.string.isRequired,
  subLabel: PropTypes.string,
  id: PropTypes.string.isRequired,
  onlyIcon: PropTypes.bool,
  isMultiple: PropTypes.bool,
};

export default CustomFileUpload;
