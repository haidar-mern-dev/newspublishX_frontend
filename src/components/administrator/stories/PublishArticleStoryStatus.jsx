import {
  Grid,
  Typography,
  Divider,
  Card,
  Box,
  ListItemText,
  IconButton,
  ListItem,
  List,
} from '@mui/material';
import { useFormik } from 'formik';
import {
  CircleMinus,
  CirclePlus,
  Info,
} from 'lucide-react';
import { useState } from 'react';
import * as Yup from 'yup';

import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import {
  CustomButton,
  CustomCheckbox,
} from '../../ui';
import QuickNavigation from '../../ui/CustomQuickNavigation';

const PublishArticleStoryStatus = () => {
  const [inactiveList, setInactiveList] = useState([
    'Cancelled',
    'For Publishing',
    'Placed on Page',
    'For Proofreading',
    'For Desk Editing',
    'For Web',
    'Published on Website',
    'For Translation',
    'For Head of Section',
    'For Editors',
    'Printed',
    'Postponed',
  ]);

  const [activeList, setActiveList] = useState([]);

  // Move selected items back to Inactive List
  const moveToInactive = (value) => {
    setInactiveList([...inactiveList, value]);
    setActiveList(activeList.filter((item) => item !== value));
  };

  const moveToActive = (value) => {
    setActiveList([...activeList, value]);
    setInactiveList(inactiveList.filter((item) => item !== value));
  };

  const breadCrumbs = [
    { label: 'Settings', to: PATHS.ADMIN_PAGE },
    { label: 'Publish Stories Status', to: PATHS.PUBLISH_ARTICLES_STORY_STATUS },
  ];

  const validationSchema = Yup.object().shape({
    role: Yup.object().required('Role is required'),
    user: Yup.object().required('Page Status is required'),
    type: Yup.object().required('Action Status is required'),
  });

  const formik = useFormik({
    initialValues: {
      role: '',
      pageStatus: '',
      actionStatus: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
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
    },
  });

  const navItems = [
    { icon: Info, title: 'Story Status', href: '#copyDeskRecentStories' },
    { icon: Info, title: 'Image Status', href: '#imageStatus' },
    { icon: Info, title: 'Ad Status', href: '#adStatus' },
    { icon: Info, title: 'Image Status Update', href: '#imageStatusUpdate' },
  ];

  return (
    <>
      <Header
        title="Publish Stories Status"
        breadcrumbs={breadCrumbs}
      >
        <Box sx={{ display: 'flex', gap: 2 }}>
          <CustomButton
            color="primary"
            // size="large"
            // sx={{ margin: "24px 0px" }}
            type="submit"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? 'Saving...' : 'Save'}
          </CustomButton>
        </Box>
      </Header>
      <Grid container spacing={8}>
        <Grid item xs={4}>
          <QuickNavigation title="Quick Navigation" items={navItems} />
        </Grid>
        <Grid item xs={8}>
          <Box sx={{ position: 'relative', height: '80vh', overflowY: 'auto' }}>
            <Box sx={{ overflowY: 'auto' }}>
              <form onSubmit={formik.handleSubmit}>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginTop: '25px',
                  }}
                  id="copyDeskRecentStories"
                >
                  <Typography
                    variant="h6"
                    className="sectionTitle"
                    sx={{ marginBottom: '8px' }}
                  >
                    Story Status
                  </Typography>
                  <span style={{ fontSize: '12px' }}>Allowed Story status on publish window</span>
                  <Grid item xs={12}>
                    <CustomCheckbox
                      label="Checkin"
                      name="checkin"
                    />
                    <CustomCheckbox
                      label="Checkout"
                      name="checkout"
                    />
                  </Grid>
                  <Divider sx={{ margin: '12px 0px' }} />
                  <Grid item xs={12}>
                    <Grid
                      container
                      spacing={2}
                      sx={{
                        marginBottom: '16px',
                        padding: '0 5px 0px',
                        minHeight: '160px',
                        maxHeight: '300px',
                        overflow: 'auto',
                      }}
                    >
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            width: '100%',
                            minHeight: '145px',
                            maxHeight: '400px',
                            maxWidth: 360,
                            bgcolor: '#F6F7F9',
                          }}
                        >
                          <List
                            sx={{ width: '100%', maxWidth: 360, padding: 0 }}
                          >
                            {inactiveList?.map((value) => (
                              <ListItem
                                key={value}
                                secondaryAction={
                                  <IconButton aria-label="add">
                                    <CirclePlus
                                      color="#2960EC"
                                      onClick={() => moveToActive(value)}
                                    />
                                  </IconButton>
                                }
                                sx={{
                                  border: '0.5px solid #DCDEE6',
                                  borderRadius: '4px',
                                  padding: '8px 16px',
                                }}
                              >
                                <ListItemText primary={value} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            width: '100%',
                            minHeight: '145px',
                            maxHeight: '400px',
                            maxWidth: 360,
                            bgcolor: '#F6F7F9',
                          }}
                        >
                          <List
                            sx={{ width: '100%', maxWidth: 360, padding: 0 }}
                          >
                            {activeList?.map((value) => (
                              <ListItem
                                key={value}
                                secondaryAction={
                                  <IconButton aria-label="remove">
                                    <CircleMinus
                                      color="#FF4953"
                                      onClick={() => moveToInactive(value)}
                                    />
                                  </IconButton>
                                }
                                sx={{
                                  border: '0.5px solid #DCDEE6',
                                  borderRadius: '4px',
                                  padding: '8px 16px',
                                }}
                              >
                                <ListItemText primary={value} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                </Card>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginTop: '25px',
                  }}
                  id="imageStatus"
                >
                  <Typography
                    variant="h6"
                    className="sectionTitle"
                    sx={{ marginBottom: '8px' }}
                  >
                    Image Status
                  </Typography>
                  <span style={{ fontSize: '12px' }}>Allowed Image Status On Publish Window</span>
                  <Grid item xs={12}>
                    <CustomCheckbox
                      label="Checkin"
                      name="checkinImage"
                    />
                    <CustomCheckbox
                      label="checkout"
                      name="checkoutImage"
                    />
                  </Grid>
                  <Divider sx={{ margin: '12px 0px' }} />
                  <Grid item xs={12}>
                    <Grid
                      container
                      spacing={2}
                      sx={{
                        marginBottom: '16px',
                        padding: '0 5px 0px',
                        minHeight: '160px',
                        maxHeight: '300px',
                        overflow: 'auto',
                      }}
                    >
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            width: '100%',
                            minHeight: '145px',
                            maxHeight: '400px',
                            maxWidth: 360,
                            bgcolor: '#F6F7F9',
                          }}
                        >
                          <List
                            sx={{ width: '100%', maxWidth: 360, padding: 0 }}
                          >
                            {inactiveList?.map((value) => (
                              <ListItem
                                key={value}
                                secondaryAction={
                                  <IconButton aria-label="add">
                                    <CirclePlus
                                      color="#2960EC"
                                      onClick={() => moveToActive(value)}
                                    />
                                  </IconButton>
                                }
                                sx={{
                                  border: '0.5px solid #DCDEE6',
                                  borderRadius: '4px',
                                  padding: '8px 16px',
                                }}
                              >
                                <ListItemText primary={value} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            width: '100%',
                            minHeight: '145px',
                            maxHeight: '400px',
                            maxWidth: 360,
                            bgcolor: '#F6F7F9',
                          }}
                        >
                          <List
                            sx={{ width: '100%', maxWidth: 360, padding: 0 }}
                          >
                            {activeList?.map((value) => (
                              <ListItem
                                key={value}
                                secondaryAction={
                                  <IconButton aria-label="remove">
                                    <CircleMinus
                                      color="#FF4953"
                                      onClick={() => moveToInactive(value)}
                                    />
                                  </IconButton>
                                }
                                sx={{
                                  border: '0.5px solid #DCDEE6',
                                  borderRadius: '4px',
                                  padding: '8px 16px',
                                }}
                              >
                                <ListItemText primary={value} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                </Card>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginTop: '25px',
                  }}
                  id="adStatus"
                >
                  <Typography
                    variant="h6"
                    className="sectionTitle"
                    sx={{ marginBottom: '8px' }}
                  >
                    Ad Status
                  </Typography>
                  <span style={{ fontSize: '12px' }}>Allowed Ad Status On Publish Window</span>
                  <Divider sx={{ margin: '12px 0px' }} />
                  <Grid item xs={12}>
                    <Grid
                      container
                      spacing={2}
                      sx={{
                        marginBottom: '16px',
                        padding: '0 5px 0px',
                        minHeight: '160px',
                        maxHeight: '300px',
                        overflow: 'auto',
                      }}
                    >
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            width: '100%',
                            minHeight: '145px',
                            maxHeight: '400px',
                            maxWidth: 360,
                            bgcolor: '#F6F7F9',
                          }}
                        >
                          <List
                            sx={{ width: '100%', maxWidth: 360, padding: 0 }}
                          >
                            {inactiveList?.map((value) => (
                              <ListItem
                                key={value}
                                secondaryAction={
                                  <IconButton aria-label="add">
                                    <CirclePlus
                                      color="#2960EC"
                                      onClick={() => moveToActive(value)}
                                    />
                                  </IconButton>
                                }
                                sx={{
                                  border: '0.5px solid #DCDEE6',
                                  borderRadius: '4px',
                                  padding: '8px 16px',
                                }}
                              >
                                <ListItemText primary={value} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            width: '100%',
                            minHeight: '145px',
                            maxHeight: '400px',
                            maxWidth: 360,
                            bgcolor: '#F6F7F9',
                          }}
                        >
                          <List
                            sx={{ width: '100%', maxWidth: 360, padding: 0 }}
                          >
                            {activeList?.map((value) => (
                              <ListItem
                                key={value}
                                secondaryAction={
                                  <IconButton aria-label="remove">
                                    <CircleMinus
                                      color="#FF4953"
                                      onClick={() => moveToInactive(value)}
                                    />
                                  </IconButton>
                                }
                                sx={{
                                  border: '0.5px solid #DCDEE6',
                                  borderRadius: '4px',
                                  padding: '8px 16px',
                                }}
                              >
                                <ListItemText primary={value} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                </Card>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginTop: '25px',
                  }}
                  id="imageStatusUpdate"
                >
                  <Typography
                    variant="h6"
                    className="sectionTitle"
                    sx={{ marginBottom: '8px' }}
                  >
                    Image Status Update 
                  </Typography>
                  <span style={{ fontSize: '12px' }}>Forbid Images Status Update in Publish Window</span>
                  <Divider sx={{ margin: '12px 0px' }} />
                  <Grid item xs={12}>
                    <Grid
                      container
                      spacing={2}
                      sx={{
                        marginBottom: '16px',
                        padding: '0 5px 0px',
                        minHeight: '160px',
                        maxHeight: '300px',
                        overflow: 'auto',
                      }}
                    >
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            width: '100%',
                            minHeight: '145px',
                            maxHeight: '400px',
                            maxWidth: 360,
                            bgcolor: '#F6F7F9',
                          }}
                        >
                          <List
                            sx={{ width: '100%', maxWidth: 360, padding: 0 }}
                          >
                            {inactiveList?.map((value) => (
                              <ListItem
                                key={value}
                                secondaryAction={
                                  <IconButton aria-label="add">
                                    <CirclePlus
                                      color="#2960EC"
                                      onClick={() => moveToActive(value)}
                                    />
                                  </IconButton>
                                }
                                sx={{
                                  border: '0.5px solid #DCDEE6',
                                  borderRadius: '4px',
                                  padding: '8px 16px',
                                }}
                              >
                                <ListItemText primary={value} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            width: '100%',
                            minHeight: '145px',
                            maxHeight: '400px',
                            maxWidth: 360,
                            bgcolor: '#F6F7F9',
                          }}
                        >
                          <List
                            sx={{ width: '100%', maxWidth: 360, padding: 0 }}
                          >
                            {activeList?.map((value) => (
                              <ListItem
                                key={value}
                                secondaryAction={
                                  <IconButton aria-label="remove">
                                    <CircleMinus
                                      color="#FF4953"
                                      onClick={() => moveToInactive(value)}
                                    />
                                  </IconButton>
                                }
                                sx={{
                                  border: '0.5px solid #DCDEE6',
                                  borderRadius: '4px',
                                  padding: '8px 16px',
                                }}
                              >
                                <ListItemText primary={value} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                </Card>
              </form>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default PublishArticleStoryStatus;
