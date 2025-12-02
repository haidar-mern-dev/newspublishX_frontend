import { Box } from '@mui/material';
import { CircleCheckBig } from 'lucide-react';
import PropTypes from 'prop-types';
import * as UiComponents from '../ui';

const TaskAndEventBtn = ({ setAddTaskPopup, setAddEventPopup }) => {
  return (
    <>
      <Box className="btn-holder">
      <UiComponents.CustomButton
        variant="outlined"
        color="primary"
        size="large"
        startIcon={<CircleCheckBig size={16} />}
        onClick={() => setAddTaskPopup(true)}
      >
        Task
      </UiComponents.CustomButton>
      <UiComponents.CustomButton
        variant="contained"
        color="primary"
        size="large"
        onClick={() => setAddEventPopup(true)}
      >
        + Event
      </UiComponents.CustomButton>
      </Box>
    </>
  );
};

TaskAndEventBtn.propTypes = {
  setAddTaskPopup: PropTypes.func.isRequired,
  setAddEventPopup: PropTypes.func.isRequired,
};

export default TaskAndEventBtn;
