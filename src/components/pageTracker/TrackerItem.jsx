import { Box, CircularProgress, Collapse, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import ReusableModal from '../common/ReusableModal';
import { CustomButton, CustomImage, CustomInput } from '../ui';
import Header from './Header';
import PagesList from './PagesList';

const TrackerItem = ({ data, setAIToggle, expandedAll, collapsedAll, onArticleClick }) => {
  const [expanded, setExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isSaving = false;
  
  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  useEffect(() => {
    setExpanded(expandedAll);
  }, [expandedAll]);

  return (
    <Box>
      <Header data={data} toggleExpand={toggleExpand} expanded={expanded} setIsModalOpen={setIsModalOpen} />
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <Grid
          container
          columnSpacing={4}
          sx={{
            p: 4,
            backgroundColor: palette.neutral[50]
          }}
        >
          <Grid item xs={2}>
            <Box>
              <CustomImage
                src={data.printImage}
                alt="Print"
                className="subItemImg"
                style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
                onError={(e) => {
                  e.target.src = Images.defaultImage;
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={10}>
            <PagesList 
              pages={data.pages} 
              setAIToggle={setAIToggle} 
              expandedAll={collapsedAll}
              onArticleClick={onArticleClick}
            />
          </Grid>
        </Grid>
      </Collapse>
      <ReusableModal
        open={isModalOpen}
        bottomPadding={true}
        handleClose={() => setIsModalOpen(false)}
        title="New Article"
      >
        <Box className="formPad noPad">
          <Grid container spacing={2}>
            <Grid item md={12}>
              <CustomInput 
                label="Title"
                type="text"
                name="title"
                placeholder="Enter title"
              />
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              className="formActions"
              sx={{
                position: 'sticky',
                bottom: 0,
                backgroundColor: '#fff',
                padding: '5px 0px 24px 0px',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                width: '100%',
              }}
            >
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={() => { }}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Save'
                )}
              </CustomButton>
            </Box>
          </Box>
        </Box>
      </ReusableModal>
    </Box>
  );
};

TrackerItem.propTypes = {
  data: PropTypes.shape({
    printTitle: PropTypes.string.isRequired,
    printImage: PropTypes.string,
    status: PropTypes.string,
    pages: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        pageID: PropTypes.string,
        status: PropTypes.string,
        title: PropTypes.string,
        publicationName: PropTypes.string,
        sectionName: PropTypes.string,
        assignedTo: PropTypes.string,
        assignedBy: PropTypes.string,
        pageNumber: PropTypes.string,
        size: PropTypes.string,
        images: PropTypes.arrayOf(PropTypes.string),
        jpeg: PropTypes.string,
        thumb: PropTypes.string,
        pdf: PropTypes.string,
        templateFile: PropTypes.string,
        commentCount: PropTypes.number,
        deadline: PropTypes.string,
        issueDate: PropTypes.string,
        articles: PropTypes.array,
      })
    ).isRequired,
  }).isRequired,
  setAIToggle: PropTypes.func.isRequired,
  expandedAll: PropTypes.bool,
  collapsedAll: PropTypes.bool,
  onArticleClick: PropTypes.func,
};

export default TrackerItem;
