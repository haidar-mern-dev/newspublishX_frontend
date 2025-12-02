import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import Breadcrumb from '../common/Breadcrumbs';
import * as UiComponents from '../ui';

const StoriesListHeader = ({ showTopbar, subheader, onCreateStory }) => {
  const { t } = useTranslation('common');

  if (!showTopbar) return null;

  return (
    <Box id="headerHeight">
      <Box className="media-top-head">
        <Box
          className="subheaderLeftTop"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '36px',
          }}
        >
          <Box>
            <Box className="filtersTree">
              <Breadcrumb
                breadcrumpsData={subheader?.breadcrumbs}
                linking={false}
              />
            </Box>
          </Box>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
            onClick={onCreateStory}
          >
            {t('create_article', { defaultValue: 'Create Article' })}
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </Box>
  );
};

StoriesListHeader.propTypes = {
  showTopbar: PropTypes.bool.isRequired,
  subheader: PropTypes.object,
  onCreateStory: PropTypes.func.isRequired,
};

export default StoriesListHeader;
