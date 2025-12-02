import { Box, Typography, Grid } from '@mui/material';
import { PencilLine } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../api/endpoints';
import { postApiCall } from '../../api/methods';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';

const ArticleSocialCard = ({ article, fetchData }) => {
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [note, setNote] = useState(article?.a_social_sharing_note || '');

  const getArticleNote = async (article, note) => {
    try {
      const response = await postApiCall(
        endPoints.socialSharing.getArticleNote,
        {
          story_id: article.A_ID,
          social_sharing_note: note,
        }
      );
      if (response.success) {
        fetchData();
        toast.success('Note saved successfully');
      }
    } catch (error) {
      console.log(error);
      toast.error('Error saving note');
    } finally {
      setNote('');
    }
  };

  const handleSaveNote = async () => {
    setNoteModalOpen(false);
    getArticleNote(article, note);
  };

  const handleCloseNoteModal = () => {
    setNoteModalOpen(false);
    setNote(article?.a_social_sharing_note || '');
  };

  return (
    <>
      <Box className="article-card-bg" mb={4}>
        <Box className="article-card-top">
          <Typography
            variant="body2"
            mb={4}
            sx={{
              letterSpacing: '-0.25px',
              color: palette.neutral[600],
              fontSize: '14px',
            }}
          >
            Layoutnews.com | International | {article.A_ID}
          </Typography>
          <Typography
            variant="body"
            fontWeight={700}
            mb={2}
            sx={{
              letterSpacing: '-0.25px',
              display: 'block',
              color: palette.neutral[900],
            }}
          >
            {article.A_TITLE || 'No Title Available'}
          </Typography>
          <Typography
            variant="body2"
            fontWeight={600}
            mb={4}
            sx={{
              letterSpacing: '-0.25px',
              color: palette.neutral[600],
            }}
          >
            Published: {new Date(article.A_ISSUEDATE).toLocaleDateString()}
          </Typography>

          <Box mb={4}>
            <Grid container spacing={4}>
              <Grid item className="">
                <Box className="article-width-img">
                  <UiComponents.CustomImage
                    alt="image"
                    src={Images.defaultImage}
                    className="img"
                  ></UiComponents.CustomImage>
                </Box>
              </Grid>
              <Grid item className="">
                <Box className="article-width-img">
                  <UiComponents.CustomImage
                    alt="image"
                    src={Images.defaultImage}
                    className="img"
                  ></UiComponents.CustomImage>
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <UiComponents.CustomButton
              variant="text"
              color="secondary"
              size="small"
              className="gap-lr0"
              onClick={() => setNoteModalOpen(true)}
            >
              <PencilLine size={16} />
            </UiComponents.CustomButton>
            <Typography
              variant="body2"
              sx={{
                letterSpacing: '-0.25px',
                color: palette.neutral[800],
              }}
            >
              <Typography variant="span" fontWeight={600}>
                Note:
              </Typography>{' '}
              {article?.a_social_sharing_note}
            </Typography>
          </Box>
        </Box>

        <Box
          className="article-card-bottom"
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Typography fontWeight={600} variant="body2">
            Share Via:
          </Typography>

          <Box className="art-social-cols">
            <UiComponents.CustomButton
              variant="text"
              color="secondary"
              size="small"
              className="social-btns"
            >
              <UiComponents.CustomImage
                alt="image"
                src={Images.faceBookImg}
                className="img"
              ></UiComponents.CustomImage>
            </UiComponents.CustomButton>
            <Typography variant="body">{article.platforms.Facebook}</Typography>
          </Box>

          <Box className="art-social-cols">
            <UiComponents.CustomButton
              variant="text"
              color="secondary"
              size="small"
              className="social-btns"
            >
              <UiComponents.CustomImage
                alt="image"
                src={Images.whatsappImg}
                className="img"
              ></UiComponents.CustomImage>
            </UiComponents.CustomButton>
            <Typography variant="body">{article.platforms.WhatsApp}</Typography>
          </Box>

          <Box className="art-social-cols">
            <UiComponents.CustomButton
              variant="text"
              color="secondary"
              size="small"
              className="social-btns"
            >
              <UiComponents.CustomImage
                alt="image"
                src={Images.emailImg}
                className="img"
              ></UiComponents.CustomImage>
            </UiComponents.CustomButton>
            <Typography variant="body">{article.platforms.Email}</Typography>
          </Box>

          <Box className="art-social-cols">
            <UiComponents.CustomButton
              variant="text"
              color="secondary"
              size="small"
              className="social-btns"
            >
              <UiComponents.CustomImage
                alt="image"
                src={Images.telegramImg}
                className="img"
              ></UiComponents.CustomImage>
            </UiComponents.CustomButton>
            <Typography variant="body">{article.platforms.Telegram}</Typography>
          </Box>

          <Box className="art-social-cols">
            <UiComponents.CustomButton
              variant="text"
              color="secondary"
              size="small"
              className="social-btns"
            >
              <UiComponents.CustomImage
                alt="image"
                src={Images.xImg}
                className="img"
              ></UiComponents.CustomImage>
            </UiComponents.CustomButton>
            <Typography variant="body">{article.platforms.Google}</Typography>
          </Box>

          <Box className="art-social-cols">
            <UiComponents.CustomButton
              variant="text"
              color="secondary"
              size="small"
              className="social-btns"
            >
              <UiComponents.CustomImage
                alt="image"
                src={Images.inImg}
                className="img"
              ></UiComponents.CustomImage>
            </UiComponents.CustomButton>
            <Typography variant="body">{article.platforms.LinkedIn}</Typography>
          </Box>
        </Box>
      </Box>
      <ReusableModal
        open={noteModalOpen}
        handleClose={handleCloseNoteModal}
        title="Article Note"
        content={<Typography>Article Note</Typography>}
      >
        <Box>
          <UiComponents.CustomInput
            multiline
            rows={4}
            fullWidth
            value={note}
            onChange={(e) => setNote(e.target.value)}
            sx={{ mb: 2 }}
            placeholder="Enter Note"
          />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            onClick={handleSaveNote}
          >
            Save
          </UiComponents.CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

ArticleSocialCard.propTypes = {
  article: PropTypes.object.isRequired,
  fetchData: PropTypes.func.isRequired,
};

export default ArticleSocialCard;
