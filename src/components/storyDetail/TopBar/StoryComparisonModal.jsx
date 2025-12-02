import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { getSimilarData } from '../../../api/stories';
import { COMPARISON_OPTIONS } from '../../../utils/constants/StoriesConstants';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import { CustomSelect } from '../../ui';



const COLUMNS = [
  {
    key: 'A_ID',
    label: 'Story ID',
    render: (item) => item.A_ID,
  },
  {
    key: 'A_TITLE',
    label: 'Title',
    render: (item) => item.A_TITLE?.value || 'No title',
  },
  {
    key: 'A_SUBTITLE',
    label: 'Subtitle',
    render: (item) => item.A_SUBTITLE?.value || 'No subtitle',
  },
  {
    key: 'A_BYLINE',
    label: 'Byline',
    render: (item) => item.A_BYLINE?.value || 'No byline',
  },
  {
    key: 'A_BODY',
    label: 'Body',
    render: (item) => (
      <Typography 
        variant="body2" 
        sx={{ 
          maxWidth: '200px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}
      >
        {item.A_BODY?.value || 'No body content'}
      </Typography>
    ),
  },
  {
    key: 'average_similarity',
    label: 'Average Similarity',
    render: (item) => `${(item.average_similarity * 100).toFixed(1)}%`,
  },
];

function StoryComparisonModal({ closePopup, openedPopup, storyId }) {
  const [selectedOption, setSelectedOption] = useState(COMPARISON_OPTIONS[0]);
  const [similarData, setSimilarData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleClose = () => closePopup('story_comparison');

  const fetchSimilarData = async (option) => {
    setLoading(true);
    try {
      const response = await getSimilarData({
        story_id: storyId,
        type: option.value,
      });
      setSimilarData(response.data || []);
    } catch (error) {
      console.error('Error fetching similar data:', error);
      setSimilarData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
    fetchSimilarData(event.target.value);
  };

  useEffect(() => {
    if (openedPopup('story_comparison') && storyId) {
      fetchSimilarData(selectedOption);
    }
  }, [storyId, openedPopup]);

  return (
    <ReusableModal
      open={openedPopup('story_comparison')}
      handleClose={handleClose}
      title="Story Comparison"
      maxWidth="lg"
    >
      <Box>
        <Box sx={{ mb: 3 }}>
          <CustomSelect
            options={COMPARISON_OPTIONS}
            value={selectedOption}
            onChange={handleOptionChange}
            label="Comparison Type"
          />
        </Box>

        {loading ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography>Loading similar stories...</Typography>
          </Box>
        ) : similarData.length > 0 ? (
          <TableComponent
            columns={COLUMNS}
            data={similarData}
            hasCheckbox={false}
            hasAction={false}
            hasPagination={false}
          />
        ) : (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography color="text.secondary">
              No similar stories found.
            </Typography>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
}

StoryComparisonModal.propTypes = {
  closePopup: PropTypes.func.isRequired,
  openedPopup: PropTypes.func.isRequired,
  storyId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export default StoryComparisonModal;