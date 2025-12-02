import { Drawer } from '@mui/material';
import 'assets/scss/common/DrawerBottom.scss';

const DrawerBottom = ({ openState, showHideDrawer, children }) => {
  return (
    <Drawer
      className="drawerBottom"
      anchor="bottom"
      open={openState}
      onClose={showHideDrawer}
    >
      {children}
    </Drawer>
  );
};

export default DrawerBottom;
