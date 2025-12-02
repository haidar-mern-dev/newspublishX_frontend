import { useDispatch } from 'react-redux';
import MainSideDrawer from '../../components/common/MainSideDrawer';
import VideoStream from '../PublishWindow/VideoStream';

const VodManager = () => {
  const dispatch = useDispatch();
  const handleClose = () => {
    dispatch({ type: 'CLOSE_ALL_DRAWERS' });
  };

  return (
    <MainSideDrawer title="Vod Manager" closeClick={handleClose}>
        <VideoStream isStory={true} />
    </MainSideDrawer>
  );
};

export default VodManager;
