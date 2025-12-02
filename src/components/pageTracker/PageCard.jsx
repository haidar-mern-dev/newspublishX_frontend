import { Avatar, Box, Collapse, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import PageCardHeader from './PageCardHeader';

const PageCard = ({ page, setAIToggle, expandedAll, onArticleClick }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  const handleArticleClick = () => {
    const firstArticle = page.articles?.[0]?.[0];
    if (firstArticle && onArticleClick) {
      onArticleClick(firstArticle, page);
    } else {
      setAIToggle(true);
    }
  };

  useEffect(() => {
    setExpanded(expandedAll);
  }, [expandedAll]);

  return (
    <Box className="pageCard">
      <PageCardHeader
        page={page}
        toggleExpand={toggleExpand}
        expanded={expanded}
        handleMenuClose={handleMenuClose}
        anchorEl={anchorEl}
        handleMenuOpen={handleMenuOpen}
        setAIToggle={setAIToggle}
        handleArticleClick={handleArticleClick}
      />
      <Collapse in={expanded} timeout="auto" unmountOnExit className="">
        <Box className="trackerItemUbBody">
          <Box className="pageTitle">
            <Typography 
              className="pointer" 
              variant="h6" 
              onClick={handleArticleClick}
              sx={{
                cursor: 'pointer',
                '&:hover': {
                  color: 'primary.main',
                  textDecoration: 'underline',
                },
              }}
            >
              {page.title}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" className="pageImages">
            {page.images.map((image, index) => (
              <Avatar
                key={index}
                variant="square"
                src={image}
                className="pageImage"
                onClick={handleArticleClick}
                sx={{
                  cursor: 'pointer',
                  '&:hover': {
                    opacity: 0.8,
                  },
                }}
              />
            ))}
          </Box>

          <Box className="pageDetails">
            <Typography variant="body2">
              Publication Name: <strong>{page.publicationName}</strong>
            </Typography>
            <Typography variant="body2">
              Section Name: <strong>{page.sectionName}</strong>
            </Typography>
            <Typography variant="body2">
              Assigned To: <strong>{page.assignedTo}</strong>
            </Typography>
            <Typography variant="body2">
              Assigned By: <strong>{page.assignedBy}</strong>
            </Typography>
            <Typography variant="body2">
              Page: <strong>{page.pageNumber}</strong>
            </Typography>
            <Typography variant="body2">
              Size: <strong>{page.size}</strong>
            </Typography>
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
};

PageCard.propTypes = {
  page: PropTypes.object.isRequired,
  setAIToggle: PropTypes.func.isRequired,
  expandedAll: PropTypes.bool.isRequired,
  onArticleClick: PropTypes.func,
};

export default PageCard;
