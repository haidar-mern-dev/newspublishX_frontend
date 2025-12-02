import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  ListItemText,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material';
import React from 'react';
import { CustomIconButton } from "../ui";

const ArticleItem = ({ article, index }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Accordion className="articleItem">
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Box display="flex" alignItems="center" flexGrow={1}>
          <Typography variant="h6">#{index + 1}</Typography>
          <Typography variant="body2" sx={{ marginLeft: '10px' }}>
            {article?.id}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="small"
            sx={{ marginLeft: '20px' }}
          >
            {article?.status}
          </Button>
          <Box
            sx={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}
          >
            <CustomIconButton>
              <ChatBubbleOutlineIcon sx={{fontSize: '16px !important'}} />
              <Typography variant="caption" sx={{ marginLeft: '5px' }}>
                {article?.commentsCount}
              </Typography>
            </CustomIconButton>
            <CustomIconButton>
              <InsertDriveFileIcon sx={{fontSize: '16px !important'}} />
              <Typography variant="caption" sx={{ marginLeft: '5px' }}>
                {article?.filesCount}
              </Typography>
            </CustomIconButton>
            <Typography variant="body2" sx={{ marginLeft: '20px' }}>
              Page {article?.page}
            </Typography>
          </Box>
          <Box
            sx={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}
          >
            <CustomIconButton onClick={handleMenuClick}>
              <MoreVertIcon sx={{fontSize: '16px !important'}} />
            </CustomIconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={handleMenuClose}>
                <ListItemText primary="Option 1" />
              </MenuItem>
              <MenuItem onClick={handleMenuClose}>
                <ListItemText primary="Option 2" />
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <Box display="flex" flexDirection="column">
          <Typography variant="h5" gutterBottom>
            {article?.title}
          </Typography>
          <Box
            display="flex"
            flexDirection="row"
            justifyContent="space-between"
          >
            <Box display="flex" flexDirection="column">
              <Typography variant="body2">
                <strong>Publication Name:</strong> {article?.publicationName}
              </Typography>
              <Typography variant="body2">
                <strong>Section Name:</strong> {article?.sectionName}
              </Typography>
            </Box>articlesList copy
            <Box display="flex" flexDirection="column">
              <Typography variant="body2">
                <strong>Assigned To:</strong> {article?.assignedTo}
              </Typography>
              <Typography variant="body2">
                <strong>Assigned By:</strong> {article.assignedBy}
              </Typography>
            </Box>
            <Box display="flex" flexDirection="column">
              <Typography variant="body2">
                <strong>Size:</strong> {article.size}
              </Typography>
            </Box>
            <CustomIconButton>
              <PersonOutlineIcon sx={{fontSize: '16px !important'}} />
            </CustomIconButton>
          </Box>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default ArticleItem;
