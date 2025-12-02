import {
  Box,
  Card,
  CircularProgress,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography
} from "@mui/material";
import { CircleMinus, CirclePlus, Info } from "lucide-react";
import { useParams } from "react-router-dom";
import { PATHS } from "../../../../routes/routePaths";
import { yesNoOptions, componentVisibilityOptions, editorTypeOptions } from "../../../../utils/contentTypeFormUtils";
import { useContentTypeForm } from "../../../../utils/useContentTypeForm";
import Header from "../../../common/Header";
import { CustomButton, CustomInput, CustomSelect } from "../../../ui";
import QuickNavigation from "../../../ui/CustomQuickNavigation";

const navItems = [
  { icon: Info, title: 'General Information', href: '#generalInfo' },
  { icon: Info, title: 'Custom Fields', href: '#customFields' },
  { icon: Info, title: 'Validations Required', href: '#validations' },
];

const boldStyle = {
  fontWeight: "550",
  fontSize: "16px",
  lineHeight: "24px",
  letterSpacing: "-0.25px",
};

const AddEditManageContentTypes = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { formik, channels, customFields, moveToActive, moveToInactive } = useContentTypeForm(id, isEdit);
  
  const breadCrumbs = [
    { label: "Settings", to: PATHS.ADMIN_PAGE },
    { label: "Manage Content Types", to: PATHS.MANAGE_CONTENT_TYPES },
    { label: `${isEdit ? 'Edit' : 'Add'} Manage Content Types` },
  ];

  const isSaving = false;

  return (
    <>
      <Header
        title={`${isEdit ? 'Edit' : 'Add New'} Manage Content Types`}
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />

      <Box className="">
        {isSaving ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <QuickNavigation isProfile={false} title="Quick Navigation" items={navItems} />
              </Grid>

              <Grid item xs={8}>
                <Box sx={{ position: 'relative', overflowY: 'auto' }}>
                  <Box sx={{ overflowY: 'auto' }}>
                    <form onSubmit={formik.handleSubmit}>
                      {/* General Information Card */}
                      <Card sx={{ background: "white", padding: "12px 20px", marginBottom: "16px", boxShadow: 'none' }} id="generalInfo">
                        <Typography variant="h6" sx={{ marginBottom: "16px", fontWeight: "700" }}>General Information</Typography>
                        <Grid container spacing={8}>
                          <Grid item sm={12} md={6}>
                            <CustomInput
                              label="Name"
                              id="name"
                              name="name"
                              value={formik.values.name}
                              onChange={formik.handleChange}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomInput
                              label="Secondary Name"
                              id="secondaryName"
                              name="secondaryName"
                              value={formik.values.secondaryName}
                              onChange={formik.handleChange}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomSelect
                              isMultiple={true}
                              name="allowedPublications"
                              label="Allowed Publications"
                              value={formik.values.allowedPublications}
                              onChange={formik.handleChange}
                              options={channels?.map((channel) => ({
                                value: String(channel.PUB_ID),
                                label: channel.PUB_NAME,
                              }))}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomSelect
                              isMultiple={true}
                              name="visible_components"
                              label="Component Visibility"
                              value={formik.values.visible_components}
                              onChange={formik.handleChange}
                              options={componentVisibilityOptions}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomSelect
                              isMultiple={false}
                              name="editor_type"
                              label="Editor Type"
                              value={formik.values.editor_type}
                              onChange={formik.handleChange}
                              options={editorTypeOptions}
                            />
                          </Grid>
                        </Grid>
                      </Card>

                      {/* Custom Fields Card */}
                      <Card
                        sx={{
                          background: "white",
                          padding: "12px 20px",
                          marginBottom: "16px",
                          boxShadow: 'none'
                        }}
                        id="customFields"
                      >
                        <Typography variant="h6" sx={{ marginBottom: "16px", fontWeight: "700" }}>
                          Custom Fields
                        </Typography>
                        <Grid container spacing={2} sx={{ marginBottom: "16px", padding: '0 5px 0px', minHeight: '160px', maxHeight: '300px', overflow: 'auto' }}>
                          <Grid item xs={6}>
                            <p style={boldStyle}>Custom Fields</p>
                            <Box sx={{ width: '100%', minHeight: '145px', maxHeight: '400px', maxWidth: 360, bgcolor: '#F6F7F9' }}>
                              <List sx={{ width: '100%', maxWidth: 360, padding: 0 }}>
                                {customFields?.filter(cf => !cf.enabled).map((cf) => (
                                  <ListItem
                                    key={`inactive-${cf.story_category_id}`}
                                    secondaryAction={
                                      <IconButton aria-label="add">
                                        <CirclePlus color="#2960EC" onClick={() => moveToActive(cf.story_category_id)} />
                                      </IconButton>
                                    }
                                    sx={{ border: '0.5px solid #DCDEE6', borderRadius: '4px', padding: '8px 16px' }}
                                  >
                                    <ListItemText primary={cf.label || `Story Category ${cf.story_category_id}`} />
                                  </ListItem>
                                ))}
                              </List>
                            </Box>
                          </Grid>
                          <Grid item xs={6}>
                            <p style={boldStyle}>Allowed Custom Fields</p>
                            <Box sx={{ width: '100%', minHeight: '145px', maxHeight: '400px', maxWidth: 360, bgcolor: '#F6F7F9' }}>
                              <List sx={{ width: '100%', maxWidth: 360, padding: 0 }}>
                                {customFields?.filter(cf => cf.enabled).map((cf) => (
                                  <ListItem
                                    key={`active-${cf.story_category_id}`}
                                    secondaryAction={
                                      <IconButton aria-label="remove">
                                        <CircleMinus color="#FF4953" onClick={() => moveToInactive(cf.story_category_id)} />
                                      </IconButton>
                                    }
                                    sx={{ border: '0.5px solid #DCDEE6', borderRadius: '4px', padding: '8px 16px' }}
                                  >
                                    <ListItemText primary={cf.label || `Story Category ${cf.story_category_id}`} />
                                  </ListItem>
                                ))}
                              </List>
                            </Box>
                          </Grid>
                        </Grid>
                      </Card>

                      {/* Validations Required Card */}
                      <Card
                        sx={{
                          background: "white",
                          padding: "12px 20px",
                          marginBottom: "16px",
                          boxShadow: 'none'
                        }}
                        id="validations"
                      >
                        <Typography variant="h6" sx={{ marginBottom: "16px", fontWeight: "700" }}>
                          Validations Required
                        </Typography>
                        <Grid container spacing={8}>
                          <Grid item sm={12} md={6}>
                            <CustomInput
                              label="Required Images"
                              id="required_images"
                              name="required_images"
                              required={true}
                              type="number"
                              placeholder='Number'
                              value={formik.values.required_images}
                              onChange={formik.handleChange}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomInput
                              label="Required Web Stories"
                              id="required_web_stories"
                              name="required_web_stories"
                              required={true}
                              type="number"
                              placeholder='Number'
                              value={formik.values.required_web_stories}
                              onChange={formik.handleChange}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomInput
                              label="Required Videos"
                              id="required_videos"
                              name="required_videos"
                              required={true}
                              type="number"
                              placeholder='Number'
                              value={formik.values.required_videos}
                              onChange={formik.handleChange}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomSelect
                              isMultiple={false}
                              name="require_related_articles"
                              label="Require Related Articles"
                              value={formik.values.require_related_articles}
                              onChange={formik.handleChange}
                              options={yesNoOptions}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomSelect
                              isMultiple={false}
                              name="require_title"
                              label="Require Title"
                              value={formik.values.require_title}
                              onChange={formik.handleChange}
                              options={yesNoOptions}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomSelect
                              isMultiple={false}
                              name="require_body"
                              label="Require Body"
                              value={formik.values.require_body}
                              onChange={formik.handleChange}
                              options={yesNoOptions}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomSelect
                              isMultiple={false}
                              name="require_subtitle"
                              label="Require A SubTitle"
                              value={formik.values.require_subtitle}
                              onChange={formik.handleChange}
                              options={yesNoOptions}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}>
                            <CustomSelect
                              isMultiple={false}
                              name="require_byline"
                              label="Require A Byline"
                              value={formik.values.require_byline}
                              onChange={formik.handleChange}
                              options={yesNoOptions}
                            />
                          </Grid>
                          <Grid item sm={12} md={6}></Grid>
                        </Grid>
                      </Card>

                      {/* Submit Button */}
                      <Box sx={{
                        position: 'sticky',
                        bottom: 0,
                        padding: '5px 0px 24px  0px',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '10px',
                        width: '100%',
                      }}>
                        <CustomButton
                          variant="contained"
                          color="primary"
                          size="medium"
                          type="submit"
                          disabled={false}
                        >
                          Save
                        </CustomButton>
                      </Box>
                    </form>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </Box>
    </>
  );
};

export default AddEditManageContentTypes;