import { Container, Box, CircularProgress, Card, Grid, Divider, Typography } from '@mui/material';
import { ArrowDownNarrowWide } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/common/Header';
import { PATHS } from '../../../../routes/routePaths';
import palette from '../../../../theme/palette';
import { CustomButton, CustomDatePicker, CustomGridToggle, CustomInput, CustomSelect } from '../../../ui';
import PredefinedPlansGrid from './PredefinedPlansGrid';
import PredefinedPlansList from './PredefinedPlansList';

const breadcrumbs = [
  { label: 'Predefined Plans', to: PATHS.PREDEFINED_PLANS },
  { label: 'Edit', to: '' },
];

const EditPredefinedPlans = () => {
  const navigate = useNavigate();

  const [listStyle, setListStyle] = useState('grid');
  const [loading, setLoading] = useState(false);
  // setLoading(false);
  return (
    <>
      <Header title="Edit Predefined Plans" breadcrumbs={breadcrumbs} >
        <CustomButton
          variant='outlined'
          onClick={() => navigate(PATHS.PREDEFINED_PLANS)}
        >
          Discord
        </CustomButton>
        <CustomButton
          onClick={() => setLoading(false)}
        >
          Save
        </CustomButton>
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
              <Card
                sx={{
                  background: 'white',
                  padding: '12px 20px',
                  marginBottom: '16px',
                }}
              >
                <Grid container spacing={2}>
                  <Grid item lg={2} md={3}>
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
                  <Grid item lg={2} md={3} >
                    <CustomDatePicker label="Issue Date"
                      name="issueDate"
                      isStar={true}
                      customHeight="37px"
                    // onChange={(value) => handleCategoryChange(value)} 
                    />
                  </Grid>
                  <Grid item lg={2} md={3} >
                    <CustomInput
                      label="Maquette Name"
                      name="maquetteName"
                    // onChange={(value) => handleCategoryChange(value)}
                    />
                  </Grid>
                  <Grid item lg={2} md={3} >
                    <CustomSelect
                      label="Page Number"
                      name="pageNumber"
                      placeholder='Page Number'
                      options={[
                        { value: '1', label: 'Page number 1' },
                        { value: '2', label: 'Page number 2' },
                      ]}
                    // onChange={(value) => handleCategoryChange(value)}
                    />
                  </Grid>
                  <Grid item lg={2} md={3} >
                    <CustomSelect
                      label="Action"
                      name="action"
                      placeholder='Select Action'
                      options={[
                        { value: '1', label: 'action number 1' },
                        { value: '2', label: 'action number 2' },
                      ]}
                    // onChange={(value) => handleCategoryChange(value)}
                    />
                  </Grid>
                  <Grid item lg={2} md={3} >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
                      <Divider orientation="vertical" flexItem />
                      <CustomButton
                        variant="contained"
                        color="primary"
                      // onClick={() => handleCategoryChange(value)}
                      >
                        Advance Plan
                      </CustomButton>
                      <Box sx={{ marginTop: '8px' }}>

                        <ArrowDownNarrowWide size={18} color='blue' />
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Card>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
                <CustomGridToggle
                  listStyle={listStyle}
                  setListStyle={setListStyle}
                />
              </Box>
              <Card
                sx={{
                  background: 'white',
                  padding: '12px 20px',
                  marginBottom: '16px',
                }}
              >
                <Typography
                  variant="span"
                  sx={{
                    color: palette.neutral[900],
                    fontWeight: '700',
                    paddingLeft: '7px',
                  }}
                >
                  News Paper
                </Typography>
                <Box sx={{ marginTop: '16px' }}>

                  {listStyle === 'list' && (
                    <PredefinedPlansList />
                  )}
                  {listStyle === 'grid' && (
                    <PredefinedPlansGrid
                    // data={[]}

                    />
                  )}
                </Box>
              </Card>
            </>
          )}
        </>
      </Container>
    </>
  );
};

export default EditPredefinedPlans;
