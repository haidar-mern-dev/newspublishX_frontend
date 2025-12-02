import { Box, Grid, Typography } from '@mui/material';
import { useState } from 'react';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const Author = ({ isView }) => {
  const [type, setType] = useState([]);
  const [country, setCountry] = useState([]);
  const [pubtype, setPubtype] = useState([]);

  const typeOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];
  const countryOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];
  const pubtypeOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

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
          Author
        </Typography>
      </Box>

      <Box className="author-row">
        <Grid container spacing={5} mt={2}>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Author Name"
              disabled={isView}
              //size="large"
              required={true}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomSelect
              label="Type"
              //size="large"
              disabled={isView}
              value={type}
              onChange={(event) => setType(event.target.value)}
              options={typeOptions}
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
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Email"
              disabled={isView}
            //size="large" 
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Telephone"
              disabled={isView}
              //size="large"
              type="number"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Author Initials"
              disabled={isView}
            //size="large" 
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomInput
              label="Mobile"
              //size="large"
              disabled={isView}
              type="number"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={3}>
            <UiComponents.CustomSelect
              label="Channel Type"
              //size="large"
              disabled={isView}
              value={pubtype}
              onChange={(event) => setPubtype(event.target.value)}
              options={pubtypeOptions}
            />
          </Grid>

          <Grid item xs={12} sm={12} md={12} lg={12}>
            <UiComponents.CustomFileUpload
              disabled={isView}
              label="Select an image to upload"
              subLabel="or drag and drop it here"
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

export default Author;
