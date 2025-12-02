import { Badge, Box, Card, CardContent, Divider, Grid, Paper, Tooltip, Typography } from '@mui/material';
import 'assets/scss/PageItem.scss';
import { Info, MessageCircleMore, Square, TimerReset, MoreVertical } from 'lucide-react';
import palette from '../../../../theme/palette';
import Images from '../../../../utils/images';
import { CustomIconButton, CustomImage, CustomMoreIconDropdown } from '../../../ui';

const data = [
  {
    id: 1,
    title: 'Template 1',
    pages: 'Features',
    image: Images.defaultImage,
  },
  {
    id: 2,
    title: 'Template 2',
    pages: 'Business',
    image: Images.defaultImage,
  },
  {
    id: 3,
    title: 'Template 4',
    pages: 'Business',
    image: Images.defaultImage,
  },
  {
    id: 3,
    title: 'Template 3',
    pages: 'Business',
    image: Images.defaultImage,
  },
  {
    id: 4,
    title: 'Template 4',
    pages: 'Business',
    image: Images.defaultImage,
  },
  {
    id: 5,
    title: 'Template 5',
    pages: 'Business',
    image: Images.defaultImage,
  },
  {
    id: 6,
    title: 'Template 6',
    pages: 'Culture',
    image: Images.defaultImage,
  },
  {
    id: 7,
    title: 'Template 7',
    pages: 'ravel',
    image: Images.defaultImage,
  },
];

const PredefinedPlansList = () => {

  return (
    <>

      <Grid sx={{ boarder: '0px', }}>
        {data.map((template) => (
          <Card key={template.id}
            sx={{
              marginBottom: '40px',
              boarder: 'none',
              boxShadow: 'none',
            }}
          >
            <Grid key={template.id} sx={{ background: '#F5F5F5', padding: '6px 8px' }} >
              <Grid container spacing={2} sx={{ marginBottom: '10px' }}>
                <Grid item xs={.2}>
                </Grid>
                <Grid item xs={1}>
                  Page
                </Grid>
                <Grid item xs={1}>
                  Section
                </Grid>
                <Grid item xs={1}>
                  Ads
                </Grid>
                <Grid item xs={1}>
                  Status
                </Grid>
                <Grid item xs={1.5}>
                  Reserved By
                </Grid>
                <Grid item xs={1.5}>
                  Last Accessed
                </Grid>
                <Grid item xs={1}>
                  Deadline
                </Grid>
                <Grid item xs={1.5}>
                  Last change
                </Grid>
              </Grid>
              <CardContent sx={{
                background: 'white',
                paddingBottom: '12px !important',
                borderRadius: '8px',
                border: '1px solid #E0E0E0'
              }}>
                <Box
                  className="internalPageItem"
                  sx={{ flexDirection: 'column' }}
                >
                  <Box
                    className="pageInfoHead"
                    mb={3}
                    display="block !important"
                    sx={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <Typography
                      variant="body2"
                      className="page-texts"
                      sx={{
                        letterSpacing: '-0.25px',
                        color: palette.neutral[800],
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      <Typography
                        variant="span"
                        sx={{
                          color: palette.neutral[900],
                          fontWeight: '700',
                          paddingLeft: '7px',
                        }}
                      >
                        {template.pages}
                      </Typography>
                    </Typography>
                    <Box className="edit-tracks-template" >
                      <CustomMoreIconDropdown
                        options={['Edit', 'Download', 'Delete']}
                        icon={MoreVertical}
                        size="large"
                        className="custom-menu"
                      />
                    </Box>
                  </Box>
                  <Divider />
                  <Box>
                    <p>{template.title}</p>
                  </Box>
                  <Divider sx={{ marginBottom: '10px' }} />
                  <Box
                    className="pageImage"
                    sx={{
                      cursor: 'pointer',
                    }}
                  >
                    <CustomImage
                      src={template.image}
                    // onClick={() => setTemplateInfoToggle((prev) => !prev)}
                    />
                  </Box>
                  <Divider sx={{ marginTop: '10px' }} />
                  <Grid container spacing={2} sx={{ marginTop: "8px" }}>
                    <Grid item xs={.2}>
                    </Grid>
                    <Grid item xs={1}>
                      <span style={{ color: 'red' }}>
                        0
                      </span>
                    </Grid>
                    <Grid item xs={1}>
                      <span style={{ color: '#F5F5F5' }}>
                        N/A
                      </span>
                    </Grid>
                    <Grid item xs={1}>
                      <span >
                        N/A
                      </span>
                    </Grid>
                    <Grid item xs={1}>
                      <span >
                        N/A
                      </span>
                    </Grid>
                    <Grid item xs={1.5}>

                    </Grid>
                    <Grid item xs={1.5}>
                      <TimerReset size={17} />
                      <span >
                        00:00
                      </span>
                    </Grid>
                    <Grid item xs={1}>

                    </Grid>
                    <Grid item xs={1.5}>

                    </Grid>
                    <Grid item xs={1.5}>
                      <Box className="pageInfoMain" sx={{ marginTop: '10px' }}>
                        <Box className="pageInfoFooter"
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            borderTop: '1px solid #E0E0E0',
                            paddingTop: '10px'
                          }}>
                          <CustomIconButton
                            color="secondary"
                          >
                            <Tooltip
                              sx={{ background: 'white !important' }}
                              title={
                                <Paper sx={{ padding: 2, background: 'white !important' }}>
                                  <Typography variant="body2">
                                    <strong>Section:</strong> International
                                  </Typography>
                                  <Typography variant="body2">
                                    <strong>Status:</strong> N/A
                                  </Typography>
                                  <Typography variant="body2">
                                    <strong>Reserved By:</strong> N/A
                                  </Typography>
                                  <Typography variant="body2">
                                    <strong>Last Accessed By:</strong> N/A
                                  </Typography>
                                  <Typography variant="body2">
                                    <strong>Previous status:</strong> N/A
                                  </Typography>
                                  <Typography variant="body2">
                                    <strong>Preset:</strong> N/A
                                  </Typography>
                                  <Typography variant="body2">
                                    <strong>Deadline:</strong> N/A
                                  </Typography>
                                  <Typography variant="body2">
                                    <strong>Number of Ads:</strong> 0
                                  </Typography>
                                </Paper>
                              }
                              placement="top"
                            // arrow
                            >
                              <Info />
                            </Tooltip>
                          </CustomIconButton>
                          <CustomIconButton

                            color="secondary"
                            onClick={() => {
                              // setLibrariesUploadModal(true);
                              // setSelectedLibrary(template);
                              // setIsEdit(true);
                            }}
                          >
                            <Badge badgeContent={4} color="primary">
                              <MessageCircleMore size={17} />
                            </Badge>
                          </CustomIconButton>
                          <CustomIconButton

                            color="secondary"
                            onClick={() => {
                              // setIsDeleteModalOpen(true);
                              // setSelectedLibrary(template);
                            }}
                          >
                            <Square />
                          </CustomIconButton>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>

                </Box>
              </CardContent>
            </Grid>
          </Card>
        ))}
      </Grid>
    </>
  );
};

export default PredefinedPlansList;
