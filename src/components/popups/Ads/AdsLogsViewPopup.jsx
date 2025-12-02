import { Box, Typography } from '@mui/material';
import { useState } from 'react';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';

const AdsLogsViewPopup = ({ open, handleClose }) => {
  const columnsArticle = [
    { label: 'Date', key: 'date', type: 'text' },
    { label: 'User', key: 'user', type: 'text' },
    { label: 'Ad Title', key: 'ad_title', type: 'text' },
    { label: 'Action', key: 'action', type: 'text' },
    { label: 'Agency', key: 'agency', type: 'text' },
    { label: 'Status', key: 'status', type: 'text' },
    { label: 'Description', key: 'description', type: 'text' },
  ];

  const tableDataInitialArticle = [
    {
      date: '2024-08-14 09:50:22',
      user: 'Karine ysf',
      ad_title: 'ad test2',
      action: 'create_ad',
      agency: 'New',
      status: 'SAJEEB',
      description: '2023-12-08',
    },
    {
      date: '2024-08-14 09:50:22',
      user: 'Karine ysf',
      ad_title: 'ad test2',
      action: 'create_ad',
      agency: 'New',
      status: 'SAJEEB',
      description: '2023-12-08',
    },
  ];

  const [tableDataArticle, setTableDataArticle] = useState(
    tableDataInitialArticle
  );

  return (
    <>
      <ReusableModal
        open={open}
        handleClose={handleClose}
        title="Ads Logs View"
        size={{maxWidth: '1000px'}}        
      >
        <Box className="noBg">
          <Typography variant="body2" mb={3}
            sx={{
              display: 'flex',
              alignItems: 'center'
            }}
          >
            Found <Typography fontWeight={700} sx={{padding: '0 3px'}}>2</Typography> Logs
          </Typography>

          <TableComponent
            columns={columnsArticle}
            data={tableDataArticle}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={false}
            // selectedItems={selectedItems}
          />
        </Box>
      </ReusableModal>
    </>
  );
};

export default AdsLogsViewPopup;
