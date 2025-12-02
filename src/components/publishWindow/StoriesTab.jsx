
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import { Box, PaginationItem, Typography } from '@mui/material';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import MuiAccordionSummary, {
  accordionSummaryClasses,
} from '@mui/material/AccordionSummary';

import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { Download, EllipsisVertical, Image, Type } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { endPoints } from '../../api/endpoints';
import { postApiCall } from '../../api/methods';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import StatusChangeModal from '../storiesList/StatusChangeModal';
import * as UiComponents from '../ui';
import NoResultFound from './NoResultFound';

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  '&:not(:last-child)': {
    borderBottom: 0,
  },
  '&::before': {
    display: 'none',
  },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={
      <ArrowForwardIosSharpIcon
        sx={{
          fontSize: '0.9rem',
          position: 'absolute',
          left: '-15px',
          top: '16px',
        }}
      />
    }
    {...props}
  />
))(({ theme }) => ({
  backgroundColor: '#fff',
  flexDirection: 'row-reverse',
  alignItems: 'flex-start',
  paddingLeft: '30px',
  borderBottom: `1px solid ${palette.neutral[200]}`,
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]:
    {
      transform: 'rotate(0deg)',
    },
  [`& .${accordionSummaryClasses.content}`]: {
    marginLeft: theme.spacing(1),
  },
  ...theme.applyStyles('dark', {
    backgroundColor: 'rgba(255, 255, 255, .05)',
  }),
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(4),
  backgroundColor: palette.primary[50],
}));

const StoriesTab = () => {
  const [expanded, setExpanded] = React.useState(false);
  const [stories, setStories] = useState([]);
  const [statusChangeOpen, setStatusChangeOpen] = useState(false);
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    per_page: 10
  });
  const [selectedStory, setSelectedStory] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  const fetchStories = async (page = 1) => {
    try {
      const response = await postApiCall(endPoints.stories.listqwe, {
        params: {
          page: page,
          per_page: pagination.per_page || 10,
          filter_id: 0,
        },
      });
      setStories(response.data);
      setPagination(response.pagination);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStories(currentPage);
  }, [currentPage]);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <>
      <Box
        sx={{
          backgroundColor: palette.primary[50],
          padding: '16px',
        }}
      >
        <Stack spacing={2} className="custom-pagination">
          <Pagination
            count={pagination.total_pages || 1}
            page={currentPage}
            onChange={handlePageChange}
            variant="outlined"
            shape="rounded"
            siblingCount={1}
            boundaryCount={1}
            renderItem={(item) => (
              <PaginationItem
                {...item}
                component="button"
                page={item.type === 'page' ? item.page : item.page}
              />
            )}
          />
        </Stack>
      </Box>

      <Box className="publish-story-accordian">
        {stories.length > 0 ? (
          stories?.map((story, index) => (
            <Accordion
              key={story.A_ID}
              expanded={expanded === `panel-${story?.A_ID}`}
              onChange={(event, isExpanded) => {
                if (event.target.closest('.expand-icon')) {
                  handleChange(`panel-${story?.A_ID}`)(event, isExpanded);
                }
              }}
            >
              <AccordionSummary
                aria-controls={`panel-${story?.A_ID}-content`}
                id={`panel-${story?.A_ID}-header`}
                expandIcon={
                  <ArrowForwardIosSharpIcon className="expand-icon" />
                }
              >
                <Box className="publish-text-menu" mb={1}>
                  <Typography variant="body1" fontWeight={700}>
                    {story?.A_ID}
                  </Typography>
                  <UiComponents.CustomMoreIconDropdown
                    options={['View Story', 'Comments', 'Add Images']}
                    onOptionSelect={(option) => {}}
                    icon={EllipsisVertical}
                    className="custom-menu"
                  />
                </Box>
                <Box>
                  <Box className="publish-flex-text">
                    <Box>
                      {story?.status && (
                        <UiComponents.CustomBadge
                          label={story?.status?.STA_NAME}
                          color="primary"
                          variant="outlined"
                          extraStyles={{
                            width: 'auto',
                            fontSize: '12px',
                            lineHeight: '17px',
                          }}
                          onClick={() => {
                            setSelectedStory(story);
                            setStatusChangeOpen(true);
                          }}
                        />
                      )}
                    </Box>

                    <Box gap={2} display={'flex'}>
                      {story?.section && (
                        <Box>
                          <Typography
                            variant="body2"
                            fontWeight={700}
                            sx={{
                              color: palette.neutral[600],
                              letterSpacing: '-0.25px',
                              paddingRight: '5px',
                            }}
                          >
                            {story?.section?.SEC_NAME}
                          </Typography>
                        </Box>
                      )}
                      <Box
                        className="pw-text"
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <Image size={14} color={palette.neutral[500]} />
                        <Typography
                          variant="body2"
                          sx={{
                            color: palette.neutral[800],
                            letterSpacing: '-0.25px',
                            paddingLeft: '3px',
                          }}
                        >
                          {story?.IMAGES ? story?.IMAGES?.length : 0}
                        </Typography>
                      </Box>
                      <Box
                        className="pw-text"
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <Type size={14} color={palette.neutral[500]} />
                        <Typography
                          variant="body2"
                          sx={{
                            color: palette.neutral[800],
                            letterSpacing: '-0.25px',
                            paddingLeft: '3px',
                          }}
                        >
                          {story?.A_NBRWORDS || 0}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </AccordionSummary>

              <AccordionDetails className="publish-story-content">
                {story?.A_TITLE && (
                  <Box mb={4}>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                      }}
                    >
                      Headline
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                        marginTop: '2px',
                      }}
                    >
                      {story?.A_TITLE}
                    </Typography>
                  </Box>
                )}

                {story?.A_SUBTITLE && (
                  <Box mb={4}>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                      }}
                    >
                      Subtitle
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                        marginTop: '2px',
                      }}
                    >
                      {story?.A_SUBTITLE}
                    </Typography>
                  </Box>
                )}

                {story?.A_BYLINE && (
                  <Box mb={4}>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                      }}
                    >
                      ByLine
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                        marginTop: '2px',
                      }}
                    >
                      {story?.A_BYLINE}
                    </Typography>
                  </Box>
                )}

                {story?.A_BODY && (
                  <Box mb={4}>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                      }}
                    >
                      Body
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                        marginTop: '2px',
                      }}
                    >
                      {story?.A_BODY?.length > 100
                        ? `${story?.A_BODY?.substring(0, 100)}...`
                        : story?.A_BODY}
                    </Typography>
                  </Box>
                )}

                {story.IMAGES && story.IMAGES.length > 0 && (
                  <Box mb={4}>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      sx={{
                        color: palette.neutral[900],
                        letterSpacing: '-0.25px',
                      }}
                    >
                      Images ({story.IMAGES.length})
                    </Typography>
                    {story.IMAGES.map((image, imageIndex) => (
                      <Box
                        className="page-libraries-col"
                        key={image.im_files_id}
                      >
                        <Box
                          className="page-image"
                          sx={{
                            minWidth: '80px',
                            maxWidth: '80px',
                            height: '80px',
                          }}
                        >
                          <UiComponents.CustomImage
                            src={
                              image.thumbs_urls?.medium || Images.defaultImage
                            }
                          />
                        </Box>
                        <Box
                          className="page-list-content"
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                          }}
                        >
                          <UiComponents.CustomIconButton
                            color="secondry"
                            className="publish-download-btn"
                          >
                            <Download size={16} />
                          </UiComponents.CustomIconButton>

                          <Typography
                            variant="body2"
                            sx={{
                              color: palette.neutral[600],
                              letterSpacing: '-0.25px',
                            }}
                          >
                            ID
                            <Typography
                              variant="span"
                              fontWeight={600}
                              sx={{
                                paddingLeft: '5px',
                              }}
                            >
                              {image.im_files_id}
                            </Typography>
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}
              </AccordionDetails>
            </Accordion>
          ))
        ) : (
          <NoResultFound />
        )}
      </Box>

      {statusChangeOpen && (
        <StatusChangeModal
          open={statusChangeOpen}
          onClose={() => setStatusChangeOpen(false)}
          selectedStory={selectedStory}
          statusOptions={[]}
        />
      )}
    </>
  );
};

export default StoriesTab;
