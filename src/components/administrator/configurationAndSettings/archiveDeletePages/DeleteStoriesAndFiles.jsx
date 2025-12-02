import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  FormControlLabel,
  Grid,
  InputAdornment,
  Typography
} from "@mui/material"
import { FieldArray, Form, Formik } from "formik";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import * as Yup from 'yup';

import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomRadio,
  CustomSelect
} from "../../../ui"


const DeleteStoriesAndFiles = () => {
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
    // standaloneImage: Yup.array().of(
    //   Yup.object().shape({
    //     imageStatus: Yup.string().required("This field is required"),
    //     setArchiveImagePath: Yup.boolean().required("This field is required"),
    //     uploadDateOlderThan: Yup.number().required("This field is required"),
    //   })
    // ),
    // relatedImage: Yup.array().of(
    //   Yup.object().shape({
    //     linkedImageStatus: Yup.string().required("This field is required"),
    //     setArchiveImagePath: Yup.boolean().required("This field is required"),
    //     issueDateOlderThan: Yup.number().required("This field is required"),
    //   })
    // ),
    // pdf: Yup.object().shape({
    //   setPDFPath: Yup.boolean().required("This field is required"),
    //   pdfPath: Yup.string().required("This field is required"),
    //   issueDateOlderThan: Yup.number().required("This field is required"),
    // }),
    // inDesignFiles: Yup.object().shape({
    //   setInDesignPath: Yup.boolean().required("This field is required"),
    //   inDesignPath: Yup.string().required("This field is required"),
    //   issueDateOlderThan: Yup.number().required("This field is required"),
    // })
  });

  const initialValues = {
    isChecked: false,
    radioGroup: '',
    isMovedToDeleteFilesTo: false,
    movedToDeleteFilesTo: '',
    groups: [
      {
        storyStatus: '',
        imageType: '',
        imageStatus: '',
        issueDateOlderThan: '',
      },
    ],
    relatedImages:
    {
      imageStatus: '',
      linkedImages: false,
      keepRecordsAndThumb: false,
      uploadDateOlderThan: '',
    },
    fileDeletion: {
      INDD: false,
      INDDIssueDateOlderThan: '',
      pagePlan: false,
      pagePlanIssueDateOlderThan: '',
      pdf: false,
      pdfIssueDateOlderThan: '',
      pageVersion: false,
      pageVersionIssueDateOlderThan: '',
      jpeg: false,
      jpegIssueDateOlderThan: '',
      ads: false,
      adsIssueDateOlderThan: '',
      inDesignVersion: false,
      inDesignVersionIssueDateOlderThan: '',
      adsVersion: false,
      adsVersionIssueDateOlderThan: '',
    },
    otherDeletions: {
      articleComments: false,
      articleCommentsIssueDateOlderThan: '',
      ePaper: false,
      ePaperIssueDateOlderThan: '',
    },
  };

  const removeFromList = (i, values, setValues) => {
    const groups = [...values.groups];
    groups.splice(i, 1);
    setValues({ ...values, groups });
  };

  const updateForm = (values, setValues) => {
    // update dynamic form
    const groups = [...values.groups];
    groups.push({
      storyStatus: '',
      imageType: '',
      imageStatus: '',
      issueDateOlderThan: '',
    });
    setValues({ ...values, groups });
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
        {({ values, setValues, touched, errors, handleChange }) => (
          <Form>
            <Grid container spacing={2}>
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
                  sx={{ marginRigh: '106px' }}
                />
              </Grid>
              <Grid item size={2} >
                <CustomRadio
                  // row
                  // aria-label={field.name}
                  name="radioGroup"
                  value={values.radioGroup}
                  onChange={handleChange}
                  options={[{ label: "Only Delivered Articles Deleted", value: 1 },
                  { label: "Delivered And Reserved Articles Deleted", value: 2 }]}
                />
              </Grid>
              <Grid item size={8}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                  <CustomCheckbox
                    name="isMovedToDeleteFilesTo"
                    checked={values.isMovedToDeleteFilesTo}
                    onChange={handleChange}
                    // onClick={(e) => e.stopPropagation()}
                    color="primary"
                    label="Move deleted files to"
                  />

                  <CustomInput
                    name="movedToDeleteFilesTo"
                    value={values.movedToDeleteFilesTo}
                    onChange={handleChange}
                    minWidth={250}
                  />
                </Box>
              </Grid>
            </Grid>
            <Accordion expanded={values.isChecked} sx={{ marginBottom: "16px" }}>
              <AccordionSummary>
                <FormControlLabel
                  control={
                    <CustomCheckbox
                      name="isChecked"
                      checked={values.isChecked}
                      onChange={handleChange}
                      onClick={(e) => e.stopPropagation()}
                      color="primary"
                    />
                  }
                  label="Stories"
                />
              </AccordionSummary>
              <AccordionDetails>
                <FieldArray name="group">
                  {() => values.groups.map((group, index) => {
                    // console.log('group', index , group);
                    return (
                      <Grid key={index} container spacing={8} sx={{ marginBottom: "24px" }}>
                        <Grid item sm={12} md={6}>
                          <CustomSelect
                            label="Story Status"
                            isMultiple={false}
                            name="storyStatus"
                            value={group.storyStatus}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "storyStatus" }]}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.groups[index]?.storyStatus && Boolean(errors?.groups[index]?.storyStatus)}
                          // helperText={Object.keys(touched).length !== 0 && touched?.groups[index]?.storyStatus && errors?.groups[index]?.storyStatus}

                          // helperText={touched?.groups[index].storyStatus && touched?.groups[index].storyStatus}
                          />
                        </Grid>
                        <Grid item sm={12} md={6}>
                          <CustomSelect
                            label="Image Status"
                            isMultiple={false}
                            name="imageStatus"
                            value={group.imageStatus}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "Admin" }]}
                            minWidth={200}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.groups[index]?.imageStatus && touched?.groups[index]?.imageStatus}
                          />
                        </Grid>
                        <Grid item sm={12} md={6}>
                          <CustomSelect
                            label="Image Type"
                            isMultiple={false}
                            name="imageType"
                            value={group.imageType}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "Admin" }]}
                            minWidth={200}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.groups[index]?.imageType && touched?.groups[index]?.imageType}
                          />
                        </Grid>
                        <Grid item sm={12} md={4}>
                          <CustomInput
                            label="Issue Date Older Than"
                            type="number"
                            name="issueDateOlderThan"
                            value={group.issueDateOlderThan}
                            required={false}
                            onChange={handleChange}
                            endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.groups[index]?.issueDateOlderThan && touched?.groups[index]?.issueDateOlderThan}
                          />
                        </Grid>
                        <Grid item sm={12} md={2} sx={{ marginTop: "30px", display: "flex", justifyContent: "center" }}>
                          {index === 0 ? <Plus onClick={() => updateForm(values, setValues)} size={24} /> : <Minus color='red' onClick={() => removeFromList(index, values, setValues)} size={24} />}

                        </Grid>
                      </Grid>
                    )
                  })}
                </FieldArray>

              </AccordionDetails>
            </Accordion>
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
                Related Files
              </Typography>
              <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                <Grid item sm={12} md={6} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Linked Images"
                    name="relatedImages.imageStatus"
                    // checked={values.relatedImages.imageStatus}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={12} md={6}>
                  <CustomSelect
                    label="Image Status"
                    isMultiple={false}
                    name="relatedImages.imageStatus"
                    // value={values.relatedImages.imageStatus}
                    required={false}
                    onChange={handleChange}
                    options={[{ value: 1, label: "imageStatus" }]}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.imageStatus && Boolean(errors?.standaloneImage[index]?.imageStatus)}
                  // helperText={Object.keys(touched).length !== 0 && touched?.groups[index]?.imageStatus && errors?.groups[index]?.imageStatus}
                  />
                </Grid>
                <Grid item sm={12} md={6} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Keep Records And Thumbs"
                    name="relatedImages.keepRecordsAndThumb"
                    // checked={values.relatedImages.keepRecordsAndThumb}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={12} md={6}>
                  <CustomInput
                    label="Upload Date Older Than"
                    type="number"
                    name="relatedImages.uploadDateOlderThan"
                    // value={values.relatedImages.keepRecordsAndThumb}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.uploadDateOlderThan && Boolean(errors?.standaloneImage[index]?.uploadDateOlderThan)}
                  />
                </Grid>
              </Grid>
            </Card>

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
                File Deletion
              </Typography>
              <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="INDD"
                    name="fileDeletion.INDD"
                    checked={values.fileDeletion.INDD}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="fileDeletion.INDDIssueDateOlderThan"
                    value={values.fileDeletion.INDDIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.uploadDateOlderThan && Boolean(errors?.standaloneImage[index]?.uploadDateOlderThan)}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Page Plan"
                    name="fileDeletion.pagePlan"
                    checked={values.fileDeletion.pagePlan}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="fileDeletion.pagePlanIssueDateOlderThan"
                    value={values.fileDeletion.pagePlanIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="PDF"
                    name="fileDeletion.pdf"
                    checked={values.fileDeletion.pdf}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="fileDeletion.pdfIssueDateOlderThan"
                    value={values.fileDeletion.pdfIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Page Version"
                    name="fileDeletion.pageVersion"
                    checked={values.fileDeletion.pageVersion}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="fileDeletion.pageVersionIssueDateOlderThan"
                    value={values.fileDeletion.pageVersionIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Jpeg"
                    name="fileDeletion.jpeg"
                    checked={values.fileDeletion.jpeg}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="fileDeletion.jpegIssueDateOlderThan"
                    value={values.fileDeletion.jpegIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Ads"
                    name="fileDeletion.ads"
                    checked={values.fileDeletion.ads}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Latest Ad Link Older Than"
                    type="number"
                    name="fileDeletion.adsIssueDateOlderThan"
                    value={values.fileDeletion.adsIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Indesign Version"
                    name="fileDeletion.inDesignVersion"
                    checked={values.fileDeletion.inDesignVersion}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="fileDeletion.inDesignVersionIssueDateOlderThan"
                    value={values.fileDeletion.inDesignVersionIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Ads Version"
                    name="fileDeletion.adsVersion"
                    checked={values.fileDeletion.adsVersion}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="fileDeletion.adsVersionIssueDateOlderThan"
                    value={values.fileDeletion.adsVersionIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
              </Grid>
            </Card>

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
                Other Deletions
              </Typography>
              <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Article Comments"
                    name="otherDeletions.articleComments"
                    checked={values.otherDeletions.articleComments}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="otherDeletions.articleCommentsIssueDateOlderThan"
                    value={values.otherDeletions.articleCommentsIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.uploadDateOlderThan && Boolean(errors?.standaloneImage[index]?.uploadDateOlderThan)}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Epaper"
                    name="otherDeletions.ePaper"
                    checked={values.otherDeletions.ePaper}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Issue Date Older Than"
                    type="number"
                    name="otherDeletions.ePaperIssueDateOlderThan"
                    value={values.otherDeletions.ePaperIssueDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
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

export default DeleteStoriesAndFiles