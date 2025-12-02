import { Box, Grid, InputAdornment } from '@mui/material';
import { useState } from 'react';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const CreateNewLinksPopup = ({ open, handleClose }) => {
  const [channel, setChannel] = useState([]);
  const [section, setSection] = useState([]);
  const [color, setColor] = useState([]);
  const [adPage, setAdPage] = useState([]);
  const [status, setStatus] = useState([]);
  const [page, setPage] = useState([]);
  const [adSize, setAdSize] = useState([]);
  const [column, setColumn] = useState([]);

  const channelOptions = [{ value: 'Layoutprint', label: 'Layoutprint' }];

  const sectionOptions = [
    { value: 'culture', label: 'culture' },
    { value: 'Economics', label: 'Economics' },
    { value: 'First Page', label: 'First Page' },
    { value: 'International', label: 'International' },
    { value: 'Last Page', label: 'Last Page' },
    { value: 'Lifestyle', label: 'Lifestyle' },
    { value: 'Local', label: 'Local' },
    { value: 'media', label: 'media' },
    { value: 'Monday', label: 'Monday' },
  ];

  const colorOptions = [
    { value: 'Black & White', label: 'Black & White' },
    { value: 'Colored', label: 'Colored' },
    { value: 'one color', label: 'one color' },
    { value: 'two colors', label: 'two colors' },
  ];

  const adPageOptions = [
    { value: 'PAGE 1', label: 'PAGE 1' },
    { value: 'PAGE 2', label: 'PAGE 2' },
    { value: 'PAGE 3', label: 'PAGE 3' },
    { value: 'PAGE 4', label: 'PAGE 4' },
    { value: '2752024', label: '2752024' },
  ];

  const statusOptions = [
    { value: '2752024', label: '2752024' },
    { value: 'Canceled', label: 'Canceled' },
    { value: 'For Publishing', label: 'For Publishing' },
    { value: 'New', label: 'New' },
    { value: 'old', label: 'old' },
    { value: 'Published', label: 'Published' },
    { value: 'testingss', label: 'testingss' },
  ];

  const pageOptions = [{ value: 'Dummny Text', label: 'Dummny Text' }];

  const adSizeOptions = [
    { value: 'custom', label: 'custom' },
    { value: 'Inside Ad Small', label: 'Inside Ad Small' },
    { value: 'Size 1', label: 'Size 1' },
    { value: 'Size 2', label: 'Size 2' },
  ];

  const columnOptions = [
    { value: 'cm', label: 'cm' },
    { value: 'Column', label: 'Column' },
  ];

  return (
    <>
      <ReusableModal open={open} handleClose={handleClose} title="Link Ad">
        <Box className="noBg">
          <Grid container spacing={6}>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="Channel"
                value={channel}
                onChange={(event) => setChannel(event.target.value)}
                options={channelOptions}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="Section"
                value={section}
                onChange={(event) => setSection(event.target.value)}
                options={sectionOptions}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="Color"
                value={color}
                onChange={(event) => setColor(event.target.value)}
                options={colorOptions}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="Ad Page"
                value={adPage}
                onChange={(event) => setAdPage(event.target.value)}
                options={adPageOptions}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="Status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                options={statusOptions}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="Page"
                value={page}
                onChange={(event) => setPage(event.target.value)}
                options={pageOptions}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomInput label="Price" id="inputName" />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomInput
                label="Reservations per day:"
                id="inputName"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="Ad Size"
                value={adSize}
                onChange={(event) => setAdSize(event.target.value)}
                options={adSizeOptions}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomInput
                label="Height"
                id="inputName"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ marginRight: '0px' }}>
                      cm
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <Grid container spacing={6}>
                <Grid item xs={6} sm={6} md={6}>
                  <UiComponents.CustomInput label="Width" id="inputName" />
                </Grid>
                <Grid item xs={6} sm={6} md={6}>
                  <UiComponents.CustomSelect
                    label="&nbsp;"
                    value={column}
                    onChange={(event) => setColumn(event.target.value)}
                    options={columnOptions}
                  />
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomDatePicker
                label="From"
                placeholder="Select Date"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <UiComponents.CustomDatePicker
                label="To"
                placeholder="Select Date"
              />
            </Grid>
          </Grid>

          <Box mt={7} display="flex" justifyContent="flex-end" gap={5}>
            <UiComponents.CustomButton
              variant="outlined"
              size="large"
              color="primary"
              onClick={handleClose}
            >
              Close
            </UiComponents.CustomButton>
            <UiComponents.CustomButton
              variant="contained"
              size="large"
              color="primary"
            >
              Link Ad
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

export default CreateNewLinksPopup;
