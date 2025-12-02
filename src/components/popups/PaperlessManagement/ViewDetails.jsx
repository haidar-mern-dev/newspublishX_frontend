import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import { CustomButton, CustomHtmlEditor, CustomTab } from '../../ui';

const ViewDetails = ({ open, handleClose }) => {
  const [tabValue, setTabValue] = useState(0);
  const tabs = ['Text Amendments', 'Compare', 'Information'];
  const content = `
<h2>
  Hi there,
</h2>
`;

  const columns = [
    {
      label: 'Date Created',
      key: 'date_created',
      type: 'text',
    },
    {
      label: 'User',
      key: 'user',
      type: 'text',
    },
  ];
  const data = [
    {
      date_created: '24-10-2024 12:57:51',
      user: 'Hamza Jamal',
    },
    {
      date_created: '24-10-2024 12:57:51',
      user: 'Original Text',
    },
  ];
  const informationList = [
    {
      label: 'Story ID',
      value: '',
    },
    {
      label: 'Story Headline',
      value: '',
    },
    {
      label: 'Story Status',
      value: 'For Publishing',
    },
    {
      label: 'Last Edited',
      value: 'On',
    },
    {
      label: 'Fetch Type',
      value: 'Undefined',
    },
    {
      label: 'Reserved By',
      value: '',
    },
  ];
  return (
    <ReusableModal title="View Details" open={open} handleClose={handleClose}>
      <Box sx={{ width: '100%' }}>
        <CustomTab
          tabs={tabs}
          variant="fullWidth"
          value={tabValue}
          onChange={setTabValue}
          maxWidth="100%"
        />
      </Box>
      {tabValue === 0 && (
        <>
          <CustomHtmlEditor content={content} />
          <Box
            sx={{ display: 'flex', justifyContent: 'flex-end', gap: 3, mt: 8 }}
          >
            <CustomButton variant="outlined">Close</CustomButton>
            <CustomButton>Save</CustomButton>
          </Box>
        </>
      )}
      {tabValue === 1 && (
        <>
          <TableComponent columns={columns} data={data} hasAction={false} />
          <Box
            sx={{ display: 'flex', justifyContent: 'flex-end', gap: 3, mt: 8 }}
          >
            <CustomButton variant="outlined">Back</CustomButton>
            <CustomButton>Compare</CustomButton>
          </Box>
        </>
      )}
      {tabValue === 2 && (
        <>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {informationList.map((item) => (
              <Box key={item.id} sx={{ display: 'flex', gap: 3 }}>
                <Box sx={{ width: '118px' }}>
                  <Typography variant="body2" fontWeight={600}>
                    {item.label}
                  </Typography>
                </Box>
                <Box sx={{ width: 'calc(100% - 118px)' }}>
                  <Typography variant="body2">{item.value}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
          <Box
            sx={{ display: 'flex', justifyContent: 'flex-end', gap: 3, mt: 8 }}
          >
            <CustomButton variant="outlined">Go Back</CustomButton>
            <CustomButton>Save</CustomButton>
          </Box>
        </>
      )}
    </ReusableModal>
  );
};

ViewDetails.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default ViewDetails;
