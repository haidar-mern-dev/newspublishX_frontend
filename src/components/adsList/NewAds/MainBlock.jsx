import { Box, Typography, Grid } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import TableComponent from '../../common/TableComponent';
import * as UiComponents from '../../ui';

const MainBlock = () => {
  const [publication, setPublication] = useState([]);
  const options = [
    {
      value: 'In publishing',
      label: 'In publishing',
    },
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];

  const adsColumns = [
    { label: 'Mon', key: 'Mon', type: 'customHtml' },
    { label: 'Tue', key: 'Tue', type: 'customHtml' },
    { label: 'Wed', key: 'Wed', type: 'customHtml' },
    { label: 'Thu', key: 'Thu', type: 'customHtml' },
    { label: 'Fri', key: 'Fri', type: 'customHtml' },
    { label: 'Sat', key: 'Sat', type: 'customHtml' },
    { label: 'Sun', key: 'Sun', type: 'customHtml' },
  ];

  const adsData = [
    {
      Mon: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Tue: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Wed: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Thu: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Fri: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Sat: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Sun: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
    },
    {
      Mon: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Tue: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Wed: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Thu: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Fri: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Sat: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
      Sun: (
        <>
          <UiComponents.CustomCheckbox label={'02/04/2023'} />
        </>
      ),
    },
  ];

  return (
    <>
      <Typography className="formSectionTitle mainSectionTitle" variant="h6">
        Main Block
      </Typography>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomInput
              label="Ad Title"
              id="inputName"
              size="large"
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Ad Page"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12} lg={4}>
            <Box className="ar-radio-lists">
              <UiComponents.CustomRadio
                label=""
                id="radioName"
                name="radioName"
                className="ads-cust-radio"
                options={[
                  { value: '1', label: 'Choose Ad' },
                  { value: '2', label: 'Browse Ads' },
                ]}
                groupStyles={{
                  flexDirection: 'row',
                  marginLeft: '-7px',
                  marginTop: '-11px',
                }}              
              />
            </Box>
            
            <Box>
              <UiComponents.CustomButton variant="outlined" size="large">
                Choose Ad
              </UiComponents.CustomButton>
            </Box>
          </Grid>
        </Grid>
      </Grid>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Publication"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Ad Type"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12} lg={4}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Page"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                  minWidth={'100%'}
                />
              </Grid>
              <Grid item xs={6}>
                <Box
                  sx={{
                    paddingTop: '30px',
                  }}
                >
                  <UiComponents.CustomCheckbox
                    label="Follow Plan"
                    name="unchecked"
                  />
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Category"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Ad Size"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
            <Grid container spacing={2} mt={2}>
              <Grid item xs={6}>
                <UiComponents.CustomInput
                  label="Width"
                  id="inputName"
                  size="large"
                  fullWidth
                />
              </Grid>
              <Grid item xs={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="&nbsp;"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                  minWidth={'100%'}
                />
              </Grid>
            </Grid>
            <Grid container spacing={2} mt={2}>
              <Grid item xs={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Position"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                  minWidth={'100%'}
                />
              </Grid>
              <Grid item xs={6}>
                <UiComponents.CustomInput
                  label="Height (cm)"
                  id="inputName"
                  size="large"
                  fullWidth
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <Box>
              <UiComponents.CustomDatePicker
                label="From"
                size="large"
                fullWidth
              />
            </Box>
            <Box mt={5}>
              <UiComponents.CustomDatePicker
                label="To"
                size="Large"
                fullWidth
              />
            </Box>
          </Grid>
        </Grid>

        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4} mt={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Date Criteria"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Grid>
        </Grid>

        <Box mt={6}>
          <TableComponent
            columns={adsColumns}
            data={adsData}
            hasAction={false}
            // hasCheckbox={true}
            hasPagination={false}
          />
        </Box>

        <Box mt={4}>
          <Box
            sx={{
              marginLeft: '-9px',
            }}
          >
            <UiComponents.CustomCheckbox
              label="Mon"
              size="large"
              name="Daily"
            />
            <UiComponents.CustomCheckbox
              label="Tue"
              size="large"
              name="Daily"
            />
            <UiComponents.CustomCheckbox
              label="Wed"
              size="large"
              name="Daily"
            />
            <UiComponents.CustomCheckbox
              label="Thu"
              size="large"
              name="Daily"
            />
            <UiComponents.CustomCheckbox
              label="Fri"
              size="large"
              name="Daily"
            />
            <UiComponents.CustomCheckbox
              label="Sat"
              size="large"
              name="Daily"
            />
            <UiComponents.CustomCheckbox
              label="Sun"
              size="large"
              name="Daily"
            />
          </Box>
        </Box>
      </Grid>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomInput
              label="Ad Number"
              id="inputName"
              size="large"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Price $ (Not Discounted)"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <Box className="textbox-with-button">
              <UiComponents.CustomInput
                label="Company Name"
                id="inputName"
                size="large"
                fullWidth
              />
              <Box className="textbox-btn-space">
                <UiComponents.CustomButton
                  variant="outlined"
                  color="primary"
                  size="large"
                  className="btn-with-icons"
                >
                  <Plus size={18} />
                </UiComponents.CustomButton>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Grid>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <Box className="textbox-with-button">
              <UiComponents.CustomInput
                label="Agency Name"
                id="inputName"
                size="large"
                fullWidth
              />
              <Box className="textbox-btn-space">
                <UiComponents.CustomButton
                  variant="outlined"
                  color="primary"
                  size="large"
                  className="btn-with-icons"
                >
                  <Plus size={18} />
                </UiComponents.CustomButton>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Color"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomSelect
              size="large"
              label="Section"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Grid>
        </Grid>
      </Grid>

      <Grid className="initialSection subGreySection">
        <Grid container spacing={5}>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomTextarea
              label="Description"
              size="large"
              id="textareaName"
              minRows={6}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <UiComponents.CustomInput
              label="Reserved By"
              id="inputName"
              size="large"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={4}>
            <Box className="textbox-with-button">
              <UiComponents.CustomInput
                label="Agency Name"
                id="inputName"
                size="large"
                fullWidth
              />
              <Box className="textbox-btn-space">
                <UiComponents.CustomButton
                  variant="outlined"
                  color="primary"
                  size="large"
                  className="btn-with-icons"
                >
                  <Plus size={18} />
                </UiComponents.CustomButton>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Grid>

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

export default MainBlock;
