import { Accordion, AccordionDetails, AccordionSummary, Box, FormControlLabel, Grid, InputAdornment } from "@mui/material"
import { FieldArray, Form, Formik } from "formik";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import * as Yup from 'yup';

import { CustomButton, CustomCheckbox, CustomInput, CustomSelect } from "../../../ui"


const ArchiveStoriesAndFiles = () => {
  const [action, setAction] = useState({ label: "Archive Stories And Files", value: 1 });

  const handleValidation = Yup.object().shape({
    groups: Yup.array().of(
      Yup.object().shape({
        storyStatus: Yup.string().required("This field is required"),
        defaultChannel: Yup.string().required("This field is required"),
        imageType: Yup.string().required("This field is required"),
        imageStatus: Yup.string().required("This field is required"),
        excludeNewsProvider: Yup.string().required("This field is required"),
        hidePreviewPane: Yup.boolean().required("This field is required"),
        useRelatedPagesPath: Yup.boolean().required("This field is required"),
        useAdvancedPagesPath: Yup.boolean().required("This field is required"),
        disablePDFArchive: Yup.boolean().required("This field is required"),
        archiveReservedArticles: Yup.boolean().required("This field is required"),
        issueDateOlderThan: Yup.number().required("This field is required"),
      })
    ),
    standaloneImage: Yup.array().of(
      Yup.object().shape({
        imageStatus: Yup.string().required("This field is required"),
        setArchiveImagePath: Yup.boolean().required("This field is required"),
        uploadDateOlderThan: Yup.number().required("This field is required"),
      })
    ),
    relatedImage: Yup.array().of(
      Yup.object().shape({
        linkedImageStatus: Yup.string().required("This field is required"),
        setArchiveImagePath: Yup.boolean().required("This field is required"),
        issueDateOlderThan: Yup.number().required("This field is required"),
      })
    ),
    pdf: Yup.object().shape({
      setPDFPath: Yup.boolean().required("This field is required"),
      pdfPath: Yup.string().required("This field is required"),
      issueDateOlderThan: Yup.number().required("This field is required"),
    }),
    inDesignFiles: Yup.object().shape({
      setInDesignPath: Yup.boolean().required("This field is required"),
      inDesignPath: Yup.string().required("This field is required"),
      issueDateOlderThan: Yup.number().required("This field is required"),
    })
  });

  const initialValues = {
    isChecked: false,
    isStandaloneImage: false,
    isRelatedImage: false,
    isPFD: false,
    isInDesignFiles: false,
    groups: [
      {
        storyStatus: '',
        defaultChannel: '',
        imageType: '',
        imageStatus: '',
        excludeNewsProvider: '',
        hidePreviewPane: false,
        useRelatedPagesPath: false,
        useAdvancedPagesPath: false,
        disablePDFArchive: false,
        archiveReservedArticles: false,
        issueDateOlderThan: '',
      },
    ],
    standaloneImage: [
      {
        imageStatus: '',
        setArchiveImagePath: false,
        uploadDateOlderThan: '',
      }
    ],
    relatedImage: [
      {
        linkedImageStatus: '',
        setArchiveImagePath: false,
        issueDateOlderThan: '',
      }
    ],
    pdf: {
      setPDFPath: false,
      pdfPath: '',
      issueDateOlderThan: '',
    },
    inDesignFiles: {
      setInDesignPath: false,
      inDesignPath: '',
      issueDateOlderThan: '',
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
      defaultChannel: '',
      imageType: '',
      imageStatus: '',
      excludeNewsProvider: '',
      hidePreviewPane: false,
      useRelatedPagesPath: false,
      useAdvancedPagesPath: false,
      disablePDFArchive: false,
      archiveReservedArticles: false,
      issueDateOlderThan: '',
    });
    setValues({ ...values, groups });
  };

  const removeFromListStandaloneImage = (i, values, setValues) => {
    const groups = [...values.standaloneImage];
    groups.splice(i, 1);
    setValues({ ...values, standaloneImage: groups });
  };

  const removeFromListRelatedImage = (i, values, setValues) => {
    const groups = [...values.relatedImage];
    groups.splice(i, 1);
    setValues({ ...values, relatedImage: groups });
  };

  const updateFormStandaloneImage = (values, setValues) => {
    // update dynamic form
    const groups = [...values.standaloneImage];
    groups.push({
      imageStatus: '',
      setArchiveImagePath: false,
      uploadDateOlderThan: '',
    });
    setValues({ ...values, standaloneImage: groups });
  };

  const updateFormRelatedImage = (values, setValues) => {
    // update dynamic form
    const groups = [...values.relatedImage];
    groups.push({
      linkedImageStatus: '',
      setArchiveImagePath: false,
      issueDateOlderThan: '',
    });
    setValues({ ...values, relatedImage: groups });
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
        {({ values, setValues, touched, errors, handleChange, setFieldValue }) => (
          <Form>

            <Box sx={{ display: 'flex', marginBottom: '16px' }}>
              <CustomSelect
                isMultiple={false}
                name="action"
                label="Actions"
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
              <CustomInput
                // name="date"
                sx={{ paddingLeft: '16px' }}
                label="Set base archive path"
                // value={action}
                // onChange={(item) => setAction(item.target.value)}
                minWidth={250}
              />
            </Box>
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
                            label="Default News Search Criteria"
                            isMultiple={false}
                            name="defaultChannel"
                            value={group.defaultChannel}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "Admin" }]}
                            minWidth={200}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.groups[index]?.defaultChannel && touched?.groups[index]?.defaultChannel}
                          // error={touched[index].defaultChannel && error[index].defaultChannel}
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
                            label="Exclude news provider"
                            name="excludeNewsProvider"
                            isMultiple={false}
                            value={group.excludeNewsProvider}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "Admin" }]}
                            minWidth={200}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.groups[index]?.excludeNewsProvider && Boolean(errors?.groups[index]?.excludeNewsProvider)}
                          />
                        </Grid>
                        <Grid item sm={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
                          <CustomCheckbox
                            label="Set Archive Path"
                            name={`groups[${index}].hidePreviewPane`}
                            checked={group.hidePreviewPane}
                            onChange={() => setFieldValue(`groups[${index}].hidePreviewPane`, !group.hidePreviewPane)}
                            color="primary"
                          />
                          <CustomCheckbox
                            label="Use Related Pages Path"
                            name={`groups[${index}].useRelatedPagesPath`}
                            checked={group.useRelatedPagesPath}
                            onChange={() => setFieldValue(`groups[${index}].useRelatedPagesPath`, !group.useRelatedPagesPath)}
                            color="primary"
                          />
                          <CustomCheckbox
                            label="Use Advanced Pages Path"
                            name={`groups[${index}].useAdvancedPagesPath`}
                            checked={group.useAdvancedPagesPath}
                            onChange={() => setFieldValue(`groups[${index}].useAdvancedPagesPath`, !group.useAdvancedPagesPath)}
                            color="primary"
                          />
                          <CustomCheckbox
                            label="Disable PDF Archive"
                            name={`groups[${index}].disablePDFArchive`}
                            checked={group.disablePDFArchive}
                            onChange={() => setFieldValue(`groups[${index}].disablePDFArchive`, !group.disablePDFArchive)}
                            color="primary"
                          />
                          <CustomCheckbox
                            label="Archive Reserved Articles"
                            name={`groups[${index}].archiveReservedArticles`}
                            checked={group.archiveReservedArticles}
                            onChange={() => setFieldValue(`groups[${index}].archiveReservedArticles`, !group.archiveReservedArticles)}
                            color="primary"
                          />
                        </Grid>
                        <Grid item sm={12} md={6}>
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
                        <Grid item sm={12} md={6} sx={{ marginTop: "30px", display: "flex", justifyContent: "center" }}>
                          {index === 0 ? <Plus onClick={() => updateForm(values, setValues)} size={24} /> : <Minus color='red' onClick={() => removeFromList(index, values, setValues)} size={24} />}

                        </Grid>
                      </Grid>
                    )
                  })}
                </FieldArray>

              </AccordionDetails>
            </Accordion>
            <Accordion expanded={values.isStandaloneImage} sx={{ marginBottom: "16px" }}>
              <AccordionSummary>
                <FormControlLabel
                  control={
                    <CustomCheckbox
                      name="isStandaloneImage"
                      checked={values.isStandaloneImage}
                      onChange={handleChange}
                      onClick={(e) => e.stopPropagation()}
                      color="primary"
                    />
                  }
                  label="Standalone Image"
                />
              </AccordionSummary>
              <AccordionDetails>
                <FieldArray name="standaloneImage">
                  {() => values.standaloneImage.map((standaloneImage, index) => {
                    // console.log('group', index , group);
                    return (
                      <Grid key={index} container spacing={8} sx={{ marginBottom: "24px" }}>
                        <Grid item sm={12} md={6}>
                          <CustomSelect
                            label="Image Status"
                            isMultiple={false}
                            name="imageStatus"
                            value={standaloneImage.imageStatus}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "imageStatus" }]}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.imageStatus && Boolean(errors?.standaloneImage[index]?.imageStatus)}
                          // helperText={Object.keys(touched).length !== 0 && touched?.groups[index]?.imageStatus && errors?.groups[index]?.imageStatus}
                          />
                        </Grid>
                        <Grid item sm={12} md={6} sx={{ marginTop: "25px" }}>
                          <CustomCheckbox
                            label="Set Archive Image Path"
                            name={`standaloneImage[${index}].setArchiveImagePath`}
                            checked={standaloneImage.setArchiveImagePath}
                            onChange={handleChange}
                            color="primary"
                          />
                        </Grid>
                        <Grid item sm={12} md={6}>
                          <CustomInput
                            label="Upload Date Older Than"
                            type="number"
                            name="uploadDateOlderThan"
                            value={standaloneImage.uploadDateOlderThan}
                            required={false}
                            onChange={handleChange}
                            endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.uploadDateOlderThan && Boolean(errors?.standaloneImage[index]?.uploadDateOlderThan)}
                          />
                        </Grid>
                        <Grid item sm={12} md={6} sx={{ marginTop: "30px", display: "flex", justifyContent: "center" }}>
                          {
                            index === 0 ?
                              <Plus onClick={() => updateFormStandaloneImage(values, setValues)} size={24} />
                              :
                              <Minus color='red' onClick={() => removeFromListStandaloneImage(index, values, setValues)} size={24} />
                          }
                        </Grid>
                      </Grid>
                    )
                  })}
                </FieldArray>
              </AccordionDetails>
            </Accordion>

            <Accordion expanded={values.isRelatedImage} sx={{ marginBottom: "16px" }}>
              <AccordionSummary>
                <FormControlLabel
                  control={
                    <CustomCheckbox
                      name="isRelatedImage"
                      checked={values.isRelatedImage}
                      onChange={handleChange}
                      onClick={(e) => e.stopPropagation()}
                      color="primary"
                    />
                  }
                  label="Related Image"
                />
              </AccordionSummary>
              <AccordionDetails>
                <FieldArray name="relatedImage">
                  {() => values.relatedImage.map((relatedImage, index) => {
                    // console.log('group', index , group);
                    return (
                      <Grid key={index} container spacing={8} sx={{ marginBottom: "24px" }}>
                        <Grid item sm={12} md={6}>
                          <CustomSelect
                            label="Linked Image Status"
                            isMultiple={false}
                            name="linkedImageStatus"
                            value={relatedImage.linkedImageStatus}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "linked Image Status" }]}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.relatedImage[index]?.linkedImageStatus && Boolean(errors?.relatedImage[index]?.linkedImageStatus)}
                            helperText={Object.keys(touched).length !== 0 && touched?.groups[index]?.imageStatus && errors?.groups[index]?.imageStatus}
                          />
                        </Grid>
                        <Grid item sm={12} md={6} sx={{ marginTop: "25px" }}>
                          <CustomCheckbox
                            label="Set Archive Image Path"
                            name={`relatedImage[${index}].setArchiveImagePath`}
                            checked={relatedImage.setArchiveImagePath}
                            onChange={handleChange}
                            color="primary"
                          />
                        </Grid>
                        <Grid item sm={12} md={6}>
                          <CustomInput
                            label="Issue Date Older Than"
                            type="number"
                            name="issueDateOlderThan"
                            value={relatedImage.issueDateOlderThan}
                            required={false}
                            onChange={handleChange}
                            endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                            error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.relatedImage[index]?.issueDateOlderThan && Boolean(errors?.relatedImage[index]?.issueDateOlderThan)}
                          />
                        </Grid>
                        <Grid item sm={12} md={6} sx={{ marginTop: "30px", display: "flex", justifyContent: "center" }}>
                          {
                            index === 0 ?
                              <Plus onClick={() => updateFormRelatedImage(values, setValues)} size={24} />
                              :
                              <Minus color='red' onClick={() => removeFromListRelatedImage(index, values, setValues)} size={24} />
                          }
                        </Grid>
                      </Grid>
                    )
                  })}
                </FieldArray>

              </AccordionDetails>
            </Accordion>
            <Accordion expanded={values.isPFD} sx={{ marginBottom: "16px" }}>
              <AccordionSummary>
                <FormControlLabel
                  control={
                    <CustomCheckbox
                      name="isPFD"
                      checked={values.isPFD}
                      onChange={handleChange}
                      onClick={(e) => e.stopPropagation()}
                      color="primary"
                    />
                  }
                  label="PDFS"
                />
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                  <Grid item sm={12} md={6} sx={{ marginTop: !values.pdf.setPDFPath ? "25px" : "-8px" }}>
                    <CustomCheckbox
                      label="Set PDF Path"
                      name="setPDFPath"
                      checked={values.pdf.setPDFPath}
                      onChange={() => {
                        setValues({ ...values, pdf: { ...values.pdf, setPDFPath: !values.pdf.setPDFPath } })
                      }}
                      color="primary"
                    />
                    {values.pdf.setPDFPath && <CustomInput
                      type="text"
                      name="pdfPath"
                      value={values.pdf.pdfPath}

                      onChange={(error) => {
                        setValues({ ...values, pdf: { ...values.pdf, pdfPath: error.target.value } })
                      }}
                      error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.pdf?.pdfPath && Boolean(errors?.pdf?.pdfPath)}
                    />}

                  </Grid>
                  <Grid item sm={12} md={6}>
                    <CustomInput
                      label="Issue Date Older Than"
                      type="number"
                      name="issueDateOlderThan"
                      value={values.pdf.issueDateOlderThan}
                      required={false}
                      onChange={handleChange}
                      endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                      error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.pdf?.issueDateOlderThan && Boolean(errors?.pdf?.issueDateOlderThan)}
                    />
                  </Grid>
                </Grid>
              </AccordionDetails>
            </Accordion>
            <Accordion expanded={values.isInDesignFiles} sx={{ marginBottom: "16px" }}>
              <AccordionSummary>
                <FormControlLabel
                  control={
                    <CustomCheckbox
                      name="isInDesignFiles"
                      checked={values.isInDesignFiles}
                      onChange={handleChange}
                      onClick={(e) => e.stopPropagation()}
                      color="primary"
                    />
                  }
                  label="InDesign Files"
                />
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                  <Grid item sm={12} md={6} sx={{ marginTop: !values.inDesignFiles.setInDesignPath ? "25px" : "-8px" }}>
                    <CustomCheckbox
                      label="Set Indesign Path"
                      name="setInDesignPath"
                      checked={values.inDesignFiles.setInDesignPath}
                      onChange={() => {
                        setValues({ ...values, inDesignFiles: { ...values.inDesignFiles, setInDesignPath: !values.inDesignFiles.setInDesignPath } })
                      }}
                      color="primary"
                    />
                    {values.inDesignFiles.setInDesignPath && <CustomInput
                      type="text"
                      name="inDesignPath"
                      value={values.inDesignFiles.inDesignPath}
                      onChange={(error) => {
                        setValues({ ...values, inDesignFiles: { ...values.inDesignFiles, inDesignPath: error.target.value } })
                      }}
                      error={Object.keys(errors).length !== 0 && Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.inDesignFiles?.inDesignPath && Boolean(errors?.inDesignFiles?.inDesignPath)}
                    />}

                  </Grid>
                  <Grid item sm={12} md={6}>
                    <CustomInput
                      label="Issue Date Older Than"
                      type="number"
                      name="issueDateOlderThan"
                      value={values.inDesignFiles.issueDateOlderThan}
                      required={false}
                      onChange={handleChange}
                      endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                      error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.inDesignFiles?.issueDateOlderThan && Boolean(errors?.inDesignFiles?.issueDateOlderThan)}
                    />
                  </Grid>
                </Grid>
              </AccordionDetails>
            </Accordion>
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

export default ArchiveStoriesAndFiles