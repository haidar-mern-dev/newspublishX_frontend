import { Box, Grid, InputAdornment } from '@mui/material';
import { DollarSign } from 'lucide-react';
import { useState } from 'react';
import ReusableModal from '../../common/ReusableModal';

import * as UiComponents from '../../ui';


const EditAdLinkModal = ({ open, handleClose }) => {
  const [publication, setPublication] = useState([]);

  const [channel, setChannel] = useState([]);
  const [section, setSection] = useState([]);
  const [color, setColor] = useState([]);
  const [page, setPage] = useState([]);
  const [adsize, setAdsize] = useState([]);
  const [statuss, setStatuss] = useState([]);


  const options = [
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];
  const channelOptions = [
    { value: 'Layoutprint', label: 'Layoutprint' },
  ];

  const sectionOptions = [
    { value: 'Economics', label: 'Economics' },
    { value: 'Features', label: 'Features' },
    { value: 'Lifestyle', label: 'Lifestyle' },
    { value: 'Local', label: 'Local' },
    { value: 'Opinion', label: 'Opinion' },
    { value: 'Politics', label: 'Politics' },
    { value: 'Sports', label: 'Sports' },
    { value: 'Technology', label: 'Technology' },
  ];
  const colorOptions = [
    { value: 'Black &amp; White', label: 'Black &amp; White' },
    { value: 'Colored', label: 'Colored' },
    { value: 'one color', label: 'one color' },
    { value: 'two colors', label: 'two colors' },
  ];
  const pageOptions = [
    { value: 'Dummy Text', label: 'Dummy Text' },
  ];
  const adsizeOptions = [
    { value: 'custom', label: 'custom' },
    { value: 'Inside Ad Small', label: 'Inside Ad Small' },
  ];
  const statussOptions = [
    { value: 'Canceled', label: 'Canceled' },
    { value: 'For Publishing', label: 'For Publishing' },
    { value: 'New', label: 'New' },
    { value: 'old', label: 'old' },
    { value: 'Published', label: 'Published' },
    { value: 'testingss', label: 'testingss' },
  ];

  return (
    <ReusableModal open={open} handleClose={handleClose} title="Edit Ad Link">
      <Box className="noBg">
        <Grid container spacing={6}>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Channel"
              value={channel}
              onChange={(event) => setChannel(event.target.value)}
              options={channelOptions}
              size="large"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Section"
              value={section}
              onChange={(event) => setSection(event.target.value)}
              options={sectionOptions}
              size="large"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Color"
              value={color}
              onChange={(event) => setColor(event.target.value)}
              options={colorOptions}
              size="large"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Page"
              value={page}
              onChange={(event) => setPage(event.target.value)}
              options={pageOptions}
              size="large"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Ad Size"
              value={adsize}
              onChange={(event) => setAdsize(event.target.value)}
              options={adsizeOptions}
              size="large"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Status"
              value={statuss}
              onChange={(event) => setStatuss(event.target.value)}
              options={statussOptions}
              size="large"
            />
          </Grid>

          <Grid item xs={12} sm={12} md={12}>
            <UiComponents.CustomCheckbox
              label="Follow Plan"
              size="large"
              defaultChecked={false}
              name="checked"
              disableRipple
              sx={{
                marginLeft: '-5px',
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomDatePicker
              label="Issue Date"
              placeholder="Select Date"
              size="large"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Ad Size"
              value={adsize}
              onChange={(event) => setAdsize(event.target.value)}
              options={adsizeOptions}
              size="large"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="Ad Title"
              id="inputName"
              size="large"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="Ad Price"
              id="inputName"
              size="large"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <DollarSign size={18} />
                  </InputAdornment>
                ),
              }}
            />            
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="File Name"
              id="inputName"
              size="large"
            />
          </Grid>



          {/* <Grid
            gap={3}
            item
            xs={12}
            sm={6}
            md={6}
            sx={{
              display: 'flex',
            }}
          >
            <Grid item xs={6} sm={6} md={6}>
              <UiComponents.CustomInput
                label="Width"
                id="inputName"
                size="large"
              />
            </Grid>
            <Grid item xs={6} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="&nbsp;"
                value={publication}
                onChange={(event) => setPublication(event.target.value)}
                options={options}
                size="large"
              />
            </Grid>
          </Grid> */}
          {/* <Grid
            gap={3}
            item
            xs={12}
            sm={6}
            md={6}
            sx={{
              display: 'flex',
            }}
          >
            <Grid item xs={6} sm={6} md={6}>
              <UiComponents.CustomInput
                label="Height"
                id="inputName"
                size="large"
              />
            </Grid>
            <Grid item xs={6} sm={6} md={6}>
              <UiComponents.CustomSelect
                label="Position"
                value={publication}
                onChange={(event) => setPublication(event.target.value)}
                options={options}
                size="large"
              />
            </Grid>
          </Grid> */}

          {/* <Grid item xs={12} sm={4} md={4}>
            <UiComponents.CustomInput
              label="Ad Page"
              id="inputName"
              size="large"
            />
          </Grid>
           */}
          

          

          <Grid item xs={12} sm={12} md={12}>
            <UiComponents.CustomTextarea
              label="Description"
              id="textareaName"
              minRows={3}
            />
            <Box mt={6}>
              <UiComponents.CustomButton
                variant="outlined"
                size="large"
                color="primary"
              >
                Edit Ad Position
              </UiComponents.CustomButton>
            </Box>
          </Grid>

          <Grid item xs={12} sm={12} md={12}>
            <Box className="">
              <UiComponents.CustomFileUpload
                label="Select an image to upload"
                subLabel="or drag and drop it here"
                // setFiles={handleFileChange}
                // files={files}
                id="upload_media"
              />
              <Box mt={4}>
                <UiComponents.CustomButton
                  variant="text"
                  size="large"
                  color="primary"
                  sx={{
                    padding: '0px',
                    border: 'none',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      boxShadow: 'none',
                      border: 'none',
                    },
                  }}
                >
                  Link New Image
                </UiComponents.CustomButton>
              </Box>
            </Box>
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
            Save
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

export default EditAdLinkModal;
