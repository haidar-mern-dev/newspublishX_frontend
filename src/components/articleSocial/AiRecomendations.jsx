import { Box, Typography } from '@mui/material';
import { Copy, PencilLine, Repeat2, X } from 'lucide-react';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import * as UiComponents from '../ui';
import CustomSendInput from '../ui/CustomSendInput/Index';

const AiRecomendations = ({
  setAIToggle
}) => {
  
  
  return (
    <>
      <Box
       
        className=
        "ai-recommedation-pannel side-panel-right open"       
      >
       <Box
            className="filter-top-event"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography
              className="formSectionTitle"
              variant="h5"
              fontWeight={700}
              letterSpacing="-0.5px"
            >
              AI Recommendations
            </Typography>

            <UiComponents.CustomIconButton
              size="large"
              color='secondary'
              onClick={() => setAIToggle(false)}
            >
              <X />
            </UiComponents.CustomIconButton>
          </Box>

          <Box
            className="filter-scroll"
            display="flex"
            flexDirection="column"
            gap={5}
            sx={{
              height: 'calc(100vh - 305px)'
            }}
          >
            <Box>
              <UiComponents.CustomImage
                alt="image"
                src={Images.defaultImage}
                className="img-32"
              ></UiComponents.CustomImage>
              <Typography
                variant="body2"
                sx={{
                  color: palette.neutral[800],
                  letterSpacing: '-0.25px',
                  marginBottom: '15px',
                }}
              >
                Which articles have the most likes? Share your insights with the
                best articles
              </Typography>
              <Box
                className="btn-action-right"
                sx={{
                  textAlign: 'right',
                }}
              >
                <UiComponents.CustomIconButton
                  size="large"
                  color='secondary'
                >
                  <PencilLine />
                </UiComponents.CustomIconButton>
              </Box>
            </Box>

            <Box>
              <UiComponents.CustomImage
                alt="image"
                src={Images.aiImg}
                className="img-32"
              ></UiComponents.CustomImage>
              <Typography
                variant="body2"
                sx={{
                  color: palette.neutral[800],
                  letterSpacing: '-0.25px',
                  marginBottom: '15px',
                }}
              >
                Which articles have the most likes? Share your insights with the
                best articles
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: palette.neutral[800],
                  letterSpacing: '-0.25px',
                  marginBottom: '15px',
                }}
              >
                Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.
              </Typography>
              <Box
              className="btn-action-right"
                sx={{
                  textAlign: 'right',
                }}
              >
                <UiComponents.CustomIconButton
                  size="large"
                  color='secondary'
                >                  
                  <Copy />
                </UiComponents.CustomIconButton>

                <UiComponents.CustomIconButton
                  size="large"
                  color='secondary'
                >
                  <Repeat2 />
                </UiComponents.CustomIconButton>
              </Box>
            </Box>

          </Box>

          <Box
            className="filter-bottom-btn"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >      

            <CustomSendInput label="Your Message" />              
                
          </Box>

      </Box>
      
    </>
  );
};

export default AiRecomendations;
