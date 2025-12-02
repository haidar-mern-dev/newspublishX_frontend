import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  MessageSquare,
  SplitSquareHorizontal,
  ScreenShare,
  PenSquare,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PATHS } from '../../routes/routePaths';
import Images from '../../utils/images';
import ProfileMenu from '../profile';
import { CustomImage } from '../ui';

const PaperlessDrawer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const paperlessMenu = [
    {
      id: 1,
      label: 'Page Editor',
      href: PATHS.PAPERLESS_MANAGEMENT,
      icon: <PenSquare color="white" />,
    },
    {
      id: 2,
      label: 'Validation',
      href: PATHS.PAPERLESS_VALIDATION,
      icon: <MessageSquare color="white" />,
    },
    {
      id: 3,
      label: 'Comparsion',
      href: PATHS.PAPERLESS_COMPARISON,
      icon: <SplitSquareHorizontal color="white" />,
    },
    {
      id: 4,
      label: 'Preview',
      href: PATHS.PAPERLESS_PREVIEW,
      icon: <ScreenShare color="white" />,
    },
  ];
  return (
    <Drawer
      className="drawerMenu"
      variant="permanent"
      open
      sx={{
        paddingTop: 0,
        width: '84px',
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: '84px',
          transition: 'width 0.3s',
          overflowX: 'hidden',
        },
      }}
    >
      <Box
        className="smallLogo"
        onClick={() => {
          navigate(PATHS.STORIES_LIST);
        }}
      >
        <CustomImage src={Images.logo} alt="Small Logo" />
      </Box>
      <Box className="menuItems">
        <List className="menuList">
          {paperlessMenu.map((item) => (
            <ListItem
              key={item.id}
              className={`menuButton ${
                item.href === location.pathname ? 'active' : ''
              }`}
              sx={{ position: 'relative' }}
              onClick={() => {
                navigate(item.href);
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>
      </Box>
      <Box className="menuFooter">
        <ProfileMenu />
      </Box>
    </Drawer>
  );
};

export default PaperlessDrawer;
