import { Card, Typography, Box, Link } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';

const QuickNavigation = ({
  title = 'Quick Navigation',
  items,
  isProfile = false,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleItemClick = (index) => {
    setSelectedIndex(index);
  };

  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        position: 'sticky',
        top: isProfile ? '20px' : '100px',
        boxShadow: 'none'
      }}
    >
      <Typography variant="h6" sx={{ marginBottom: '16px', fontWeight: '700' }}>
        {title}
      </Typography>
      {items.map((item, index) => (
        <Box
          key={index}
          sx={{
            display: 'flex',
            marginBottom: '10px',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <item.icon
            color={selectedIndex === index ? '#2960ec' : '#838799'}
            size={18}
          />
          <Link
            href={item.href}
            onClick={() => handleItemClick(index)}
            sx={{
              textDecoration: 'none',
              cursor: 'pointer',
              '&:hover': {
                color: 'blue !important',
              },
              color:
                selectedIndex === index
                  ? 'blue !important'
                  : 'black !important',
            }}
          >
            {item.title}
          </Link>
        </Box>
      ))}
    </Card>
  );
};

QuickNavigation.propTypes = {
  title: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.elementType.isRequired,
      title: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ).isRequired,
  isProfile: PropTypes.bool,
};

export default QuickNavigation;
