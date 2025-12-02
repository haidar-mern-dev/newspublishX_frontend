import { Badge, Box, Card, CardContent, Divider, Grid, Paper, Tooltip, Typography } from '@mui/material';
import 'assets/scss/PageItem.scss';
import { Info, MessageCircleMore, Square, MoreVertical } from 'lucide-react';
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
    pages: 'Business, Travel, Culture, Travel, Culture, Travel, Culture',
    image: Images.defaultImage,
  },
  {
    id: 6,
    title: 'Template 6',
    pages: 'Business, Travel, Culture, Travel, Culture, Travel, Culture',
    image: Images.defaultImage,
  },
  {
    id: 7,
    title: 'Template 7',
    pages: 'Business, Travel, Culture, Travel, Culture, Travel, Culture',
    image: Images.defaultImage,
  },
];


const PredefinedPlansGrid = () => {
  // const [assignTemplatePopup, setAssignTemplatePopup] = useState(false);

  return (
    <>

      <Grid className="add-items-grid">
        {data.map((template) => (
          <Grid key={template.id} className="pagesItems gridPages">
            <Card>
              <CardContent>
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

                  <Box className="pageInfoMain">
                    <Box className="pageInfoFooter" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Box >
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
                      </Box>

                      <Box >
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
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default PredefinedPlansGrid;
