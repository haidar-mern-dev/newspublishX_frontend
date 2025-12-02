import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import PropTypes from 'prop-types';

const CustomTab = ({
  tabs = [],
  value,
  onChange,
  maxWidth = { xs: 320, sm: 480 },
  variant = 'scrollable',
  showScrollButtons = true,
}) => {
  const handleChange = (event, newValue) => {
    onChange?.(newValue);
  };

  return (
    <Box sx={{ maxWidth, mb: 4 }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant={variant}
        scrollButtons={showScrollButtons}
        allowScrollButtonsMobile={showScrollButtons}
        aria-label="custom tabs"
        sx={{ borderBottom: '1px solid #E0E0E0' }}
      >
        {tabs.map((tab, index) => (
          <Tab key={index} label={tab} sx={{ fontWeight: 700 }} />
        ))}
      </Tabs>
    </Box>
  );
};

CustomTab.propTypes = {
  tabs: PropTypes.array.isRequired,
  value: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  maxWidth: PropTypes.object,
  variant: PropTypes.string,
  showScrollButtons: PropTypes.bool,
};

export default CustomTab;
