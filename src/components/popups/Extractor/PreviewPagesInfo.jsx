import { Box, Typography } from '@mui/material';
import ReusableModal from '../../common/ReusableModal';

const PreviewPagesInfo = ({ open, setOpen }) => {
  return (
    <>
      <ReusableModal size={650} open={open} handleClose={() => setOpen(false)} title="Preview Pages Info">
        <Box className="noBg">
          <Typography variant="body2" component="h4">
            <Typography variant="" component="h4">
              JPEG files extractor manager variables
            </Typography>
            <br />
            %pub_id%<br />
            Publication Id<br />
            %pub_name%<br />
            Publication Name<br />
            %pub_info%<br />
            Publication Secondary Name<br />
            %pub_initial%<br />
            Publication Initial<br />
            %sec_id%<br />
            Section Id<br />
            %sec_name%<br />
            Section Name<br />
            %sec_info%<br />
            Section Secondary Name<br />
            %sec_initial%<br />
            Section Initial<br />
            %file_name%<br />
            File Name<br />
            %article_id%<br />
            Article Id<br />
            %issue_date%<br />
            Issue Date<br />
            %p%<br />
            Page Number<br />
            %P%<br />
            Page Number 3 digits e.g. 001<br />
            %page_name%<br />
            Page Name<br />
            %y%<br />
            Year of issue date e.g. 2013<br />
            %Y%<br />
            Year of issue date e.g. 14<br />
            %m%<br />
            Month of issue date e.g. 09<br />
            %M%<br />
            Month of issue date e.g. Sep<br />
            %d%<br />
            Day of issue date e.g. 11<br />
            %D%<br />
            Day of issue date e.g. Wed<br />
            %n%<br />
            Month of issue date without leading zeros e.g. 3<br />
            %j%<br />
            Day of issue date without leading zeros e.g. 9<br />
            %image_size%<br />
            Image Extraction Size e.g 50 or 200 or 1024...<br />
            %image_id%<br />
            Image Id<br />
            %image_title%<br />
            Image Original Name<br />
            %np_backup_folder%<br />
            Path Of NewsPress Backup Folder<br />
            %np_space_folder%<br />
            Path Of NewsPress NPSpace Folder<br />
            %current_Y%<br />
            Current Year e.g. 2013<br />
            %current_y%<br />
            Current Year e.g. 13<br />
            %current_M%<br />
            Current Month e.g. Sep<br />
            %current_m%<br />
            Current Month e.g. 09<br />
            %current_D%<br />
            Current Day e.g. Wed<br />
            %current_d%<br />
            Current Day e.g. 11<br />
            %current_j%<br />
            Current Day without leading zeros e.g. 9<br />
            %current_n%<br />
            Current Month without leading zeros e.g. 3<br />
            %article_status_id%<br />
            Article Status Id<br />
            %article_status_name%<br />
            Article Status Name<br />
            %article_status_info%<br />
            Article Status Secondary Name<br />
            %image_status_id%<br />
            Image Status Id<br />
            %image_status_name%<br />
            Image Status Name<br />
            %image_status_info%<br />
            Article Status Secondary Name<br />
            %issue_number%<br />
            Issue Number<br />
            %user_id%<br />
            User Id<br />
            %user_name%<br />
            User Name<br />
          </Typography>
        </Box>
      </ReusableModal>
    </>
  );
};

export default PreviewPagesInfo;