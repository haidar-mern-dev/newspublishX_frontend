import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import PageCard from './PageCard';

const PagesList = ({ pages, setAIToggle, expandedAll, onArticleClick }) => {
  return (
    <Box>
      {pages?.map((page) => (
        <PageCard 
          key={page.id} 
          page={page} 
          setAIToggle={setAIToggle} 
          expandedAll={expandedAll}
          onArticleClick={onArticleClick}
        />
      ))}
    </Box>
  );
};

PagesList.propTypes = {
  pages: PropTypes.array.isRequired,
  setAIToggle: PropTypes.func.isRequired,
  expandedAll: PropTypes.bool.isRequired,
  onArticleClick: PropTypes.func,
};

export default PagesList;
