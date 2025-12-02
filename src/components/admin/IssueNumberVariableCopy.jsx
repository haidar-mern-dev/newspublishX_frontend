import { Box } from '@mui/material';
import { useState } from 'react';
import { toast } from 'sonner';

import palette from '../../theme/palette';
import * as UiComponents from '../ui';


const IssueNumberVariableCopy = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabItems = ['Issue Number Manager Variables'];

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
  const issueNumberVariables = [
    { action: '%pub_name%', publication_id: 'Publication Name' },
    { action: '%pub_info%', publication_id: 'Publication Secondary Name' },
    { action: '%pub_initials%', publication_id: 'Publication Initial' },
    { action: '%issue_date%', publication_id: 'Issue Date e.g. 2015-03-02' },
    { action: '%YY%', publication_id: 'Year of issue date e.g. 2013' },
    { action: '%MM%', publication_id: 'Month of issue date e.g. 09' },
    { action: '%DD%', publication_id: 'Day of issue date e.g. Wed' },
    { action: '%current_Y%', publication_id: 'Current Year e.g. 2013' },
    { action: '%current_M%', publication_id: 'Current Month e.g. Sep' },
    { action: '%current_D%', publication_id: 'Current Day e.g. Wed' },
    { action: '%issue_number%', publication_id: 'Issue Number e.g. 100' },
  ];

  return (
    <Box
      sx={{
        padding: 2,
        maxHeight: '800px',
        overflowY: 'auto',
        /* Hide scrollbar for WebKit browsers (Chrome, Safari) */
        '&::-webkit-scrollbar': { display: 'none' },
        /* Hide scrollbar for Firefox */
        scrollbarWidth: 'none',
      }}
    >
      {/* Tabs */}
      <Box>
        <UiComponents.CustomTab
          tabs={tabItems}
          value={activeTab}
          onChange={setActiveTab}
          maxWidth={{ width: '100%' }}
          showScrollButtons={false}
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 1,
            backgroundColor: 'white',
          }}
        />
        <Box sx={{ maxHeight: 'calc(800px - 40px)', overflowY: 'auto' }}>
          {activeTab === 0 && (
            <Box sx={{ display: 'flex', gap: 8 }}>
              <ul className="table-list">
                <li>
                  <Box
                    className="table-list-col w-200"
                    sx={{ fontWeight: 700 }}
                  >
                    Publication Id
                  </Box>
                  <Box className="table-list-col" sx={{ fontWeight: 700 }}>
                    %pub_id%
                  </Box>
                </li>
                {issueNumberVariables.map((item, index) => (
                  <li key={index}>
                    <Box className="table-list-col w-200">
                      {item.publication_id}
                    </Box>
                    <Box className="table-list-col">
                      <UiComponents.CustomButton
                        sx={copyBtnStyles}
                        variant="text"
                        color="secondary"
                        onClick={() => handleCopy(item.action)}
                      >
                        {item.action}
                      </UiComponents.CustomButton>
                    </Box>
                  </li>
                ))}
              </ul>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default IssueNumberVariableCopy;
