import { Box, Card, CardContent, Divider, Grid, Typography } from '@mui/material';
import 'assets/scss/PageItem.scss';
import palette from '../../../../theme/palette';
import Images from '../../../../utils/images';
import { CustomCheckbox,  CustomImage,  CustomSelect } from '../../../ui';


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
    pages: 'Business, Travel',
    image: Images.defaultImage,
  },
  {
    id: 6,
    title: 'Template 6',
    pages: 'Business, Travel',
    image: Images.defaultImage,
  },
  {
    id: 7,
    title: 'Template 7',
    pages: 'Business, Travel',
    image: Images.defaultImage,
  },
];


const PostponedPlansGrid = () => {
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
                    sx={{ display: 'flex' }}
                  >
                    <CustomCheckbox />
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
                        {template.pages} 23
                      </Typography>
                    </Typography>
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
                      // style={{width: '100px'}}
                    // onClick={() => setTemplateInfoToggle((prev) => !prev)}
                    />
                  </Box>
                  <Box className="pageInfoMain">
                    <CustomSelect
                      // label="Action"
                      name="action"
                      placeholder='Select One'
                      options={[
                        { value: '1', label: 'action number 1' },
                        { value: '2', label: 'action number 2' },
                      ]}
                    // onChange={(value) => handleCategoryChange(value)}
                    />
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

export default PostponedPlansGrid;
