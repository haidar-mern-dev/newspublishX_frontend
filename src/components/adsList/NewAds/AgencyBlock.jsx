import { Grid, Typography } from '@mui/material';
import * as UiComponents from '../../ui';

const AgencyBlock = () => {
  return (
    <>
      <Typography className="formSectionTitle mainSectionTitle" variant="h6">
        Agency Block
      </Typography>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomInput
              label="Agency Discount (%)"
              id="inputName"
              size="large"
              fullWidth
              type="number"
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default AgencyBlock;
