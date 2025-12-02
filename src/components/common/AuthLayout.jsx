import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import React from 'react';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import * as UiComponents from '../ui';

const AuthLayout = ({ children }) => {
  return (
    <React.Fragment>
      <Box className="loginMain">
        <Box className="login">
          <Box className="login-wrap">
            <Box className="login-left">
              <Typography
                variant="h4"
                sx={{
                  fontSize: '66px',
                  lineHeight: '90px',
                  color: palette.background.default,
                }}
              >
                Entire{' '}
                <Typography
                  sx={{
                    fontSize: '66px',
                    lineHeight: '90px',
                    display: 'inline-block',
                  }}
                  fontWeight={800}
                >
                  lifecycle
                </Typography>{' '}
                of publishing
              </Typography>
              <UiComponents.CustomImage
                src={Images.loginIllustration}
                alt="login"
                width="100%"
                height="100%"
                className="login-illustration"
              />
            </Box>
            <Box className="login-right">{children}</Box>
          </Box>
        </Box>
      </Box>
    </React.Fragment>
  );
};

AuthLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthLayout;
