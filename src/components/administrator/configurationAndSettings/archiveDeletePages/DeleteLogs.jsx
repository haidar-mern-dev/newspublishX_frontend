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


const DeleteLogs = () => {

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
    adminLogs: false,
    adminLogsOlderThan: '',
    pageLogs: false,
    pageLogsOlderThan: '',
    storyLogs: false,
    storyLogsOlderThan: '',
    usersLogs: false,
    usersLogsOlderThan: '',
    pluginLogs: false,
    pluginLogsOlderThan: '',
    imageLogs: false,
    imageLogsOlderThan: '',
    adsLogs: false,
    adsLogsOlderThan: '',
    paperlessLogs: false,
    paperlessLogsOlderThan: '',
    articlesRevisionsLogs: false,
    articlesRevisionsLogsOlderThan: '',
    maintenanceManagerLogs: false,
    maintenanceManagerLogsOlderThan: '',
    paperlessTextAmendmentsLogs: false,
    paperlessTextAmendmentsLogsOlderThan: '',
    plansRevisionsLogs: false,
    plansRevisionsLogsOlderThan: '',
    pmaTriggerLogs: false,
    pmaTriggerLogsOlderThan: '',
    cmsApiLogs: false,
    cmsApiLogsOlderThan: '',
    cir: false,
    cirOlderThan: '',
    articleCategoriesAutoComplete: false,
    articleCategoriesAutoCompleteOlderThan: '',
    notifications: false,
    notificationsOlderThan: '',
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
              <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Admin Logs"
                    name="adminLogs"
                    checked={values.adminLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="adminLogsOlderThan"
                    value={values.adminLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.standaloneImage[index]?.uploadDateOlderThan && Boolean(errors?.standaloneImage[index]?.uploadDateOlderThan)}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Page Logs"
                    name="pageLogs"
                    checked={values.pageLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="pageLogsOlderThan"
                    value={values.pageLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Story Logs"
                    name="storyLogs"
                    checked={values.storyLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="storyLogsOlderThan"
                    value={values.storyLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Users Logs"
                    name="usersLogs"
                    checked={values.usersLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="usersLogsOlderThan"
                    value={values.usersLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Plugin Logs"
                    name="pluginLogs"
                    checked={values.pluginLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="pluginLogsOlderThan"
                    value={values.pluginLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Image Logs"
                    name="imageLogs"
                    checked={values.imageLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="imageLogsOlderThan"
                    value={values.imageLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Ads Logs"
                    name="adsLogs"
                    checked={values.adsLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="adsLogsOlderThan"
                    value={values.adsLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Paperless Logs"
                    name="paperlessLogs"
                    checked={values.paperlessLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="paperlessLogsOlderThan"
                    value={values.paperlessLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Articles Revisions Logs"
                    name="articlesRevisionsLogs"
                    checked={values.articlesRevisionsLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="articlesRevisionsLogsOlderThan"
                    value={values.articlesRevisionsLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Maintenance Manager Logs"
                    name="maintenanceManagerLogs"
                    checked={values.maintenanceManagerLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="maintenanceManagerLogsOlderThan"
                    value={values.maintenanceManagerLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Paperless Text Amendments Logs"
                    name="paperlessTextAmendmentsLogs"
                    checked={values.paperlessTextAmendmentsLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="paperlessTextAmendmentsLogsOlderThan"
                    value={values.paperlessTextAmendmentsLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Plans Revisions Logs"
                    name="plansRevisionsLogs"
                    checked={values.plansRevisionsLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="plansRevisionsLogsOlderThan"
                    value={values.plansRevisionsLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="PMA Trigger Logs"
                    name="pmaTriggerLogs"
                    checked={values.pmaTriggerLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="pmaTriggerLogsOlderThan"
                    value={values.pmaTriggerLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="CMS API Logs"
                    name="cmsApiLogs"
                    checked={values.cmsApiLogs}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="cmsApiLogsOlderThan"
                    value={values.cmsApiLogsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="CIR"
                    name="cir"
                    checked={values.cir}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="cirOlderThan"
                    value={values.cirOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Article Categories Auto Complete"
                    name="articleCategoriesAutoComplete"
                    checked={values.articleCategoriesAutoComplete}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Keep"
                    type="number"
                    name="articleCategoriesAutoCompleteOlderThan"
                    value={values.articleCategoriesAutoCompleteOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Records</InputAdornment>}
                  />
                </Grid>
                <Grid item sm={6} md={3} sx={{ marginTop: "25px" }}>
                  <CustomCheckbox
                    label="Notifications"
                    name="notifications"
                    checked={values.notifications}
                    onChange={handleChange}
                    color="primary"
                  />
                </Grid>
                <Grid item sm={6} md={3}>
                  <CustomInput
                    label="Older Than"
                    type="number"
                    name="notificationsOlderThan"
                    value={values.notificationsOlderThan}
                    required={false}
                    onChange={handleChange}
                    endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                  />
                </Grid>
              </Grid>

            </Card>
            <Grid container spacing={2} sx={{ marginBottom: "16px" }}>
              <Grid item sm={6} md={6}>
                {/* <CustomInput
                  label="Trash Folder"
                  type="text"
                  name="trashFolder"
                  value={values.trashFolder}
                  required={false}
                  onChange={handleChange}
                /> */}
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

export default DeleteLogs