import { Box, ButtonGroup } from '@mui/material';
import 'assets/scss/Filters.scss';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PropTypes from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const TrackerFilter = ({
  setExpanded,
  formData,
  setFormData,
}) => {
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);

  const publicationsList =
    dropdownData?.channels?.map((channel) => ({
      value: channel.PUB_ID,
      label: channel.PUB_NAME,
    })) || [];

  const pageNumberList =
    dropdownData?.pageNumbers?.map((page) => ({
      value: page.value,
      label: page.title,
    })) || [];

  useEffect(() => {
    if (dropdownData.channels?.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);

  return (
    <>
      <Box className="topPageFilters pageTrackerFilter" mb={4}>
        <Box
          className="innerSearch"
          sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}
        >
          <Box className={'leftHeadActions'}>
            <Box>
              <UiComponents.CustomSelect
                size="large"
                label=""
                value={formData.channel_id}
                onChange={(event) =>
                  setFormData({ ...formData, channel_id: event.target.value })
                }
                options={publicationsList}
                fullWidth
              />
            </Box>

            <Box>
              <UiComponents.CustomDatePicker
                label=""
                placeholder="Select Date"
                size="large"
                value={formData.issue_date}
                onChange={(event) => setFormData({ ...formData, issue_date: event.target.value })}
                fullWidth
              />
            </Box>

            <Box
              sx={{
                width: '88px !important',
              }}
            >
              <ButtonGroup
                className="ar-np"
                sx={{
                  backgroundColor: palette.background.default,
                  border: `1px solid ${palette.neutral[200]}`,
                  borderRadius: '4px',
                  padding: '3px',
                  gap: 2,
                }}
              >
                <UiComponents.CustomIconButton size="large" color="secondary">
                  <ChevronLeft />
                </UiComponents.CustomIconButton>
                <UiComponents.CustomIconButton color="secondary" size="large">
                  <ChevronRight />
                </UiComponents.CustomIconButton>
              </ButtonGroup>
            </Box>

            <Box
              sx={{
                width: '120px !important',
              }}
            >
              <UiComponents.CustomSelect
                label=""
                size="large"
                value={formData.page_number}
                onChange={(event) =>
                  setFormData({ ...formData, page_number: event.target.value })
                }
                options={pageNumberList}
                fullWidth
              />
            </Box>
          </Box>
        </Box>
        <Box className="viewsIcons">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
            className={'rightHeadActions'}
          >
            <Box className="viewsIcons">
              <UiComponents.CustomButton
                variant="outlined"
                onClick={() => {
                  setExpanded(true);
                }}
              >
                Expand All
              </UiComponents.CustomButton>
            </Box>
            <Box className="viewsIcons">
              <UiComponents.CustomButton
                variant="outlined"
                onClick={() => {
                  setExpanded(false);
                }}
              >
                Collapse All
              </UiComponents.CustomButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

TrackerFilter.propTypes = {
  setExpanded: PropTypes.func.isRequired,
  formData: PropTypes.object.isRequired,
  setFormData: PropTypes.func.isRequired,
};

export default TrackerFilter;
