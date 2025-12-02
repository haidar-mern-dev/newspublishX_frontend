import {
  Box,
  Card,
  Grid,
  InputAdornment,
} from "@mui/material"
import { Form, Formik } from "formik";
import * as Yup from 'yup';

import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
} from "../../../ui"


const DeleteNews = () => {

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

    isKeepDatabaseRecords: false,
    keepDatabaseRecords: '',
    reuters: false,
    reutersCreationDateOlderThan: '',
    AFP: false,
    AFPCreationDateOlderThan: '',
    DPA: false,
    DPACreationDateOlderThan: '',
    NNA: false,
    NNACreationDateOlderThan: '',
    AP: false,
    APCreationDateOlderThan: '',
    UPI: false,
    UPICreationDateOlderThan: '',
    photographers: false,
    photographersCreationDateOlderThan: '',
    archive: false,
    archiveCreationDateOlderThan: '',
    reutersEnglish: false,
    reutersEnglishCreationDateOlderThan: '',
    graphics: false,
    graphicsCreationDateOlderThan: '',
    EPA: false,
    EPACreationDateOlderThan: '',
    reutersImages: false,
    reutersImagesCreationDateOlderThan: '',
    KUNA: false,
    KUNACreationDateOlderThan: '',
    KUNAImages: false,
    KUNAImagesCreationDateOlderThan: '',
    WAS: false,
    WASCreationDateOlderThan: '',
    WASImages: false,
    WASImagesCreationDateOlderThan: '',
    APImages: false,
    APImagesCreationDateOlderThan: '',
    AFPImages: false,
    AFPImagesCreationDateOlderThan: '',
    UPIImages: false,
    UPIImagesCreationDateOlderThan: '',
    AFPSports: false,
    AFPSportsCreationDateOlderThan: '',
    ReutersGraphics: false,
    ReutersGraphicsCreationDateOlderThan: '',
    WAM: false,
    WAMCreationDateOlderThan: '',
    WAMImages: false,
    WAMImagesCreationDateOlderThan: '',
    PhotographersLocal: false,
    PhotographersLocalCreationDateOlderThan: '',
    PhotographersEconomics: false,
    PhotographersEconomicsCreationDateOlderThan: '',
    PhotographersSports: false,
    PhotographersSportsCreationDateOlderThan: '',
    Dounia: false,
    DouniaCreationDateOlderThan: '',
    ONA: false,
    ONACreationDateOlderThan: '',
    ONAEnglish: false,
    ONAEnglishCreationDateOlderThan: '',
    Anadol: false,
    AnadolCreationDateOlderThan: '',
    AnadolImages: false,
    AnadolImagesCreationDateOlderThan: '',
    PhotographersInternational: false,
    PhotographersInternationalCreationDateOlderThan: '',
    PhotographersPolitics: false,
    PhotographersPoliticsCreationDateOlderThan: '',
    PTI: false,
    PTICreationDateOlderThan: '',
    PTIImages: false,
    PTIImagesCreationDateOlderThan: '',
    EmailLocal: false,
    EmailLocalCreationDateOlderThan: '',
    EmailPolitics: false,
    EmailPoliticsCreationDateOlderThan: '',
    EmailSports: false,
    EmailSportsCreationDateOlderThan: '',
    EmailEconomy: false,
    EmailEconomyCreationDateOlderThan: '',
    EmailMazaj: false,
    EmailMazajCreationDateOlderThan: '',
    Bloomberg: false,
    BloombergCreationDateOlderThan: '',
    AFPArabic: false,
    AFPArabicCreationDateOlderThan: '',
    BloombergImages: false,
    BloombergImagesCreationDateOlderThan: '',
    ArabicGeneral: false,
    ArabicGeneralCreationDateOlderThan: '',
    BloombergPhotos: false,
    BloombergPhotosCreationDateOlderThan: '',
    ReutersGulfNews: false,
    ReutersGulfNewsCreationDateOlderThan: '',
    trashFolder: '',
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
            <Card
              sx={{
                background: "white",
                padding: "32px",
                marginBottom: "16px"
              }}
              id="generalInfo"
            >
              <Grid container spacing={2} sx={{ marginBottom: "16px" }}>
                <Grid item size={8}>
                  <CustomCheckbox
                    name="isKeepDatabaseRecords"
                    checked={values.isKeepDatabaseRecords}
                    onChange={handleChange}
                    // onClick={(e) => e.stopPropagation()}
                    color="primary"
                    label="Keep Database Records"
                  />
                </Grid>
                <Grid item size={8}>
                  <CustomInput
                    name="keepDatabaseRecords"
                    value={values.keepDatabaseRecords}
                    type="number"
                    onChange={handleChange}
                    minWidth={250}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                    startAdornment={<InputAdornment position="start">For</InputAdornment>}
                  />
                </Grid>
              </Grid>
              <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Reuters"
                    name="reuters"
                    checked={values.reuters}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="reutersCreationDateOlderThan"
                    value={values.reutersCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.uploadDateOlderThan && Boolean(errors?.standaloneImage[index]?.uploadDateOlderThan)}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="AFP"
                    name="AFP"
                    checked={values.AFP}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="AFPCreationDateOlderThan"
                    value={values.AFPCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="DPA"
                    name="DPA"
                    checked={values.DPA}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="DPACreationDateOlderThan"
                    value={values.DPACreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="NNA"
                    name="NNA"
                    checked={values.NNA}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="NNACreationDateOlderThan"
                    value={values.NNACreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="AP"
                    name="AP"
                    checked={values.AP}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="APCreationDateOlderThan"
                    value={values.APCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="UPI"
                    name="UPI"
                    checked={values.UPI}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Latest Ad Link Older Than"
                    type="number"
                    name="UPICreationDateOlderThan"
                    value={values.UPICreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Photographers"
                    name="photographers"
                    checked={values.photographers}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="photographersCreationDateOlderThan"
                    value={values.photographersCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Archive"
                    name="archive"
                    checked={values.archive}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="archiveCreationDateOlderThan"
                    value={values.archiveCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Reuters English"
                    name="reutersEnglish"
                    checked={values.reutersEnglish}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="reutersEnglishCreationDateOlderThan"
                    value={values.reutersEnglishCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Graphics"
                    name="graphics"
                    checked={values.graphics}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="graphicsCreationDateOlderThan"
                    value={values.graphicsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="EPA"
                    name="EPA"
                    checked={values.EPA}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="EPACreationDateOlderThan"
                    value={values.EPACreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Reuters Images"
                    name="reutersImages"
                    checked={values.reutersImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="reutersImagesCreationDateOlderThan"
                    value={values.reutersImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="KUNA"
                    name="KUNA"
                    checked={values.KUNA}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="KUNACreationDateOlderThan"
                    value={values.KUNACreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="KUNA Images"
                    name="KUNAImages"
                    checked={values.KUNAImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="KUNAImagesCreationDateOlderThan"
                    value={values.KUNAImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="WAS"
                    name="WAS"
                    checked={values.WAS}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="WASCreationDateOlderThan"
                    value={values.WASCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="WAS Images"
                    name="WASImages"
                    checked={values.WASImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="WASImagesCreationDateOlderThan"
                    value={values.WASImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="AP Images"
                    name="APImages"
                    checked={values.APImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="APImagesCreationDateOlderThan"
                    value={values.APImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="AFP Images"
                    name="AFPImages"
                    checked={values.AFPImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="AFPImagesCreationDateOlderThan"
                    value={values.AFPImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="UPI Images"
                    name="UPIImages"
                    checked={values.UPIImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="UPIImagesCreationDateOlderThan"
                    value={values.UPIImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="AFP Sports"
                    name="AFPSports"
                    checked={values.AFPSports}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="AFPSportsCreationDateOlderThan"
                    value={values.AFPSportsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Reuters Graphics"
                    name="ReutersGraphics"
                    checked={values.ReutersGraphics}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="ReutersGraphicsCreationDateOlderThan"
                    value={values.ReutersGraphicsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="WAM"
                    name="WAM"
                    checked={values.WAM}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="WAMCreationDateOlderThan"
                    value={values.WAMCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="WAM Images"
                    name="WAMImages"
                    checked={values.WAMImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="WAMImagesCreationDateOlderThan"
                    value={values.WAMImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Photographers Local"
                    name="PhotographersLocal"
                    checked={values.PhotographersLocal}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="PhotographersLocalCreationDateOlderThan"
                    value={values.PhotographersLocalCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Photographers Economics"
                    name="PhotographersEconomics"
                    checked={values.PhotographersEconomics}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="PhotographersEconomicsCreationDateOlderThan"
                    value={values.PhotographersEconomicsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Photographers Sports	"
                    name="PhotographersSports	"
                    checked={values.PhotographersSports}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="PhotographersSportsCreationDateOlderThan"
                    value={values.PhotographersSportsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Dounia"
                    name="Dounia"
                    checked={values.Dounia}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="DouniaCreationDateOlderThan"
                    value={values.WAMCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="ONA"
                    name="ONA"
                    checked={values.ONA}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="ONACreationDateOlderThan"
                    value={values.WAMImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="ONA English"
                    name="ONAEnglish"
                    checked={values.ONAEnglish}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="ONAEnglishCreationDateOlderThan"
                    value={values.PhotographersLocalCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Anadol"
                    name="Anadol"
                    checked={values.Anadol}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="AnadolCreationDateOlderThan"
                    value={values.AnadolCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Anadol Images"
                    name="AnadolImages"
                    checked={values.AnadolImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="AnadolImagesCreationDateOlderThan"
                    value={values.AnadolImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Photographers International"
                    name="PhotographersInternational"
                    checked={values.PhotographersInternational}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="PhotographersInternationalCreationDateOlderThan"
                    value={values.PhotographersInternationalCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Photographers Politics"
                    name="PhotographersPolitics"
                    checked={values.PhotographersPolitics}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="PhotographersPoliticsCreationDateOlderThan"
                    value={values.PhotographersPoliticsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="PTI"
                    name="PTI"
                    checked={values.PTI}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="PTICreationDateOlderThan"
                    value={values.PhotographersLocalCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="PTI Images"
                    name="PTIImages"
                    checked={values.PTIImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="PTIImagesCreationDateOlderThan"
                    value={values.PTIImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Email Local"
                    name="EmailLocal"
                    checked={values.EmailLocal}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="EmailLocalCreationDateOlderThan"
                    value={values.AnadolImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Email Politics"
                    name="EmailPolitics"
                    checked={values.EmailPolitics}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="EmailPoliticsCreationDateOlderThan"
                    value={values.EmailPoliticsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Email Sports"
                    name="EmailSports"
                    checked={values.EmailSports}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="EmailSportsCreationDateOlderThan"
                    value={values.PhotographersPoliticsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Email Economy"
                    name="EmailEconomy"
                    checked={values.EmailEconomy}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="EmailEconomyCreationDateOlderThan"
                    value={values.PhotographersLocalCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Email Mazaj"
                    name="EmailMazaj"
                    checked={values.EmailMazaj}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="EmailMazajCreationDateOlderThan"
                    value={values.PhotographersLocalCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                {/* adasdasd */}



                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Bloomberg"
                    name="Bloomberg"
                    checked={values.Bloomberg}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="BloombergCreationDateOlderThan"
                    value={values.BloombergCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="AFP Arabic"
                    name="AFPArabic"
                    checked={values.AFPArabic}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="AFPArabicCreationDateOlderThan"
                    value={values.AFPArabicCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Bloomberg Images"
                    name="BloombergImages"
                    checked={values.BloombergImages}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="BloombergImagesCreationDateOlderThan"
                    value={values.BloombergImagesCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Arabic General"
                    name="ArabicGeneral"
                    checked={values.ArabicGeneral}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="ArabicGeneralCreationDateOlderThan"
                    value={values.ArabicGeneralCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Bloomberg Photos"
                    name="BloombergPhotos"
                    checked={values.BloombergPhotos}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="BloombergPhotosCreationDateOlderThan"
                    value={values.BloombergPhotosCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>

                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Reuters Gulf News"
                    name="ReutersGulfNews"
                    checked={values.ReutersGulfNews}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Creation Date Older Than"
                    type="number"
                    name="ReutersGulfNewsCreationDateOlderThan"
                    value={values.ReutersGulfNewsCreationDateOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
              </Grid>

            </Card>
            <Grid container spacing={2} sx={{ marginBottom: "16px" }}>
              <Grid item sm={6} md={6}>
                <CustomInput
                  label="Trash Folder"
                  type="text"
                  name="trashFolder"
                  value={values.trashFolder}
                  required={false}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item sm={6} md={6} sx={{ marginTop: "28px" }}>
                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                  <CustomButton
                    variant="contained"
                    color="primary"
                    size="medium"
                    type="submit"
                  >
                    Save
                  </CustomButton>

                </Box>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik >
    </>

  )
}

export default DeleteNews