import { Box, InputAdornment, List, ListItem, Typography } from '@mui/material';
import { Search } from 'lucide-react';
import PropTypes from 'prop-types';
import React from 'react';
import palette from '../../../theme/palette';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const LinkArticlePopup = ({ open, handleClose }) => {
  return (
    <ReusableModal title="External Links" open={open} handleClose={handleClose}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <React.Fragment>
          <UiComponents.CustomInput
            className="noBottomMargin"
            placeholder="Search"
            variant="outlined"
            size="large"
            sx={{ mr: 2 }}
            startAdornment={
              <InputAdornment position="start">
                <Search size={20} />
              </InputAdornment>
            }
          />
          <List sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <ListItem
              disablePadding
              sx={{
                backgroundColor: palette.primary[50],
                border: `1px solid ${palette.neutral[200]}`,
                borderRadius: 1,
                padding: '16px 12px',
              }}
            >
              <Box sx={{ display: 'flex', gap: 3 }}>
                <UiComponents.CustomCheckbox />
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    variant="body1"
                    color={palette.variables.greyishBlue}
                    fontWeight={700}
                  >
                    Article Name
                  </Typography>
                  <Typography
                    variant="body1"
                    color={palette.variables.greyishBlue}
                  >
                    2022-05-05 06:54
                  </Typography>
                </Box>
              </Box>
            </ListItem>
            <ListItem
              disablePadding
              sx={{
                backgroundColor: palette.primary[50],
                border: `1px solid ${palette.neutral[200]}`,
                borderRadius: 1,
                padding: '16px 12px',
              }}
            >
              <Box sx={{ display: 'flex', gap: 3 }}>
                <UiComponents.CustomCheckbox />
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    variant="body1"
                    color={palette.variables.greyishBlue}
                    fontWeight={700}
                  >
                    Article Name
                  </Typography>
                  <Typography
                    variant="body1"
                    color={palette.variables.greyishBlue}
                  >
                    2022-05-05 06:54
                  </Typography>
                </Box>
              </Box>
            </ListItem>
          </List>
        </React.Fragment>
        <Box sx={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
          <UiComponents.CustomButton
            variant="outlined"
            size="large"
            onClick={handleClose}
          >
            Close
          </UiComponents.CustomButton>
          <UiComponents.CustomButton variant="contained" size="large">
            Save
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

LinkArticlePopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default LinkArticlePopup;
