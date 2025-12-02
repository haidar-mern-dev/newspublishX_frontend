import { Box, Typography } from '@mui/material';
import ReusableModal from '../../common/ReusableModal';

const PdfInfo = ({ open, setOpen }) => {
  return (
    <>
      <ReusableModal size={650} open={open} handleClose={() => setOpen(false)} title="Channel Properties Info">
        <Box className="noBg">
          <Typography variant="body2" component="h4">
            <Typography variant="" component="h4">
              PDF files extractor manager variables
            </Typography>
            <br />
            %pub_id% - Publication Id
            <br />
            %pub_name% - Publication Name
            <br />
            %pub_info% - Publication Secondary Name
            <br />
            %pub_initial% - Publication Initial
            <br />
            %sec_id% - Section Id
            <br />
            %sec_name% - Section Name
            <br />
            %sec_info% - Section Secondary Name
            <br />
            %sec_initial% - Section Initial
            <br />
            %file_name% - File Name
            <br />
            %issue_date% - Issue Date
            <br />
            %p% - Page Number
            <br />
            %P% - Page Number 3 digits e.g. 001
            <br />
            %page_name% - Page Name
            <br />
            %y% - Year of issue date e.g. 2013
            <br />
            %Y% - Year of issue date e.g. 14
            <br />
            %m% - Month of issue date e.g. 09
            <br />
            %M% - Month of issue date e.g. Sep
            <br />
            %d% - Day of issue date e.g. 11
            <br />
            %D% - Day of issue date e.g. Wed
            <br />
            %n% - Month of issue date without leading zeros e.g. 3
            <br />
            %j% - Day of issue date without leading zeros e.g. 9
            <br />
            %np_backup_folder% - Path Of NewsPress Backup Folder
            <br />
            %np_space_folder% - Path Of NewsPress NPSpace Folder
            <br />
            %current_Y% - Current Year e.g. 2013
            <br />
            %current_y% - Current Year e.g. 13
            <br />
            %current_M% - Current Month e.g. Sep
            <br />
            %current_m% - Current Month e.g. 09
            <br />
            %current_D% - Current Day e.g. Wed
            <br />
            %current_d% - Current Day e.g. 11
            <br />
            %current_j% - Current Day without leading zeros e.g. 9
            <br />
            %current_n% - Current Month without leading zeros e.g. 3
            <br />
            %page_status_id% - Page Status Id
            <br />
            %page_status_name% - Page Status Name
            <br />
            %page_status_info% - Page Status Secondary Name
            <br />
            %page_dimension% - Page Dimension
            <br />
            %compression_level% - PDF Compression Level
          </Typography>
        </Box>
      </ReusableModal>
    </>
  );
};

export default PdfInfo;