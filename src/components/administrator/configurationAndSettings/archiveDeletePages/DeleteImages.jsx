import {
  Box,
  Card,
  Grid,
  InputAdornment,
  Typography
} from "@mui/material"
import {  Form, Formik } from "formik";
import { useState } from "react";
import * as Yup from 'yup';

import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect
} from "../../../ui"


const DeleteImages = () => {
  const [action, setAction] = useState({ label: "Archive Stories And Files", value: 1 });

  const handleValidation = Yup.object().shape({
    groups: Yup.array().of(
      Yup.object().shape({
        storyStatus: Yup.string().required("This field is required"),
        imageType: Yup.string().required("This field is required"),
        imageStatus: Yup.string().required("This field is required"),
        issueDateOlderThan: Yup.number().required("This field is required"),
      })
    ),
  });

  const initialValues = {
    isChecked: false,
    isMovedToDeleteImagesTo: false,
    movedToDeleteImagesTo: '',
    images:
    {
      standalone: false,
      imageStatus: '',
      imageStatusUploadDateOlderThan: '',
      original: false,
      originalImageStatus: '',
      originalUploadDateOlderThan: '',
      keepRecordsAndThumb: false,
    },
  };


  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    const params = {
      role_id: values.role?.value || null,
      page_status_id: values.pageStatus?.value || null,
      action_status_id: values.actionStatus?.value || null,
    };

    try {
      // const response = await api.AuthorsManagement.search(params);
      console.log('Search Results:', params);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      // setSubmitting(false);
    }
  }

  return (
    <>
      <Formik
        validationSchema={handleValidation}
        initialValues={initialValues}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange }) => (
          <Form>
            <Grid container spacing={2} sx={{marginBottom: "16px"}}>
              <Grid item size={8}>
                <CustomSelect
                  isMultiple={false}
                  name="action"
                  label="Channel"
                  value={action}
                  onChange={(item) => setAction(item.target.value)}
                  options={[{ label: "Archive Stories And Files", value: 1 },
                  { label: "Delete Stories And Files", value: 2 },
                  { label: "Delete Images", value: 3 },
                  { label: "Archive News", value: 4 },
                  { label: "Delete News", value: 5 },
                  { label: "Delete Logs", value: 6 },
                  { label: "Logs", value: 7 },
                  { label: "Charts", value: 8 }]}
                  minWidth={250}
                  sx={{ marginTop: '8px' }}
                />
              </Grid>
              <Grid item size={8}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                  <CustomCheckbox
                    name="isMovedToDeleteImagesTo"
                    checked={values.isMovedToDeleteImagesTo}
                    onChange={handleChange}
                    // onClick={(e) => e.stopPropagation()}
                    color="primary"
                    label="Move deleted Images to"
                  />
                  <CustomInput
                    name="movedToDeleteImagesTo"
                    value={values.movedToDeleteImagesTo}
                    onChange={handleChange}
                    minWidth={250}
                  />
                </Box>
              </Grid>
            </Grid>
            <Card
              sx={{
                background: "white",
                padding: "32px",
                marginBottom: "16px"
              }}
              id="generalInfo" >
              <Typography
                variant="h5"
                sx={{ marginBottom: "16px", fontWeight: "550" }}
              >
                Images
              </Typography>
              <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Standalone"
                    name="images.standalone"
                    checked={values.images.standalone}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomSelect
                    label="Image Status"
                    isMultiple={false}
                    name="images.imageStatus"
                    value={values.images.imageStatus}
                    required={false}
                    onChange={handleChange}
                    options={[{ value: 1, label: "imageStatus" }]}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.imageStatus && Boolean(errors?.standaloneImage[index]?.imageStatus)}
                  // helperText={Object.keys(touched).length !== 0 && touched?.groups[index]?.imageStatus && errors?.groups[index]?.imageStatus}
                  />
                </Grid>
                <Grid item sm={6} md={6}>
                  <CustomInput
                    label="Upload Date Older Than"
                    type="number"
                    name="images.imageStatusUploadDateOlderThan"
                    value={values.images.imageStatusUploadDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.uploadDateOlderThan && Boolean(errors?.standaloneImage[index]?.uploadDateOlderThan)}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Original"
                    name="images.original"
                    checked={values.images.original}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomSelect
                    label="Image Status"
                    isMultiple={false}
                    name="images.originalImageStatus"
                    value={values.images.originalImageStatus}
                    required={false}
                    onChange={handleChange}
                    options={[{ value: 1, label: "original Image Status" }]}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.imageStatus && Boolean(errors?.standaloneImage[index]?.imageStatus)}
                  // helperText={Object.keys(touched).length !== 0 && touched?.groups[index]?.imageStatus && errors?.groups[index]?.imageStatus}
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Upload Date Older Than"
                    type="number"
                    name="images.originalUploadDateOlderThan"
                    value={values.images.originalUploadDateOlderThan}
                    required={true}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.uploadDateOlderThan && Boolean(errors?.standaloneImage[index]?.uploadDateOlderThan)}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Keep Records And Thumbs"
                    name="images.keepRecordsAndThumb"
                    checked={values.images.keepRecordsAndThumb}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
              </Grid>
            </Card>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              type="submit"
            // disabled={loading}
            >
              Save
            </CustomButton>
          </Form>
        )}
      </Formik>
    </>

  )
}

export default DeleteImages