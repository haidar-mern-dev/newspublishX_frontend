import { Box, Typography } from '@mui/material';
import { GripVertical, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import * as UiComponents from '../ui';
import styles from './ReorderArticles.module.scss';

const ArticleItem = ({
  article,
  handleDeleteStory,
  widgetIndex,
  isHandle = true,
  isActions = false,
  hoveredStory,
}) => {
  return (
    <div className="draggableItem">
      <Box
        sx={{ paddingLeft: isHandle ? '36px' : '0px', position: 'relative' }}
      >
        {isHandle && (
          <UiComponents.CustomIconButton
            color="secondary"
            sx={{ position: 'absolute', left: '0px', top: '0px' }}
          >
            <GripVertical />
          </UiComponents.CustomIconButton>
        )}
        <Typography variant="h6" component="h4">
          {article.A_ID}
        </Typography>
        <Typography variant="body1" component="h4">
          {article.A_ISSUEDATE}
        </Typography>
      </Box>
      {isActions && hoveredStory === article.A_ID && (
        <Box
          sx={{
            position: 'absolute',
            right: 4,
            top: 4,
            display: 'flex',
            gap: 2,
          }}
        >
          <UiComponents.CustomIconButton
            color="secondary"
            onClick={() => handleDeleteStory(widgetIndex, article.A_ID)}
          >
            <Trash2 />
          </UiComponents.CustomIconButton>
        </Box>
      )}
    </div>
  );
};

ArticleItem.propTypes = {
  article: PropTypes.object.isRequired,
  isHandle: PropTypes.bool,
  handleDeleteStory: PropTypes.func,
  widgetIndex: PropTypes.number,
  isActions: PropTypes.bool,
};

export default ArticleItem;
