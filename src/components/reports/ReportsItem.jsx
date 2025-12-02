import { Box, Typography } from '@mui/material';
import 'assets/scss/PageItem.scss';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import palette from '../../theme/palette';
import {
  REPORTS_COMPLETED,
  REPORTS_ORANGE_WORDS,
  REPORTS_UI_COMPLETED_SECTIONS,
} from '../../utils/constants/ReportsConstants';

const ReportsItem = ({ report }) => {

const reportCompleted = () => {
  return report?.path && REPORTS_COMPLETED.includes(report.path);
}

const reportsUICompleted = () => {
  return report?.path && REPORTS_UI_COMPLETED_SECTIONS.includes(report.path);
}

const isPhaseII = () => {
  return report?.title && REPORTS_ORANGE_WORDS.includes(report.title);
}

const getReportColor = () => {
  if (reportCompleted()) {
    return palette.success[600];
  }
  if (reportsUICompleted()) {
    return palette.primary[600];
  }
  return palette.neutral[900];
}

  return (
    <Box className="author-card-col">
      <Box className="author-card">
        <Box className="author-card-top">
          {report?.path ? (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Link
                style={{
                  fontWeight: 700,
                  letterSpacing: '-0.25px',
                  textDecoration: 'none',
                  color: getReportColor(report),
                  wordBreak: 'break-word',
                }}
                to={report?.path}
                sx={{ letterSpacing: '-0.25px' }}
              >
                {report?.title}
              </Link>
              {isPhaseII() && (
                <Box
                  sx={{
                    bgcolor: 'orange',
                    width: 8,
                    height: 8,
                    marginLeft: '8px',
                    borderRadius: '50%',
                  }}
                />
              )}
            </Box>
          ) : (
            <Typography
              variant="body1"
              fontWeight={700}
              sx={{
                letterSpacing: '-0.25px',
                wordBreak: 'break-all',
              }}
            >
              {report?.title}
            </Typography>
          )}
        </Box>
        <Box className="author-card-bottom">
          <Typography
            variant="body2"
            sx={{ letterSpacing: '-0.25px', wordBreak: 'break-word' }}
          >
            {report?.description}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

ReportsItem.propTypes = {
  reportSectionsRows: PropTypes.array.isRequired,
  report: PropTypes.object.isRequired,
};

export default ReportsItem;
