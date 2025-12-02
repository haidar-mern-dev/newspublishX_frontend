import { Grid, Typography } from '@mui/material';
import { useState } from 'react';
import * as UiComponents from '../../ui';

const OtherInfo = () => {

  const [status, setStatus] = useState([]);
  const [product, setProduct] = useState([]);
  const [language, setLanguage] = useState([]);

  const statusOptions = [    
    { value: 'Dummy Text', label: 'Dummy Text' },
  ];  
  
  const productOptions = [    
    { value: 'Dummy Text', label: 'Dummy Text' },
  ];

  const languageOptions = [    
    { value: 'Dummy Text', label: 'Dummy Text' },
  ];

  return (
    <>
      <Typography className="formSectionTitle mainSectionTitle" variant="h6">
        Other Info
      </Typography>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              options={statusOptions}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Product"
              value={product}
              onChange={(event) => setProduct(event.target.value)}
              options={productOptions}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Language"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              options={languageOptions}
              fullWidth
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default OtherInfo;
