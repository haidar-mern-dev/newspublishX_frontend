import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';

const RelatedStoriesModal = ({ open, handleClose }) => {
  const columns = [
    {
      label: 'Story ID',
      key: 'story_id',
      type: 'text',
    },
    {
      label: 'Story Headline',
      key: 'story_headline',
      type: 'text',
    },
    {
      label: 'NBR Of Words',
      key: 'nbr_of_words',
      type: 'text',
    },
    {
      label: 'Number OF Images',
      key: 'number_of_images',
      type: 'text',
    },
  ];
  const data = [
    {
      story_id: '74080',
      story_headline: 'JM Visiting Austion',
      nbr_of_words: '308',
      number_of_images: '0',
    },
    {
      story_id: '74080',
      story_headline: 'Riyad Salemeh',
      nbr_of_words: '346',
      number_of_images: '2',
    },
    {
      story_id: '74080',
      story_headline: 'Hello Layout',
      nbr_of_words: '303',
      number_of_images: '0',
    },
    {
      story_id: '74080',
      story_headline: 'Riyad Salemeh',
      nbr_of_words: '346',
      number_of_images: '2',
    },
    {
      story_id: '74080',
      story_headline: 'Hello Layout',
      nbr_of_words: '303',
      number_of_images: '0',
    },
  ];
  return (
    <ReusableModal
      title="Related Stories"
      open={open}
      handleClose={handleClose}
    >
      <Box>
        <TableComponent
          hasAction={false}
          columns={columns}
          data={data}
          hasPagination={false}
        />
      </Box>
    </ReusableModal>
  );
};

RelatedStoriesModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default RelatedStoriesModal;
