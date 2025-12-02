import { Grid, Typography } from '@mui/material';
import * as UiComponents from '../../ui';

const CompanyBlock = () => {
  return (
    <>
      <Typography className="formSectionTitle mainSectionTitle" variant="h6">
        Company Block
      </Typography>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomInput
              label="Reservations per day"
              id="inputName"
              size="large"
              fullWidth
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default CompanyBlock;
