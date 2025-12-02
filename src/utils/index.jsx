import { Box, Typography } from '@mui/material';
import dayjs from 'dayjs';
import palette from '../theme/palette';

export const decodeHTMLEntities = (text) => {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  return textarea.value;
};

export const createMarkup = (htmlString) => {
  return { __html: htmlString };
};

export const hexToRgba = (hex, opacity = 1) => {
  // Remove the hash if present
  hex = hex?.replace(/^#/, '');

  // Parse the hex values
  const r = parseInt(hex?.substring(0, 2), 16);
  const g = parseInt(hex?.substring(2, 4), 16);
  const b = parseInt(hex?.substring(4, 6), 16);

  // Return as rgba string
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatDateString = (dateString) => {
  try {
    // Parse the date string (format: DD-MM-YYYY HH:mm:ss)
    const [datePart, timePart] = dateString.split(' ');
    const [day, month, year] = datePart.split('-');
    const date = dayjs(`${year}-${month}-${day}T${timePart}`);
    const now = dayjs();

    if (now.diff(date, 'hour') < 24) {
      return date.fromNow();
    }

    return date.format('MMMM D, YYYY h:mm A');
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
};

export const formatTime2Digit = (date) => {
  const eventDate = new Date(date);
  return eventDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};


export const EmptyState = ({ message }) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '200px',
      border: `1px solid ${palette.neutral[200]}`,
      borderRadius: '4px',
      backgroundColor: palette.neutral[100],
    }}
  >
    <Typography variant="body1" color={palette.neutral[600]}>
      {message}
    </Typography>
  </Box>
);


export const truncateText = (text, length) => {
  return text.length > length ? text.substring(0, length) + '...' : text;
};
