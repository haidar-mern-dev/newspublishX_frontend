import CloseIcon from '@mui/icons-material/Close';
import {
  List,
  ListItem,
  ListItemText,
  Typography,
  Box,
  Drawer,
} from '@mui/material';
import 'assets/scss/StorySidePanel.scss';
import PropTypes from 'prop-types';
import { useSelector,useDispatch } from 'react-redux';
import { CustomIconButton } from '../../components/ui';
import {
  closeInfoModal,
} from '../../store/actions/listActions';
import { formatDate } from '../../utils';
import styles from './newsSidePanel.module.scss';

const NewsSidePanel = ({ data, setInfoModalData }) => {
  const dispatch = useDispatch();
  const { infoModalOpen } = useSelector((state) => state.list);
  const activeAddInternalLinksButton = useSelector(
    (state) => state.storiesState.setInternalStoryLinks
  );

  const secondaryDataStyle = {
    fontSize: '12px',
  };

  const primaryDataStyle = {
    fontWeight: 'bold',
    fontSize: '14px',
  };


  const handleClose = () => {
    dispatch(closeInfoModal());
    setInfoModalData(null);
  };

  return (
    <Drawer
      anchor="right"
      open={infoModalOpen}
      onClose={handleClose}
      BackdropProps={{
        sx: {
          backgroundColor: 'rgba(9, 30, 66, 0.2)',
        },
      }}
      sx={{
        '& .MuiDrawer-paper': {
          width: '400px',
          boxSizing: 'border-box',
          backgroundColor: '#ffffff',
          ...(activeAddInternalLinksButton ? { marginTop: '40px' } : {}),
        },
      }}
    >
      <Box className={styles.panelRoot}>
        {/* Header Section */}
        <Box className={styles.header}>
          <Box className={styles.headerRow}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '18px' }}>
              News Details
            </Typography>
            <CustomIconButton onClick={handleClose} size="large" color="secondary">
              <CloseIcon sx={{fontSize: '16px !important'}} />
            </CustomIconButton>
          </Box>
        </Box>

        {/* Content Area */}
        <Box className={styles.content}>
          <List>
            <ListItem className="sidePanelListItem">
              <ListItemText
                primary="ID"
                secondary={data?.ni_id || 'N/A'}
                primaryTypographyProps={primaryDataStyle}
                secondaryTypographyProps={secondaryDataStyle}
              />
            </ListItem>
            <ListItem className="sidePanelListItemFull">
              <ListItemText
                primary="Title"
                secondary={data?.ni_headline || 'N/A'}
                primaryTypographyProps={primaryDataStyle}
                secondaryTypographyProps={secondaryDataStyle}
              />
            </ListItem>
            <ListItem className="sidePanelListItem">
              <ListItemText
                primary="Date"
                secondary={data?.ni_date_created ? formatDate(data.ni_date_created) : 'N/A'}
                primaryTypographyProps={primaryDataStyle}
                secondaryTypographyProps={secondaryDataStyle}
              />
            </ListItem>
            <ListItem className="sidePanelListItem">
              <ListItemText
                primary="WORD COUNT"
                secondary={data?.word_count || 'N/A'}
                primaryTypographyProps={primaryDataStyle}
                secondaryTypographyProps={secondaryDataStyle}
              />
            </ListItem>
            <ListItem className="sidePanelListItem">
              <ListItemText
                primary="PROVIDER"
                secondary={data?.provider?.np_name || 'N/A'}
                primaryTypographyProps={primaryDataStyle}
                secondaryTypographyProps={secondaryDataStyle}
              />
            </ListItem>
          </List>

          <Box>
            <Typography className={styles.sectionTitle}>
              NEWS BODY
            </Typography>
            <div className={styles.newsBody}>
              {data?.ni_content}
            </div>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
};

NewsSidePanel.propTypes = {
  data: PropTypes.object.isRequired,
  setInfoModalData: PropTypes.func,
};

export default NewsSidePanel;
