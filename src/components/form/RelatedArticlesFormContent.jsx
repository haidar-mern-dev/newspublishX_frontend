import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import CustomButton from './Button';

const RelatedArticlesFormContent = ({ onClose, articles }) => {
  return (
    <Box>
      {Array.isArray(articles) &&
        articles.map((article, index) => (
          <Box className="articleItem" key={index}>
            <Typography variant="body1">{article.name}</Typography>
            <Typography variant="body2">{article.date}</Typography>
          </Box>
        ))}

      <Box display="flex" justifyContent="flex-end" mt={2}>
        <CustomButton onClick={onClose} variant="contained">
          Save
        </CustomButton>
      </Box>
    </Box>
  );
};

RelatedArticlesFormContent.propTypes = {
  onClose: PropTypes.func.isRequired,
  articles: PropTypes.array.isRequired,
};

export default RelatedArticlesFormContent;
