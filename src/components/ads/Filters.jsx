import React from 'react';
import { Box, Typography } from '@mui/material';
import { X } from 'lucide-react';
import 'assets/scss/Filters.scss';
import PropTypes from 'prop-types';

import * as UiComponents from '../ui';

const Filters = ({ setAdsVisible, selectedItems }) => {
  const [publication, setPublication] = React.useState([]);
  const [page, setPage] = React.useState([]);

  const publicationOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

  const pageOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

  return (
    <>
      <Box
        className=""
        mb={3}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700} letterSpacing="-0.5px">
            Ads Panel
          </Typography>
        </Box>

        <UiComponents.CustomIconButton
          variant="outlined"
          color="secondary"
          size="large"
          onClick={setAdsVisible}
        >
          <X />
        </UiComponents.CustomIconButton>
      </Box>

      <Box className="topPageFilters ads-pannel-editions">
        <Box
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Box mb={4}>
              <UiComponents.CustomSearchBar
                sx={{
                  with: '100%',
                }}
              />
            </Box>

            {selectedItems.length > 0 && (
              <>
                <Box mb={4}>
                  <UiComponents.CustomSelect
                    label=""
                    size="large"
                    placeholder="Select Page"
                    value={page}
                    onChange={(event) => setPage(event.target.value)}
                    options={pageOptions}
                    sx={{
                      with: '100%',
                    }}
                  />
                </Box>
                <Box mb={4}>
                  <UiComponents.CustomSelect
                    label=""
                    size="large"
                    placeholder="Select Publication"
                    value={publication}
                    onChange={(event) => setPublication(event.target.value)}
                    options={publicationOptions}
                    sx={{
                      with: '100%',
                    }}
                  />
                </Box>{' '}
              </>
            )}
          </Box>
        </Box>
        {selectedItems.length > 0 && (
        <Box className="viewsIcons">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
            className={'rightHeadActions'}
          >
            <Box className="viewsIcons" mb={4}>
            
              <UiComponents.CustomButton
                variant="outlined"
                color="primary"
                size="large"
                // onClick={() => showHideDrawer()}
              >
                Remove Ads
              </UiComponents.CustomButton>
            </Box>
          </Box>
        </Box> )}
      </Box>

    </>
  );
};

Filters.propTypes = {
  setAdsVisible: PropTypes.func.isRequired,
  selectedItems: PropTypes.array.isRequired,
};

export default Filters;
