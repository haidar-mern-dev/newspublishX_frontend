import { Box, Card, Grid, InputAdornment, Typography } from "@mui/material"
import { FieldArray, Form, Formik } from "formik";
import { Info, Plus, Trash } from "lucide-react";
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect
} from "../../../ui"

const ArchiveNews = () => {
  const initialValues = {
    setBaseArchivePath: '',
    options: [
      {
        newsStatus: '',
        newsType: '',
        newsProvider: '',
        creationDateOlderThan: '',
        isSetArchivePath: false,
        setArchivePath: '',
      },
    ],
  };

  const removeFromList = (i, values, setValues) => {
    const options = [...values.options];
    options.splice(i, 1);
    setValues({ ...values, options });
  };

  const updateForm = (values, setValues) => {
    // update dynamic form
    const options = [...values.options];
    options.push({
      newsStatus: '',
      newsType: '',
      newsProvider: '',
      creationDateOlderThan: '',
      isSetArchivePath: false,
      setArchivePath: '',
    });
    setValues({ ...values, options });
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    const params = {
      role_id: values.role?.value || null,
      page_status_id: values.pageStatus?.value || null,
      action_status_id: values.actionStatus?.value || null,
    };

    try {
      console.log('Search Results:', params);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Formik
        // validationSchema={handleValidation}
        initialValues={initialValues}
        onSubmit={handleSubmit}
      >
        {({ values, setValues, handleChange }) => (
          <Form>
            <Card
              sx={{
                background: "white",
                padding: "32px",
                marginBottom: "16px"
              }}
              id="ArchiveNews"
            >
              <CustomInput
                label="Set Base Archive path"
                name="setBaseArchivePath"
                required={false}
                onChange={handleChange}
                endAdornment={<InputAdornment position="end">
                  <Info size={20} />
                </InputAdornment>}
                sx={{ marginBottom: "16px" }}
              // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.options[index]?.uploadDateOlderThan && Boolean(errors?.options[index]?.uploadDateOlderThan)}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography
                  variant="h6"
                  sx={{ marginBottom: "16px", fontWeight: "550" }}
                >
                  Options
                </Typography>

                <Plus
                  color='#2960ec'
                  style={{ cursor: "pointer" }}
                  onClick={() => updateForm(values, setValues)}
                  size={30}
                />
              </Box>
              <FieldArray name="options">
                {() => values.options.map((options, index) => {
                  return (
                    <Card
                      sx={{
                        padding: '12px 20px',
                        marginBottom: '16px',
                      }}
                      key={index}
                    >
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        {index === 0 ? (
                          null
                        ) : (
                          <Box >
                            <Trash
                              style={{ cursor: "pointer", opacity: 0.5 }}
                              color='red'
                              size={24}
                              onClick={() => {
                                removeFromList(index, values, setValues)
                              }}
                            />
                          </Box>
                        )}
                      </div>
                      <Grid container spacing={8} sx={{ marginBottom: "24px" }}>
                        <Grid item sm={12} md={6}>
                          <CustomSelect
                            label="News Status"
                            isMultiple={false}
                            name={`options[${index}].newsStatus`}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "imageStatus" }]}
                          // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.options[index]?.newsStatus && Boolean(errors?.options[index]?.newsStatus)}
                          // helperText={Object.keys(touched).length !== 0 && touched?.options[index]?.imageStatus && errors?.options[index]?.imageStatus}
                          />
                        </Grid>
                        <Grid item sm={12} md={6}>
                          <CustomSelect
                            label="News Type"
                            isMultiple={false}
                            name={`options[${index}].newsType`}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "news type" }]}
                          // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.options[index]?.newsType && Boolean(errors?.options[index]?.newsType)}
                          // helperText={Object.keys(touched).length !== 0 && touched?.options[index]?.imageStatus && errors?.options[index]?.imageStatus}
                          />
                        </Grid>
                        <Grid item sm={12} md={6}>
                          <CustomSelect
                            label="News Provider"
                            isMultiple={false}
                            name={`options[${index}].newsProvider`}
                            required={false}
                            onChange={handleChange}
                            options={[{ value: 1, label: "news Provider" }]}
                          // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.options[index]?.newsProvider && Boolean(errors?.options[index]?.newsProvider)}
                          // helperText={Object.keys(touched).length !== 0 && touched?.options[index]?.imageStatus && errors?.options[index]?.imageStatus}
                          />
                        </Grid>
                        <Grid item sm={12} md={6}>
                          <CustomInput
                            label="Creation Date Older Than"
                            type="number"
                            name={`options[${index}].creationDateOlderThan`}
                            required={false}
                            onChange={handleChange}
                            endAdornment={<InputAdornment position="end">Days</InputAdornment>}
                          // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.options[index]?.uploadDateOlderThan && Boolean(errors?.options[index]?.uploadDateOlderThan)}
                          />
                        </Grid>
                        <Grid item sm={12} md={6} sx={{ marginTop: !values.options[index].isSetArchivePath ? "25px" : "-8px" }}>
                          <CustomCheckbox
                            label="Set Archive Path"
                            name={`options[${index}].isSetArchivePath`}
                            onChange={handleChange}
                            checked={options.isSetArchivePath}
                            // onChange={() => setFieldValue(`options[${index}].disablePDFArchive`, !group.disablePDFArchive)}
                            color="primary"
                          />
                          {values.options[index].isSetArchivePath && <CustomInput
                            type="text"
                            name={`options[${index}].setArchivePath`}
                            value={options.setArchivePath}
                            onChange={handleChange}
                          // onChange={(error) => {
                          //   // setValues({ ...values, options: { ...values.options, pdfPath: error.target.value } })
                          // }}
                          // error={Object.keys(errors).length !== 0 && Object.keys(touched).length !== 0 && touched?.pdf?.pdfPath && Boolean(errors?.pdf?.pdfPath)}
                          />}

                        </Grid>

                      </Grid>
                    </Card>
                  )
                })}
              </FieldArray>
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

export default ArchiveNews