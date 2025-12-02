import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { formatDate } from '../../utils';
import ReusableModal from '../common/ReusableModal';
import styles from './revisioncompare.module.scss';

function RevisionCompareModal({ data, closePopup, openedPopup }) {
  const handleClose = () => {
    closePopup('revision_compare');
  };

  
  const firstRevision = data?.first_revision || data?.current_revision;
  const secondRevision = data?.second_revision || data?.previous_revision;

  return (
    <ReusableModal
      open={openedPopup('revision_compare')}
      handleClose={handleClose}
      title="Revision Compare"
    >
      <Box className={styles.revisionCompareContainer}>
        <Box className={styles.compareContainer}>
          <Box className={styles.revisionCompareItem}>
            <Typography variant="body1">
              {firstRevision?.RIV_TITLE}
            </Typography>
            <Typography variant="body1">
              {formatDate(firstRevision?.DATE)}
            </Typography>
            <Typography variant="body1">
              {firstRevision?.USER?.name}
            </Typography>
          </Box>
          <Box className={styles.revisionCompareItem}>
            <Typography variant="body1">
              {secondRevision?.RIV_TITLE}
            </Typography>
            <Typography variant="body1">
              {formatDate(secondRevision?.DATE)}
            </Typography>
            <Typography variant="body1">
              {secondRevision?.USER?.name}
            </Typography>
          </Box>
        </Box>
        <Box className={styles.htmlContainer}>
          <Box className={styles.htmlItem}>
            <div dangerouslySetInnerHTML={{ __html: data?.html }} />
          </Box>
        </Box>
      </Box>
    </ReusableModal>
  );
}

RevisionCompareModal.propTypes = {
  data: PropTypes.object.isRequired,
  closePopup: PropTypes.func.isRequired,
  openedPopup: PropTypes.func.isRequired,
};

export default RevisionCompareModal;
