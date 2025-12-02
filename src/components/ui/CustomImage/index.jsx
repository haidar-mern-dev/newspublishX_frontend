import PropTypes from 'prop-types';
import { useState } from 'react';
import Images from '../../../utils/images';

/**
 * Custom Image component that handles loading errors gracefully
 * by showing a default fallback image when the main image fails to load
 */
const CustomImage = ({
  src,
  alt = '',
  className = '',
  lazy,
  fallbackSrc = Images.defaultImage,
  onError,
  onLoad,
  style = {},
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  const handleImageLoad = (event) => {
    if (onLoad) {
      onLoad(event);
    }
  };

  const handleImageError = (event) => {
    setHasError(true);
    if (onError) {
      onError(event);
    }
  };

  const imageSrc = hasError ? fallbackSrc : src;

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      loading={lazy}
      onLoad={handleImageLoad}
      onError={handleImageError}
      style={style}
      {...props}
    />
  );
};

CustomImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string,
  className: PropTypes.string,
  lazy: PropTypes.string,
  fallbackSrc: PropTypes.string,
  onLoad: PropTypes.func,
  onError: PropTypes.func,
  style: PropTypes.object,
};

export default CustomImage;
