import { Box, Grid, Typography } from '@mui/material';
import { ArrowDown } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import ReusableModal from '../../common/ReusableModal';
import { CustomGraph } from '../../ui';

const SeoAnalysisModal = ({ open, seoClose, loading, seoAnalysis }) => (
  <ReusableModal open={open} handleClose={seoClose} title="SEO Analysis">
    {loading ? (
      <>Loading</>
    ) : (
      <>
        <Box mb={8}>
          <Box mb={8} textAlign="center">
            <CustomGraph
              rotate={
                seoAnalysis?.indicator?.score -
                seoAnalysis?.indicator?.total_score
              }
              value={seoAnalysis?.indicator?.score}
              status={
                seoAnalysis?.indicator?.status
                  ? seoAnalysis.indicator.status.toLowerCase()
                  : ''
              }
            />
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '28px' }}>
            {seoAnalysis?.highlights?.map((highlight, index) => (
              <Box
                key={highlight.title + index}
                sx={{
                  width: 'calc(33.33% - 20px)',
                  textAlign: 'center',
                  borderRadius: '4px',
                  padding: '12px 20px',
                  backgroundColor: palette.primary[50],
                }}
              >
                <Typography
                  variant="body1"
                  fontWeight={700}
                  sx={{
                    color: palette.variables.greyishBlue,
                    marginBottom: '12px',
                  }}
                >
                  {highlight.title.replace(/_/g, ' ')}
                </Typography>
                <Typography
                  variant="h5"
                  fontWeight={700}
                  sx={{
                    color: palette.error[500],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <span className="mr-10">{highlight.value}</span>{' '}
                  <ArrowDown size={16} />
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight={400}
                  sx={{ color: palette.variables.greyishBlue }}
                >
                  {highlight.description.replace(/_/g, ' ')}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
        <Box>
          <Grid
            className="seo-info-row"
            sx={{ display: 'flex', flexWrap: 'wrap' }}
          >
            {seoAnalysis?.points?.map((point) => (
              <>
                <Grid sx={{ width: '35%', padding: '12px' }}>
                  <Box>
                    <Typography
                      variant="body1"
                      fontWeight={700}
                      sx={{ color: palette.variables.greyishBlue }}
                    >
                      {point.title.replace(/_/g, ' ')}:
                    </Typography>
                  </Box>
                </Grid>
                <Grid
                  sx={{
                    width: '15%',
                    padding: '12px 20px 12px 12px',
                    textAlign: 'right',
                  }}
                >
                  <Box>
                    <Typography
                      variant="body1"
                      fontWeight={700}
                      sx={{
                        color: palette.variables.darkPurple,
                        textTransform: 'uppercase',
                      }}
                    >
                      {point.value}
                    </Typography>
                  </Box>
                </Grid>
              </>
            ))}
          </Grid>
        </Box>
      </>
    )}
  </ReusableModal>
);

SeoAnalysisModal.propTypes = {
  open: PropTypes.bool.isRequired,
  seoClose: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  seoAnalysis: PropTypes.object.isRequired,
};

export default SeoAnalysisModal; 