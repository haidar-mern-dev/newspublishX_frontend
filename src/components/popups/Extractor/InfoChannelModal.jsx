import { Box, Typography } from '@mui/material';
import ReusableModal from '../../common/ReusableModal';


const InfoChannelModal = ({ open, handleClose }) => {

  return (
    <>
      <ReusableModal open={open} handleClose={handleClose} title="Channel Properties Info">
        <Box className="noBg">
          <Typography variant="body2" component="h4">
            The pages extracted will be have the statuses selected in the Page Statuses list.

            Upon extraction, the status of the pages will be changed to the selected status in Change Status To dropdown.
          </Typography>
        </Box>
      </ReusableModal>
    </>
  );
};

export default InfoChannelModal;
