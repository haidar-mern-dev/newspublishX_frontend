import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { toast } from 'sonner';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const ParamsAndVariableCopy = ({ parametersData, variablesData }) => {
  const [activeTab, setActiveTab] = useState(0);
  const tabItems = ['PARAMTERS', 'ALLOWED MESSAGE VARIABLES'];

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
                    Description
                  </Box>
                  <Box className="table-list-col" sx={{ fontWeight: 700 }}>
                    Action
                  </Box>
                </li>
                {parametersData.map((item, index) => (
                  <li key={index}>
                    <Box className="table-list-col w-200">
                      {item.description}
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
          {activeTab === 1 && (
            <Box sx={{ display: 'flex', gap: 8 }}>
              <ul className="table-list">
                <li>
                  <Box
                    className="table-list-col w-200"
                    sx={{ fontWeight: 700 }}
                  >
                    Description
                  </Box>
                  <Box className="table-list-col" sx={{ fontWeight: 700 }}>
                    Variable
                  </Box>
                </li>
                {variablesData.map((item, index) => (
                  <li key={index}>
                    <Box className="table-list-col w-200">
                      {item.description}
                    </Box>
                    <Box className="table-list-col">
                      <UiComponents.CustomButton
                        sx={copyBtnStyles}
                        variant="text"
                        color="secondary"
                        onClick={() => handleCopy(item.variable)}
                      >
                        {item.variable}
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

ParamsAndVariableCopy.propTypes = {
  handleClose: PropTypes.func.isRequired,
  parametersData: PropTypes.array.isRequired,
  variablesData: PropTypes.array.isRequired,
};

export default ParamsAndVariableCopy;
