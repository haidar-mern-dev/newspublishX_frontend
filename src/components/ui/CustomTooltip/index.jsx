import Tooltip from '@mui/material/Tooltip';

const CustomTooltip = ({
  title = 'Tooltip', // Tooltip text
  arrow = true, // Display an arrow
  placement = 'top', // Tooltip position
  children, // Content inside the tooltip
  ...props // Spread other props for flexibility
}) => {
  return (
    <Tooltip title={title} arrow={arrow} placement={placement} {...props}>
      {children}
    </Tooltip>
  );
};

export default CustomTooltip;
