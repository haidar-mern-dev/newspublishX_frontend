import { Box, Grid, TextField, Typography } from '@mui/material';
import 'assets/scss/digitalBuilder/SubHeader.scss';
import { Plus } from 'lucide-react';
import CustomButton from 'components/form/Button';

const SubHeader = ({ toggleDrawer }) => {
  return (
    <Box className="sub-header">
      <Grid container alignItems="center" spacing={0}>
        <Grid>
          <Box className="sub-header-form">
            <Typography variant="subtitle1" className="menu-label">
              Menu Name
            </Typography>
            <TextField
              variant="outlined"
              size="small"
              defaultValue="Sections top menu JM"
              fullWidth
              className="menu-text-field"
            />
          </Box>
        </Grid>
        <Grid className="add-menu-button-container">
          <CustomButton
            variant="contained"
            size="small"
            className="small-padded-bold-button"
            startIcon={<Plus size={16} />}
            onClick={() => toggleDrawer(true)}
          >
            Add Menu Items
          </CustomButton>
        </Grid>
      </Grid>
      <Box sx={{ pt: 4 }}>
        <Typography variant="body2">
          Drag the items into the order your prefer. Click the arrow on the
          right of the item to reveal additional configuration options.
        </Typography>
      </Box>
    </Box>
  );
};

export default SubHeader;
