import { Container, Grid, Box, Typography } from '@mui/material';
import 'assets/scss/Form.scss';
import 'assets/scss/SharedTimeline.scss';
import { useEffect, useState } from 'react';
import Header from 'components/common/Header';
import SharedTimelineItem from 'components/sharedTimeline/SharedTimelineItem';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import AiRecomendations from '../../components/articleSocial/AiRecomendations';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import Images from '../../utils/images';


const SharedTimeline = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [platformData, setPlatformData] = useState([]);
  const [activeButton, setActiveButton] = useState('Facebook');
  const [AIToggle, setAIToggle] = useState(false);


  const fetchData = async () => {
    try {
      const response = await getApiCall(endPoints.socialSharing.sharedTimeline);
      setPlatformData(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  

  useEffect(() => {
    setBreadcrumps([
      { label: 'Social Sharing', to: PATHS.SOCIAL_SHARING },
      { label: 'Shared Timeline', to: PATHS.SHARED_TIMELINE },
    ]);

    fetchData();
  }, []);

  const handleButtonClick = (buttonName) => {
    setActiveButton(buttonName);
  };

  const activePlatformData = platformData.find(platform => platform.platform === activeButton) || { data: [] };

  return (
    <>
      <Header title="Shared Timeline" breadcrumbs={breadcrumbs}>
        <UiComponents.CustomButton
          sx={{
            color: '#603CFF',
          }}
          variant="text"
          size="medium"
          className="ai-btns"
          onClick={() => setAIToggle((prev) => !prev)}
        >
          <UiComponents.CustomImage
            alt="image"
            src={Images.aiImg}
            className="img"
          />
          Use AI
        </UiComponents.CustomButton>
      </Header>
      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <Box display="flex">
          <Box width={'100%'}>
            <Grid
              mb={3}
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <Box
                className="calenderFilterTab"
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <Box
                  className="calenderFilterbtn"
                  sx={{
                    display: 'inline-flex',
                    '& > *': {
                      borderBottom: '1px solid #DCDEE6',
                      borderRadius: '0',
                    },
                  }}
                >
                  <Box>
                    {platformData.map((platform) => (
                      <UiComponents.CustomButton
                        key={platform.platform}
                        variant="text"
                        size="medium"
                        className={activeButton === platform.platform ? 'active' : ''}
                        onClick={() => handleButtonClick(platform.platform)}
                      >
                        {platform.platform}
                        <UiComponents.CustomBadge
                          label={platform.count}
                          variant="text"
                        />
                      </UiComponents.CustomButton>
                    ))}
                  </Box>
                </Box>
              </Box>
          
            </Grid>

            <Grid item xs={12} className="smallWhitePad">
              {activePlatformData.data.map((dateGroup) => (
                <div key={dateGroup.date} className="date-group">
                  <Typography variant="h4">{dateGroup.date}</Typography>
                  {dateGroup.articles.map((article) => (
                    <SharedTimelineItem 
                      key={`${article.A_ID}-${article.share_time}`} 
                      item={{
                        id: article.A_ID,
                        title: article.A_TITLE,
                        datetime: article.share_time,
                        link: `#/article/${article.A_ID}`,
                        counts: {
                          views: 0,
                          likes: 0,
                          clicks: article.share_count
                        }
                      }} 
                    />
                  ))}
                </div>
              ))}
            </Grid>
          </Box>

          {AIToggle && (
            <Box className="ai-right-box">
              <AiRecomendations setAIToggle={setAIToggle} />
            </Box>
          )}
        </Box>
      </Container>
    </>
  );
};

export default SharedTimeline;
