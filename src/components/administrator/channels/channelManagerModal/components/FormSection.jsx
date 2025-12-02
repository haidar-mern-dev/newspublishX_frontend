import { Card, Typography, Divider, Grid } from '@mui/material';
import PropTypes from 'prop-types';

const FormSection = ({ 
  id, 
  title, 
  children, 
  sx = {} 
}) => {
  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
        ...sx,
      }}
      id={id}
    >
      <Typography
        variant="h6"
        className="sectionTitle"
        sx={{ marginBottom: '8px' }}
      >
        {title}
      </Typography>
      <Divider sx={{ margin: '12px 0px' }} />
      <Grid container spacing={8}>
        {children}
      </Grid>
    </Card>
  );
};

FormSection.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  sx: PropTypes.object,
};

export default FormSection; 