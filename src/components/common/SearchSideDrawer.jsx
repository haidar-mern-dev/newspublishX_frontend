import { AppBar, Box, Container, Typography } from '@mui/material';
import 'assets/scss/MainSideDrawer.scss';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { setInternalStoryLink } from '../../store/actions/storiesActions';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const SearchSideDrawer = ({
  closeClick,
  children,
  additionalParentClass,
  handleTabChange,
  storyItems,
  tabIndex,
  maxWidth = '100%',
}) => {
  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch({ type: 'CLOSE_ALL_DRAWERS' });
    dispatch(setInternalStoryLink(true));
    closeClick();
  };

  return (
    <Container
      sx={{ padding: '0 !important' }}
      maxWidth={maxWidth}
      className={`mainSideDrawer fullScreen fullPageDrawer fullScreen ${additionalParentClass}`}
    >
      <AppBar
        position="static"
        color="primary"
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
      >
        <Box className="storiesBlueStripe">
          <Box flexGrow={1}>
            <Typography
              variant="body2"
              fontWeight={700}
              sx={{ color: palette.background.default }}
            >
              {'www.concardo.com >'}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: palette.background.default }}
            >
              Omain Air Officially Launches Muscat - Manchester Route
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {storyItems?.tabs?.map((tab) => (
              <UiComponents.CustomButton
                key={tab?.id}
                variant={tab?.id === tabIndex ? 'outlined' : 'contained'}
                color="primary"
                size="small"
                sx={{
                  border: `1px solid ${palette.background.default}`,
                  '&:hover': {
                    border: `1px solid ${palette.background.default}`,
                  }                  
                }}
                onClick={() => handleTabChange(tab?.id)}
              >
                {tab?.label}
              </UiComponents.CustomButton>
            ))}
            <UiComponents.CustomIconButton
              onClick={handleClose}
              sx={{
                color: palette.background.default,
                '&:hover': {
                  color: palette.neutral[700],
                },
              }}
            >
              <X />
            </UiComponents.CustomIconButton>
          </Box>
        </Box>
      </AppBar>
      <div className="content story-search-left">{children}</div>
    </Container>
  );
};

SearchSideDrawer.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  closeClick: PropTypes.func,
  children: PropTypes.node,
  additionalParentClass: PropTypes.string,
  handleTabChange: PropTypes.func,
  storyItems: PropTypes.object,
  tabIndex: PropTypes.number,
  maxWidth: PropTypes.string,
};

export default SearchSideDrawer;
