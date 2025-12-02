import { Box } from '@mui/material';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';

import Images from '../../../../utils/images';
import './AvatarInput.css';

const AvatarInput = ({ src, onError, onDelete }) => {
  const [hasError, setHasError] = useState(false);

  const handleImageError = (event) => {
    setHasError(true);
    if (onError) {
      onError(event);
    }
  };

  const imageSrc = hasError ? Images.defaultImage : src;

  return (
    <Box 
      className="avatar-input-container" 
      sx={{ 
        position: 'relative', 
        display: 'inline-block',
        width: 'fit-content',
        margin: '0 auto'
      }}
    >
      <div className="avatar-input">
        <img src={imageSrc} alt="Avatar" onError={handleImageError} />
        {onDelete && (
          <button
            className="avatar-delete-btn"
            onClick={onDelete}
            title="Delete avatar"
            type="button"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        )}
      </div>
    </Box>
  );
};

AvatarInput.propTypes = {
  src: PropTypes.string.isRequired,
  onError: PropTypes.func,
  onDelete: PropTypes.func,
};

export default AvatarInput;
