import { Box, Grid, Typography } from '@mui/material';
import { useState } from 'react';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const BankInfo = ({ isView }) => {
  const [type, setType] = useState([]);
  const [country, setCountry] = useState([]);
  const [currency, setCurrency] = useState([]);

  const typeOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];
  const countryOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];
  const currencyOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'flex-wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          color={palette.neutral[900]}
          letterSpacing="-0.5px"
        >
          Bank Info
        </Typography>
      </Box>

      <Box className="author-row">
        <Grid container spacing={5} mt={2}>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Bank Name"
              //size="large"
              disabled={isView}
              required={true}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="IBAN"
              //size="large"
              disabled={isView}
              required={true}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Account Number"
              //size="large"
              disabled={isView}
              required={true}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Swift Code"
              //size="large"
              disabled={isView}
              required={true}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Branch Name"
              //size="large"
              disabled={isView}
              required={true}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomSelect
              label="Country"
              //size="large"
              disabled={isView}
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              options={countryOptions}
            />
          </Grid>

          <Grid item xs={12} sm={12} md={12} lg={6}>
            <UiComponents.CustomInput
              disabled={isView}
              label="Bank Address"
            //size="large" 
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomSelect
              label="Payment Type"
              //size="large"
              disabled={isView}
              value={type}
              onChange={(event) => setType(event.target.value)}
              options={typeOptions}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomSelect
              label="Currency"
              //size="large"
              disabled={isView}
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              options={currencyOptions}
            />
          </Grid>
        </Grid>

        {!isView && <Box
          pt={5}
          pb={3}
          sx={{
            textAlign: 'right',
          }}
        >
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            //size="large"
            type="submit"
          >
            Save
          </UiComponents.CustomButton>
        </Box>}
      </Box>
    </>
  );
};

export default BankInfo;
