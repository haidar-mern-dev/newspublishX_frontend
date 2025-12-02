import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import { CustomCheckbox } from '../../ui';
import styles from './AdvancedActions.module.scss';

const MergedSectionCard = ({ mergedCards }) => {
  return (
    <Box
      className={styles.sectionCard}
      sx={{
        gridColumn: `span ${mergedCards.length}`,
        backgroundColor: palette.neutral[50],
        flexDirection: 'row !important',
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      {mergedCards.map((item, index) => (
        <Box key={index} sx={{ width: '100%' }}>
          {index === 0 ? (
            <CustomCheckbox
              label={item?.label}
              name={item?.label}
              disableRipple
              sx={{ marginLeft: '-10px' }}
            />
          ) : (
            <Typography
              sx={{ width: '100%', padding: '8px 0' }}
              variant="body2"
            >
              {item?.label}
            </Typography>
          )}
          <Typography variant="body2" color={palette.neutral[800]}>
            {item?.title}
          </Typography>
          <Typography variant="small" color={palette.neutral[800]}>
            {item?.subTitle}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

MergedSectionCard.propTypes = {
  mergedCards: PropTypes.array.isRequired,
};

export default MergedSectionCard;
