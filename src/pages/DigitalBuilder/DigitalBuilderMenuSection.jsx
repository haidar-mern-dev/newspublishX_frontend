import { Box, Button, Grid, Typography } from '@mui/material';
import { ArrowLeft, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getMenuData } from '../../api/digitalBuilder';
import ReusableModal from '../../components/common/ReusableModal';
import MenuSection from '../../components/digitalBuilder/MenuSection';
import NewMenuItems from '../../components/digitalBuilder/NewMenuItems';
import * as UiComponents from '../../components/ui';
import { CustomButton, CustomInput } from '../../components/ui';
import { setMultipleComponentsVisibility } from '../../store/actions/digitalBuilderActions';
import palette from '../../theme/palette';

const DigitalBuilderMenuSection = () => {
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [formData, setFormData] = useState({});
  const [isActive, setIsActive] = useState(false);
  const [menuName, setMenuName] = useState('');
  const [menuData, setMenuData] = useState([]);
  const dispatch = useDispatch();

  const componentsVisibility = useSelector(
    (state) => state.digitalBuilder.componentsVisibility
  );
  useEffect(() => {
    if (componentsVisibility.addMenu && componentsVisibility.addMenu.data) {
      setShowCreateMenu(componentsVisibility.addMenu.data.showCreateMenu);
      setFormData(componentsVisibility.addMenu.data);
    }
  }, [componentsVisibility.addMenu]);

  const handleAddNewItem = () => {
    setShowCreateMenu(false);
  };
  const handleBackBtn = () => {
    const updatedComponents = {
      leftBar: { isVisible: true },
      editWidget: { isVisible: true },
      addMenu: {
        isVisible: false,
        data: {},
      },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };
  const handleMenuNameChange = (e) => {
    setMenuName(e.target.value);
  };

  const menuNestedList = [
    { id: '1', isActive: false },
    { id: '2', isActive: false },
    { id: '3', isActive: true },
    { id: '4', isActive: false },
    { id: '5', isActive: false },
    { id: '6', isActive: false },
    { id: '7', isActive: false },
    { id: '8', isActive: false },
    { id: '9', isActive: false },
    { id: '10', isActive: false },
    { id: '11', isActive: false },
    { id: '12', isActive: false },
    { id: '13', isActive: false },
    { id: '14', isActive: false },
    { id: '15', isActive: false },
    { id: '16', isActive: false },
    { id: '17', isActive: false },
    { id: '18', isActive: false },
    { id: '19', isActive: false },
    { id: '20', isActive: false },
    { id: '21', isActive: false },
    { id: '22', isActive: false },
    { id: '23', isActive: false },
    { id: '24', isActive: false },
    { id: '25', isActive: false },
    { id: '26', isActive: false },
    { id: '27', isActive: false },
    { id: '28', isActive: false },
    { id: '29', isActive: false },
  ];
  const handleDrawerClose = () => {
    setIsActive(false);
  };

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        if (formData?.selectedMenuId?.value) {
          const response = await getMenuData({
            id: formData?.selectedMenuId?.value,
          });
          setMenuData(response.data);
        }
      } catch (error) {
        console.error('Error fetching menu data:', error);
      }
    };

    fetchMenuData();
  }, [formData]);
  return (
    <>
      {isActive && <MenuSection handleDrawerClose={handleDrawerClose} />}
      <Grid
        sx={{
          padding: '24px',
          backgroundColor: palette.white,
          maxWidth: '920px',
          margin: '48px auto 0',
        }}
      >
        <Box
          mb={3}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ paddingLeft: '40px', position: 'relative' }}>
            <UiComponents.CustomIconButton
              color="secondary"
              size="large"
              sx={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
              }}
              onClick={handleBackBtn}
            >
              <ArrowLeft />
            </UiComponents.CustomIconButton>
            <Box
              className="add-menu-name"
              sx={{
                borderRadius: '4px',
                border: '1px solid',
                borderColor: palette.neutral[200],
                display: 'inline-flex',
                overflow: 'hidden',
              }}
            >
              <label className="form-label">Menu Name</label>
              <input
                id="inputName"
                placeholder="Sections top menu JM"
                value={menuName}
                onChange={handleMenuNameChange}
              />
            </Box>
          </Box>
          <Box>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={() => setIsActive(true)}
              type="button"
              startIcon={<Plus size={16} />}
            >
              Add Menu Items
            </Button>
          </Box>
          <Box>
            <Button
              variant="contained"
              color="primary"
              size="large"
              type="button"
            >
              Save Menu
            </Button>
          </Box>
        </Box>
        <Typography
          variant="body2"
          color={palette.variables.greyishBlue}
          sx={{
            letterSpacing: '-.25px',
            marginBottom: '32px',
          }}
        >
          Drag the items into the order your prefer. Click the arrow on the
          right of the item to reveal additional configuration options.
        </Typography>
        <Box
          mb={4}
          sx={{
            display: 'flex',
            border: '1px solid',
            borderColor: palette.neutral[200],
            overflow: 'hidden',
          }}
        >
          {menuNestedList.map((item) => (
            <Box
              key={item.id}
              className={`menu-nested-gap ${item.isActive ? 'active' : ''}`}
            ></Box>
          ))}
        </Box>
        <NewMenuItems data={menuData} />
      </Grid>
      <ReusableModal
        open={showCreateMenu}
        showCloseIcon={false}
        title={`Create New ${formData?.clickedSection}`}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <CustomInput
            label={`${formData?.clickedSection} Name`}
            id={formData?.clickedSection}
            size="small"
            value={menuName}
            onChange={handleMenuNameChange}
          />
          <CustomButton onClick={handleAddNewItem}>
            Save {formData?.clickedSection}
          </CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default DigitalBuilderMenuSection;
