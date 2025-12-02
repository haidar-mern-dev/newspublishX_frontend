import 'assets/scss/Form.scss';
import 'assets/scss/SharedTimeline.scss';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { formatDateString } from '../../utils';

dayjs.extend(relativeTime);

const SharedTimelineItem = ({ item }) => {
  const navigate = useNavigate();
  const handleStoryClick = () => {
    if (item.id) {
      navigate(`/story/${item.id}`);
    }
  };

  return (
    <div className="item">
      <div className="time">{formatDateString(item.datetime)}</div>
      <div className="title">{item.title}</div>
      <div className="counts">
        <span>
          Views <small>{item.counts.views}</small>
        </span>
        <span>
          Likes <small>{item.counts.likes}</small>
        </span>
        <span>
          Shares <small>{item.counts.clicks}</small>
        </span>
      </div>
      <div className="link">
        <button 
          onClick={handleStoryClick}
          className="story-link-btn"
          style={{ 
            background: 'none',
            border: 'none',
            color: '#603CFF',
            cursor: 'pointer',
            padding: 0,
            textDecoration: 'underline'
          }}
        >
          [ Story link ]
        </button>
      </div>
    </div>
  );
};

SharedTimelineItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    datetime: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
    counts: PropTypes.shape({
      views: PropTypes.number,
      likes: PropTypes.number,
      clicks: PropTypes.number
    }).isRequired
  }).isRequired
};

export default SharedTimelineItem;
