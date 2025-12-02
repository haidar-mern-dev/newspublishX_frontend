import { Box, Card, CardContent, Grid, Typography, CircularProgress } from '@mui/material';
import 'assets/scss/PageItem.scss';
import { Info } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState, useCallback } from 'react';
import { getPageLibrariesData, getTemplatesData } from '../../../api/templates';
import palette from '../../../theme/palette';
import { 
  normalizeData, 
  buildApiPayload, 
  isTemplatesCategory, 
  getContentTypeLabel, 
  getSingularContentTypeLabel 
} from '../../../utils/print/printUtils';
import NoDataFound from '../../common/NoDataFound';
import { CustomImage } from '../../ui';
import * as UiComponents from '../../ui';
import AssignTemplatePopup from './AssignTemplatePopup';

const TemplatesItem = ({ setTemplateInfoToggle, filters, resetFilters }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    if (!filters?.category) return;
    
    setLoading(true);
    const payload = buildApiPayload(filters);
    
    try {
      const isTemplate = isTemplatesCategory(filters);
      const response = isTemplate 
        ? await getTemplatesData(payload)
        : await getPageLibrariesData(payload);
        
      if (response?.success && response?.data) {
        const normalizedData = normalizeData(response.data, isTemplate);
        setData(normalizedData);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);


  const [assignTemplatePopup, setAssignTemplatePopup] = useState(false);
  
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Grid className={`${data.length > 0 ? 'add-items-grid' : ''}`}>
        {data.length > 0 ? (
          data.map((template) => (
            <Grid key={template.id} className="pagesItems gridPages">
              <Card>
                <CardContent>
                  <Box
                    className="internalPageItem"
                    sx={{ flexDirection: 'column' }}
                  >
                    <Box
                      className="pageInfoHead"
                      mb={3}
                      display="block !important"
                    >
                      <Typography
                        variant="body2"
                        mb={2}
                        sx={{
                          letterSpacing: '-0.25px',
                          color: palette.neutral[600],
                          display: 'block',
                        }}
                      >
                        {template.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        className="page-texts"
                        sx={{
                          letterSpacing: '-0.25px',
                          color: palette.neutral[800],
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        Page:
                        <Typography
                          variant="span"
                          sx={{
                            color: palette.neutral[900],
                            fontWeight: '700',
                            paddingLeft: '7px',
                          }}
                        >
                          {template.pages}
                        </Typography>
                      </Typography>

                      {template.description ? (
                        <Typography
                          variant="caption"
                          sx={{
                            color: palette.neutral[500],
                            display: 'block',
                            mt: 1,
                          }}
                        >
                          {template.description}
                        </Typography>
                      ): (
                        <Typography
                          variant="caption"
                          sx={{
                            color: palette.neutral[500],
                            display: 'block',
                            mt: 1,
                          }}
                        >
                          N/A
                        </Typography>
                      )}
                    </Box>

                    <Box
                      className="pageImage"
                      sx={{
                        cursor: 'pointer',
                      }}
                    >
                      <CustomImage
                        src={template.image}
                        onClick={() => setTemplateInfoToggle((prev) => !prev)}
                      />
                    </Box>

                    <Box className="pageInfoMain">
                      <Box className="pageInfoFooter" sx={{ display: 'flex' }}>
                        <UiComponents.CustomButton
                          variant="outlined"
                          color="primary"
                          size="medium"
                          fullWidth
                          onClick={() => setAssignTemplatePopup(true)}
                        >
                          Assign {getSingularContentTypeLabel(filters)}
                        </UiComponents.CustomButton>

                        <Box className="temp-info-btn">
                          <UiComponents.CustomIconButton
                            size="large"
                            color="secondary"
                            onClick={() => setTemplateInfoToggle((prev) => !prev)}
                          >
                            <Info />
                          </UiComponents.CustomIconButton>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Box>
                      <NoDataFound
              title={`No ${getContentTypeLabel(filters)} Found`}
              description={`There are no ${getContentTypeLabel(filters).toLowerCase()} matching your current filters. Try changing your search criteria or adding new content.`}
              showButton={true}
              onButtonClick={resetFilters}
              customStyles={{ width: '100%', minHeight: '300px' }}
            />
          </Box>
        )}
      </Grid>

      {assignTemplatePopup && (
        <AssignTemplatePopup
          open={assignTemplatePopup}
          handleClose={() => setAssignTemplatePopup(false)}
        />
      )}
    </>
  );
};

TemplatesItem.propTypes = {
  setTemplateInfoToggle: PropTypes.func.isRequired,
  filters: PropTypes.object.isRequired,
  resetFilters: PropTypes.func.isRequired,
};

export default TemplatesItem;
