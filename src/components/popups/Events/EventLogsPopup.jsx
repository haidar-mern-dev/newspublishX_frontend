import { Box, CircularProgress } from '@mui/material';
import PropTypes from "prop-types";
import { useEffect, useState } from 'react';
import { eventLogs } from '../../../api/stories';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';

const EventLogsPopup = ({ open, handleClose, eventId }) => {
  const columnsEvent = [
    { label: 'Name', key: 'name', type: 'text' },
    { label: 'Action', key: 'action', type: 'text' },
    { label: 'Log Date', key: 'log_date', type: 'text' },
    { label: 'Log Description', key: 'log_description', type: 'text' },
  ];

  const [tableDataArticle, setTableDataArticle] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (open && eventId) {
      fetchEventLogs();
    }
  }, [open, eventId]);

  const fetchEventLogs = async () => {
    setIsLoading(true);
    try {
      const response = await eventLogs({ event_id: eventId });
      const mappedData = response.data?.map((item) => {
        const { user, ...rest } = item;
        return {
          ...rest,
          ...user,
        };
      });
      setTableDataArticle(mappedData || []);
    } catch (error) {
      console.error('Error fetching event logs:', error);
    } finally {
      setIsLoading(false);
    }
  };
  console.log('tableDataArticle', tableDataArticle);
  return (
    <>
      <ReusableModal open={open} handleClose={handleClose} title="Event Logs">
        <Box className="formPad noPad noBg">
          <Box mt={4}>
            {isLoading ? (
              <Box display="flex" justifyContent="center" alignItems="center">
                <CircularProgress />
              </Box>
            ) : (
              <TableComponent
                columns={columnsEvent}
                data={tableDataArticle}
                hasAction={false}
                hasCheckbox={false}
                hasPagination={false}
              />
            )}
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

EventLogsPopup.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
  eventId: PropTypes.string
};

export default EventLogsPopup;
