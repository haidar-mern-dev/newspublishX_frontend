import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import 'assets/scss/PageItem.scss';
import { Pencil, Trash2, Info } from 'lucide-react';
import { useState } from 'react';
import palette from '../../../theme/palette';
import Images from '../../../utils/images';
import { CustomImage } from '../../ui';
import * as UiComponents from '../../ui';
import AssignLibrariesPopup from './AssignLibrariesPopup';

const templates = [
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

const LibrariesItem = ({ setLibrariesInfoToggle, setLibrariesUploadModal, setSelectedLibrary, setIsEdit, setIsDeleteModalOpen }) => {
  const [assignTemplatePopup, setAssignTemplatePopup] = useState(false);

  return (
    <>
      <Grid className="add-items-grid">
        {templates.map((template) => (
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
                  </Box>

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
                    <Box className="pageInfoFooter" sx={{ display: 'flex', justifyContent: 'end' }}>
                      <Box className="">
                        <UiComponents.CustomIconButton

                          color="secondary"
                          onClick={() => {
                            // setLibrariesUploadModal(true);
                            setLibrariesInfoToggle(true);
                            setSelectedLibrary(template);
                            // setIsEdit(true);
                          }}
                        >
                          <Info />
                        </UiComponents.CustomIconButton>
                      </Box>
                      <Box className="">
                        <UiComponents.CustomIconButton

                          color="secondary"
                          onClick={() => {
                            setLibrariesUploadModal(true);
                            setSelectedLibrary(template);
                            setIsEdit(true);
                          }}
                        >
                          <Pencil size={28} />
                        </UiComponents.CustomIconButton>
                      </Box>
                      <Box className="">
                        <UiComponents.CustomIconButton

                          color="secondary"
                          onClick={() => {
                            setIsDeleteModalOpen(true);
                            setSelectedLibrary(template);
                          }}
                        >
                          <Trash2 color="red" />
                        </UiComponents.CustomIconButton>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {assignTemplatePopup && (
        <AssignLibrariesPopup
          open={assignTemplatePopup}
          handleClose={() => setAssignTemplatePopup(false)}
        />
      )}
    </>
  );
};

export default LibrariesItem;
