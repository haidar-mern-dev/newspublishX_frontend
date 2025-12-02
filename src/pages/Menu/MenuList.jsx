// src/pages/StoryDetail.js
import {
  AppBar,
  Box,
  Container,
  Grid,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from '@mui/material';
import Drawer from '@mui/material/Drawer';
import 'assets/scss/Form.scss';
import 'assets/scss/StoryDetails.scss';
import 'assets/scss/digitalBuilder/MenuList.scss';
import { Plus, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import SubHeader from 'components/digitalBuilder/SubHeader'; // Import the SubHeader component
import TopBar from 'components/digitalBuilder/TopBar'; // Import the TopBar component
import CustomButton from 'components/form/Button';
import DraggableList from 'components/menusList/DraggableList';
import SectionSelector from 'components/menusList/SectionSelector';
import { useMenuItems } from '../../hooks/useMenuItems';

const initialSections = {
  Technology: true,
  Culture: true,
  Sports: false,
  Feature: false,
  Lifestyle: false,
  Ramadan: false,
};
function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}
function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}
const MenuList = () => {
  const [prepareStoryVisibility, setPrepareStoryVisibility] = useState(false);
  const [updatedMenuItems, setUpdatedMenuItems] = useState([]);
  const resizableSectionRef = useRef(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [value, setValue] = useState(0);

  // Use the custom hook for menu items
  const { menuItems, deleteMenuItem } = useMenuItems();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const sizeClass = 'large';
  const [parentSize, setParentSize] = useState('laptop');

  useEffect(() => {
    setUpdatedMenuItems(Array.from(menuItems));
  }, [menuItems]);

  const prepareStory = () => {
    setPrepareStoryVisibility(!prepareStoryVisibility);
  };

  const deleteMenu = (menuItem) => {
    deleteMenuItem(menuItem.id);
    const updatedList = updatedMenuItems.filter(
      (item) => item.f_id !== menuItem.id
    );
    setUpdatedMenuItems(updatedList);
  };

  const toggleDrawer = (open) => {
    setDrawerOpen(open);
  };
  return (
    <Container
      sx={{ padding: '0 !important' }}
      maxWidth="100%"
      className="mainContentContainer"
    >
      <TopBar
        className="appBar"
        prepareStory={prepareStory}
        setParentSize={setParentSize}
        parentSize={parentSize}
      />{' '}
      {/* Include the TopBar component */}
      <Grid
        container
        columnSpacing={6}
        rowSpacing={0}
        flexWrap={'nowrap'}
        className="topSpacedSection"
      >
        <Grid item flexGrow={1}>
          <div className={`parentPreview ${parentSize}`}>
            <div
              ref={resizableSectionRef}
              className={`resizableSection ${sizeClass}`}
            >
              <Container sx={{ mt: 3 }}>
                <SubHeader toggleDrawer={toggleDrawer} />
                {updatedMenuItems.length > 0 && (
                  <DraggableList
                    initialList={updatedMenuItems}
                    deleteItem={deleteMenu}
                  />
                )}
              </Container>
            </div>
          </div>
        </Grid>
      </Grid>
      <Drawer open={drawerOpen} onClose={() => toggleDrawer(false)}>
        <Container
          sx={{ padding: '0 !important' }}
          maxWidth="100%"
          className={`mainSideDrawer attachedLeft`}
        >
          <AppBar
            position="static"
            color="primary"
            sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
          >
            <Box flexGrow={1}>
              <Toolbar>
                <Typography variant="h6"></Typography>
              </Toolbar>
            </Box>
            <Box className="closeIcon">
              <X onClick={() => toggleDrawer(false)} size={20} />
            </Box>
          </AppBar>
          <div className="content">
            <Box display={'flex'} alignItems={'center'} className="titleBlock">
              <Box flexGrow={1}>
                <Typography variant="h6" mr={4}>
                  Section
                </Typography>
              </Box>
              <Box>
                <CustomButton
                  variant="contained"
                  size="small"
                  color="primary"
                  startIcon={<Plus size={16} />}
                  className="small-padded-bold-button"
                >
                  Add new
                </CustomButton>
              </Box>
            </Box>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
              >
                <Tab label="Main Sections" {...a11yProps(0)} />
                <Tab label="Sub Section" {...a11yProps(1)} />
              </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
              <Box className="contentBlock">
                <SectionSelector initialSections={initialSections} />
              </Box>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <Box className="contentBlock">
                <SectionSelector initialSections={initialSections} />
              </Box>
            </CustomTabPanel>
          </div>
        </Container>
      </Drawer>
    </Container>
  );
};

export default MenuList;
