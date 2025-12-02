import { Box, Card, CardActions, CardContent } from '@mui/material';
import 'assets/scss/PageItem.scss';
import { EllipsisVertical, FileText, Info, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import { CustomImage, CustomTooltip } from '../ui';

import * as UiComponents from '../ui';

const PageItem = ({ page, view, type }) => {

  const navigate = useNavigate();
  return (
    <Card>
      <CardContent>
        <Box
          flexDirection={view === 'list' ? 'row' : 'column'}
          className="internalPageItem"
        >
          <Box className="pageInfoHead" mb={3}>
            <UiComponents.CustomCheckbox
              label={page.type}
              size="medium"
              defaultChecked={false}
              name="checked"
            />

            <Box className="pageLastSide">
              <Box>
                <UiComponents.CustomBadge
                  extraStyles={{
                    border: 'none',
                    borderRadius: '20px',
                    minWidth: '25px',
                    marginRight: '2px',
                    color: palette.neutral[600],
                  }}
                  label={page.pagesCount}
                  color="secondary"
                  variant="outlined"
                />
              </Box>
              <Box>
                <UiComponents.CustomMoreIconDropdown
                  options={['Deadline', 'logs', 'Delete Template', 'Cancel Checkout', 'Paperless Workflow', 'Compare Version', 'set page name', 'Page Tracker', '*dtp_generate_pdf', '*InDesign_Versions', 'copy page to edition', 'add pages after this page']}                  
                  onOptionSelect={(option) => {                    
                    if (option === 'Paperless Workflow') {
                      navigate(PATHS.PAPERLESS_MANAGEMENT);                      
                    }
                  }}
                  icon={EllipsisVertical}
                  className="custom-menu"
                />
              </Box>
            </Box>
          </Box>          

          <Box className="pageImage">
            <CustomImage src={page.image} />
          </Box>
          <Box className="pageInfoMain">
            <Box className="pageInfoFooter">
              <CardActions
                className="bActions"
                sx={{
                  justifyContent: 'space-between',
                }}
              >
                <Box className="bl">
                  <UiComponents.CustomButton
                    color="secondary"
                    size="small"
                    variant="text"
                    className="gray-buttons"
                    startIcon={<MessageSquare size={16} />}
                  >
                    7
                  </UiComponents.CustomButton>
                  <UiComponents.CustomIconButton color="secondary">
                    <CustomImage
                      src={Images.adImage}
                      alt={''}
                      className={'width-18'}
                    ></CustomImage>
                  </UiComponents.CustomIconButton>

                  <UiComponents.CustomIconButton
                    color="secondary"
                    component={'a'}
                    href={`/media_list/${page.id}`}
                  >
                    <CustomTooltip title="Info">
                      <Info size={16} />
                    </CustomTooltip>
                  </UiComponents.CustomIconButton>
                </Box>
                <Box>
                  <UiComponents.CustomIconButton color="secondary">
                    <CustomTooltip title="Notes">
                      <FileText size={16} />
                    </CustomTooltip>
                  </UiComponents.CustomIconButton>
                </Box>
                <Box>
                  <UiComponents.CustomIconButton color="secondary">
                    <CustomImage
                      src={Images.idGraphics}
                      alt={''}
                      className={'radius-4 width-16'}
                    ></CustomImage>
                  </UiComponents.CustomIconButton>
                </Box>
              </CardActions>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PageItem;
