import { MoreVert as MoreVertIcon } from '@mui/icons-material';
import {
  Badge,
  Box,
  Typography,
} from '@mui/material';
import 'assets/scss/pageTracker/Header.scss';
import {
  ChevronDown,
  ChevronRight,
  FileText,
  Image,
  MessageSquare,
  UserRound,
} from 'lucide-react';
import PropTypes from 'prop-types';
import React from 'react';
import { CustomBadge } from '../ui';
import * as UiComponents from '../ui';

const PageCardHeader = ({
  page,
  toggleExpand,
  expanded,
  anchorEl,
  handleMenuOpen,
  handleMenuClose,
  setAIToggle,
  handleArticleClick,
  
}) => {
  let data = {};

  const [publication, setPublication] = React.useState([]);
    const options = [
      {
        value: 'No Flags', label: 'No Flags',
      },
      {
        value: 'No Flags2', label: 'No Flags',
      },
      
    ];

  return (
    <Box className="trackerItemHeader trackerItemSubHeader">
      <Box display={'flex'} alignItems={'center'} className="header-left">
        <Box className="buttonsGroup">
          <Box className="trackers-arrow">
          <UiComponents.CustomIconButton onClick={toggleExpand} size="large" color='secondary' >
            {expanded ? <ChevronDown /> : <ChevronRight />}
         
          </UiComponents.CustomIconButton>
          </Box>
          <Typography variant="subtitle2" className="pageNumber">
            #{page.id}
          </Typography>
          <Typography variant="body1" className="pageID pointer" onClick={() => handleArticleClick()}>
            {page.pageID}
          </Typography>
          <CustomBadge
            label={`${data?.status}`}
            color="primary"
            size="medium"
            className="track-badges"
          />
          <Badge color="primary" className="badge">
            <MessageSquare size={16} />
            <Typography
              variant='body2'
              className='labels-texts-subs'               
            >7</Typography>
          </Badge>
          <Badge color="primary" className="badge">
            <Image size={16} />
            <Typography
              variant='body2'
              className='labels-texts-subs'                             
            >2</Typography>
          </Badge>
          <Badge color="primary" className="badge">
            <FileText size={16} />
            <Typography
              variant='body2'
              className='labels-texts-subs'                             
            >
            {page.pageNumber}
            </Typography>            
          </Badge>
        </Box>
      </Box>
      <Box className="header-right">
        <Box className="buttonsGroup">
          <UiComponents.CustomSelect
            size="small"
            label=""
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={options}
            minWidth={104}
          />
          <Badge color="primary" className="badge">
            <UserRound size={18} />
          </Badge>  

          <UiComponents.CustomMoreIconDropdown
            options={['Option 1', 'Option 2']}
            onOptionSelect={(option) => {}}
            icon={MoreVertIcon}
            size='medium'
            className="custom-menu mr-0"            
          />                

        </Box>
      </Box>
    </Box>
  );
};

PageCardHeader.propTypes = {
  page: PropTypes.object.isRequired,
  toggleExpand: PropTypes.func.isRequired,
  expanded: PropTypes.bool.isRequired,
  anchorEl: PropTypes.object,
  handleMenuOpen: PropTypes.func,
  handleMenuClose: PropTypes.func,
  setAIToggle: PropTypes.func.isRequired,
};

export default PageCardHeader;
