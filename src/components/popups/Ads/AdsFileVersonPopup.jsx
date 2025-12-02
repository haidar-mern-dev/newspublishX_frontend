import { Box, Typography } from '@mui/material';
import { useState } from 'react';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';

const AdsFileVersonPopup = ({ open, handleClose }) => {
  const columnsArticle = [
    { label: 'User Name', key: 'user_name', type: 'text' },
    { label: 'Date', key: 'date', type: 'text' },
    { label: 'Versions', key: 'versions', type: 'text' },
    { label: 'Action', key: 'action', type: 'text' },
  ];

  const tableDataInitialArticle = [
    {
      user_name: 'Karine ysf',
      date: '2024-08-14 09:50:22',
      versions: '1.0.02',
      action: 'Dummy',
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
        title="Ad File Versions"
      >
        <Box className="noBg">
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

export default AdsFileVersonPopup;
