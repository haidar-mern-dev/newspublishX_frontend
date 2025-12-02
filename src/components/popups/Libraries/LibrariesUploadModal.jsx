import { Box, Grid } from '@mui/material';
import { useState } from 'react';
import ReusableModal from '../../common/ReusableModal';

import * as UiComponents from '../../ui';


const LibrariesUploadModal = ({ open, handleClose, isEdit }) => {
  const [category, setCategory] = useState([]);
  const [channel, setChannel] = useState([]);
  const [section, setSection] = useState([]);
  const [page, setPage] = useState([]);
  const [templateTypes, setTemplateTypes] = useState([]);

  const categoryOptions = [
    { value: 'Page Libraries', label: 'Page Libraries' },
    { value: 'Templates', label: 'Templates' },
  ];
  const channelOptions = [{ value: 'Layoutprint', label: 'Layoutprint' }];
  const sectionOptions = [
    { value: 'Economics', label: 'Economics' },
    { value: 'Features', label: 'Features' },
    { value: 'International', label: 'International' },
    { value: 'Lifestyle', label: 'Lifestyle' },
    { value: 'Local', label: 'Local' },
    { value: 'Opinion', label: 'Opinion' },
    { value: 'Politics', label: 'Politics' },
    { value: 'Sports', label: 'Sports' },
    { value: 'Technology', label: 'Technology' },
  ];
  const pageOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];
  const templateTypesOptions = [
    { value: 'Template', label: 'Template' },
    { value: 'Template 1', label: 'Template 1' },
    { value: 'Content Type', label: 'Content Type' },
  ];

  return (
    <ReusableModal open={open} handleClose={handleClose} title={isEdit ? 'Edit Library' : 'Upload New Library'}>
      <Box className="noBg">
        <Grid container spacing={6}>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="Name"
              id="inputName"

            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={6}>
                <UiComponents.CustomInput
                  label="Range Of Words"
                  id="inputName"
                  type='number'
                  // startAdornment={<InputAdornment position="start">From</InputAdornment>}
                  startAdornment={"From"}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <UiComponents.CustomInput
                  type='number'
                  id="inputName"
                  sx={{ marginTop: "28px" }}
                  // startAdornment={<InputAdornment position="start">To</InputAdornment>}
                  startAdornment={"To"}
                />
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              options={categoryOptions}

            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Number Of Pictures"
              name="numberOfPictures"
              // value={page}
              onChange={(event) => setPage(event.target.value)}
              options={pageOptions}

            />
          </Grid>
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
              label="Pictures Orientation"
              name="numberOfPictures"
              // value={page}
              onChange={(event) => setPage(event.target.value)}
              options={pageOptions}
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
            <UiComponents.CustomInput
              label="Number Of Columns"
              name="numberOfPictures"
              type='number'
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
          <Grid item xs={12} sm={6} md={6} sx={{ marginTop: "25px" }}>
            <UiComponents.CustomCheckbox
              // 
              label="High Priority Stories"
              name="highPriorityStories"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomSelect
              label="Template Types"
              value={templateTypes}
              onChange={(event) => setTemplateTypes(event.target.value)}
              options={templateTypesOptions}

            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="Reference"
              id="inputName"
              disabled={isEdit}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={6}>
            <UiComponents.CustomInput
              label="Pages Number"
              id="inputName"
              disabled={isEdit}
            />
          </Grid>

          <Grid item xs={12} sm={12} md={12}>
            <UiComponents.CustomTextarea
              label="Description"
              id="textareaName"
              minRows={3}
              disabled={isEdit}
            />
          </Grid>

          <Grid item xs={12} sm={12} md={12}>
            <Box className="">
              <UiComponents.CustomFileUpload
                label="Select a file to upload"
                subLabel="or drag and drop it here"
                // setFiles={handleFileChange}
                // files={files}
                id="upload_media"
              />
            </Box>
          </Grid>
        </Grid>

        <Box mt={7} display="flex" justifyContent="flex-end" gap={5}>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
          >
            Save
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

export default LibrariesUploadModal;
