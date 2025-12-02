import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import React from 'react';
import { toast } from 'sonner';
import palette from '../../../theme/palette';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const DocumentationModal = ({ show, handleClose }) => {
  const [activeTab, setActiveTab] = React.useState(0);
  const tabItems = ['Components', 'Routing', 'Commons'];

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const copyBtnStyles = {
    padding: 0,
    backgroundColor: palette.background.default,
    color: palette.neutral[700],
    '&:hover': {
      backgroundColor: palette.background.default,
      color: palette.neutral[700],
    },
  };
  const globalSettingsList = [
    { label: 'Widget Main Container', selector: '.container' },
    { label: 'Widget Title', selector: '.widget-title' },
    { label: 'Widget Description', selector: '.widget-desc' },
    { label: 'Widget Item Section', selector: '.widget-item-section' },
    { label: 'Widget Item Headline', selector: '.widget-item-headline' },
    { label: 'Widget Item Extra', selector: '.widget-item-extra' },
    { label: 'Widget Item Author', selector: '.widget-item-author' },
    { label: 'Widget Call to Action Button', selector: '.widget-cta-button' },
    { label: 'Widget Layout', selector: '.widget-layout' },
    { label: 'Breaking News', selector: '.breaking-news' },
    { label: 'Article Headline', selector: 'h1' },
    { label: 'Article Subtitle', selector: 'h2' },
    { label: 'Article Author', selector: 'h3' },
    { label: 'Article Body', selector: '.article' },
    { label: 'Live Blog Section', selector: '.live-blog-section' },
    {
      label: 'Live Blog Section: Featured',
      selector: '.live-blog-section-type-featured',
    },
    { label: 'Live Blog Section Date', selector: '.live-blog-section-date' },
  ];

  return (
    <ReusableModal
      title="Documentation"
      open={show}
      handleClose={handleClose}
      size={{ maxWidth: '1020px !important' }}
    >
      <Box
        sx={{
          maxHeight: '60vh',
          overflowY: 'auto',
          paddingBottom: '20px',
          /* Hide scrollbar for WebKit browsers (Chrome, Safari) */
          '&::-webkit-scrollbar': { display: 'none' },
          /* Hide scrollbar for Firefox */
          scrollbarWidth: 'none',
          /* Ensure smooth scrolling */
          msOverflowStyle: 'none',
        }}
      >
        <Box>
          <UiComponents.CustomTab
            tabs={tabItems}
            value={activeTab}
            onChange={setActiveTab}
            maxWidth={{ width: '100%' }}
            showScrollButtons={false}
          />
          {activeTab === 0 && (
            <Box sx={{ display: 'flex', gap: 8 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <Typography variant="body2">
                  Each component has in its context a <strong>data</strong>{' '}
                  property that contains all its related data. Components that
                  expect an array have <strong>data.items</strong> which
                  contains the objects of the items to display. Components with
                  a single item have <strong>data.item</strong>.
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  Helpers
                </Typography>
                <Typography variant="body2">
                  Using fallback image (added from General Settings):{' '}
                  <span>@error="setFallbackImageSrc"</span>{' '}
                  <span>{'<img @error="setFallbackImageSrc" src="...">'}</span>{' '}
                  <br />
                  <span>{`Set "active" class for menu items: :class="{active: isActiveUrl(item.link.path)}"`}</span>
                </Typography>
                <ul className="table-list">
                  <li>
                    <Box
                      className="table-list-col w-200"
                      sx={{ fontWeight: 700 }}
                    >
                      Variable
                    </Box>
                    <Box className="table-list-col" sx={{ fontWeight: 700 }}>
                      Replaced with
                    </Box>
                  </li>
                  <li>
                    <Box className="table-list-col w-200">
                      <UiComponents.CustomButton
                        sx={copyBtnStyles}
                        variant="text"
                        color="secondary"
                        onClick={() => handleCopy('%section_id%')}
                      >
                        %logo_url%
                      </UiComponents.CustomButton>{' '}
                    </Box>
                    <Box className="table-list-col">
                      The URL of the logo added from General Settings
                    </Box>
                  </li>
                </ul>
              </Box>
              <ul className="table-list">
                <li>
                  <Box
                    className="table-list-col w-200"
                    sx={{ fontWeight: 700 }}
                  >
                    Global Settings Item
                  </Box>
                  <Box className="table-list-col" sx={{ fontWeight: 700 }}>
                    Selector
                  </Box>
                </li>
                {globalSettingsList.map((item, index) => (
                  <li key={index}>
                    <Box className="table-list-col w-200">{item.label}</Box>
                    <Box className="table-list-col">
                      <UiComponents.CustomButton
                        sx={copyBtnStyles}
                        variant="text"
                        color="secondary"
                        onClick={() => handleCopy(item.selector)}
                      >
                        {item.selector}
                      </UiComponents.CustomButton>
                    </Box>
                  </li>
                ))}
              </ul>
            </Box>
          )}
          {activeTab === 1 && (
            <ul className="table-list">
              <li>
                <Box className="table-list-col w-200" sx={{ fontWeight: 700 }}>
                  Variable
                </Box>
                <Box className="table-list-col" sx={{ fontWeight: 700 }}>
                  Replaced with
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%section_id%')}
                  >
                    %section_id%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The ID of the section in context
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%section_name%')}
                  >
                    %section_name%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The name of the section in context
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%article_id%')}
                  >
                    %article_id%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The ID of the article in context
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%article_name%')}
                  >
                    %article_name%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The name of the article in context
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%page_meta_keywords%')}
                  >
                    %page_meta_keywords%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The meta keywords of the page, set in page properties
                </Box>
              </li>
            </ul>
          )}
          {activeTab === 2 && (
            <ul className="table-list">
              <li>
                <Box className="table-list-col w-200" sx={{ fontWeight: 700 }}>
                  Variable
                </Box>
                <Box className="table-list-col" sx={{ fontWeight: 700 }}>
                  Replaced with
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%title%')}
                  >
                    %title%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The main title of the website, set in Global Settings
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%section%')}
                  >
                    %section%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The main title of the current page (section name, article
                  title, etc)
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%page_title%')}
                  >
                    %page_title%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The title of the page, set in page properties
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%page_meta_title%')}
                  >
                    %page_meta_title%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The meta title of the page, set in page properties
                </Box>
              </li>
              <li>
                <Box className="table-list-col w-200">
                  <UiComponents.CustomButton
                    sx={{
                      padding: 0,
                      backgroundColor: palette.background.default,
                      color: palette.neutral[700],
                      '&:hover': {
                        backgroundColor: palette.background.default,
                        color: palette.neutral[700],
                      },
                    }}
                    variant="text"
                    color="secondary"
                    onClick={() => handleCopy('%page_meta_keywords%')}
                  >
                    %page_meta_keywords%
                  </UiComponents.CustomButton>{' '}
                </Box>
                <Box className="table-list-col">
                  The meta keywords of the page, set in page properties
                </Box>
              </li>
            </ul>
          )}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
        <UiComponents.CustomButton
          variant="outlined"
          color="primary"
          onClick={() => handleClose()}
        >
          Close
        </UiComponents.CustomButton>
      </Box>
    </ReusableModal>
  );
};

DocumentationModal.propTypes = {
  show: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default DocumentationModal;
