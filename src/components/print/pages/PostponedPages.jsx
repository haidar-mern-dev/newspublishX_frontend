import { Box, CircularProgress, Container, Grid } from '@mui/material';
import { useState } from 'react';

import Header from 'components/common/Header';

import { PATHS } from '../../../routes/routePaths';
import { CustomButton, CustomSelect } from '../../ui';

import PostponedPlansGrid from './postponedPages/PostponedPlansGrid';

const breadcrumbs = [
  { label: 'Print', to: '' },
  { label: 'Postponed Pages', to: PATHS.POSTPONED_PAGES },
];

const PostponedPages = () => {
  // const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  return (
    <>
      <Header title="Postponed Pages" breadcrumbs={breadcrumbs}>
        <CustomButton onClick={() => setLoading(false)}>Save</CustomButton>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          {loading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="100vh"
            >
              <CircularProgress />
            </Box>
          ) : (
            <>
              <Box
                sx={{
                  marginBottom: '16px',
                }}
              >
                <Grid container spacing={2}>
                  <Grid item md={3}>
                    <CustomSelect
                      label="Channel"
                      name="channel"
                      options={[
                        { value: '1', label: 'Channel 1' },
                        { value: '2', label: 'Channel 2' },
                        { value: '3', label: 'Channel 3' },
                        { value: '4', label: 'Channel 4' },
                        { value: '5', label: 'Channel 5' },
                      ]}
                      // onChange={(value) => handleCategoryChange(value)}
                    />
                  </Grid>
                  <Grid item md={3}>
                    <CustomSelect
                      label="Section"
                      name="section"
                      options={[
                        { value: '1', label: 'Section 1' },
                        { value: '2', label: 'Section 2' },
                        { value: '3', label: 'Section 3' },
                        { value: '4', label: 'Section 4' },
                        { value: '5', label: 'Section 5' },
                      ]}
                      // onChange={(value) => handleCategoryChange(value)}
                    />
                  </Grid>
                  <Grid item md={3}>
                    <CustomSelect
                      label="Action"
                      name="action"
                      placeholder="Select Action"
                      options={[
                        { value: '1', label: 'action number 1' },
                        { value: '2', label: 'action number 2' },
                      ]}
                      // onChange={(value) => handleCategoryChange(value)}
                    />
                  </Grid>
                  <Grid item md={3} sx={{ marginTop: '28px' }}>
                    <CustomButton
                      variant="contained"
                      color="primary"
                      // onClick={() => handleCategoryChange(value)}
                    >
                      Search
                    </CustomButton>
                  </Grid>
                </Grid>
              </Box>
              <PostponedPlansGrid />
            </>
          )}
        </>
      </Container>
    </>
  );
};

export default PostponedPages;
