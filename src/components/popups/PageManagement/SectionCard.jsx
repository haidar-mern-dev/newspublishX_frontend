import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import { CustomCheckbox } from '../../ui';
import styles from './AdvancedActions.module.scss';

const SectionCard = ({ item }) => {
  return (
    <Box className={styles.sectionCard}>
      <CustomCheckbox
        label={item?.label}
        name={item?.label}
        disableRipple
        sx={{ marginLeft: '-4px' }}
      />
      <Typography variant="body2" color={palette.neutral[800]}>
        {item?.title}
      </Typography>
      <Typography variant="small" color={palette.neutral[800]}>
        {item?.subTitle}
      </Typography>
    </Box>
  );
};

SectionCard.propTypes = {
  item: PropTypes.object.isRequired,
};

export default SectionCard;
