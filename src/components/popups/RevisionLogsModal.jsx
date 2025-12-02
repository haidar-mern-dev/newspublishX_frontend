import { Box, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { getStoryRevisionLogs, compareRevisionLogs } from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import { formatRevisionLogs } from '../../utils/storiesMediaUtils/storiesUtils';
import ReusableModal from '../common/ReusableModal';
import TableComponent from '../common/TableComponent';
import CustomButton from '../form/Button';
import { CustomCheckbox } from '../ui';

const RevisionLogsModal = ({ openPopup, closePopup, openedPopup, selectedStoryId, setRevisionCompareData }) => {
  const { handleApiError, showError } = useError();
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedLogs, setSelectedLogs] = useState([]);
  const [logsType, setLogsType] = useState('detailed');


const RevisionLogsColumns = [
    {
      id: 0,
      label: 'Checkbox',
      key: 'checkbox',
      type: 'checkbox',
      render: (item) => (
        item.revision ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CustomCheckbox
              inputProps={{ 'aria-label': `select-row-${item.id}` }}
              sx={{ color: '#2960EC', marginInline: 'auto' }}
              onChange={(e) => handleCheckboxChange(e, item, 2)}
            />
          </Box>
        ) : null
      ),
    },
    { id: 1, label: 'Date & Time', key: 'date_time', type: 'string' },
    { id: 2, label: 'User', key: 'user', type: 'string' },
    { id: 3, label: 'Actions', key: 'actions', type: 'string' },
    { id: 4, label: 'Section', key: 'section', type: 'string' },
    { id: 5, label: 'Words', key: 'words', type: 'string' },
    { id: 6, label: 'Characters', key: 'characters', type: 'string' },
    { id: 7, label: 'Page', key: 'page', type: 'string' },
    { id: 8, label: 'Previous Status', key: 'previous_status', type: 'string' },
    { id: 9, label: 'Status', key: 'status', type: 'string' },
    { id: 10, label: 'Assigned To', key: 'assigned_to', type: 'string' },
    { id: 11, label: 'Description', key: 'description', type: 'string' },
    { id: 12, label: 'Revision', key: 'revision', type: 'string' },
  ];

  const fetchRevisionLogs = async () => {
    setLoading(true);
    const response = await getStoryRevisionLogs({
      story_id: selectedStoryId,
      mode: logsType,
      page: 1,
      per_page: 10,
    }, handleApiError);
    
    if (response?.success) {
      setTableData(formatRevisionLogs(response.data));
    } else {
      setTableData([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (selectedStoryId) {
      fetchRevisionLogs();
    }
  }, [selectedStoryId, logsType]);

  const handleCheckboxChange = (e, item, maxSelected) => {
    if (e.target.checked) {
        if (selectedLogs.length >= maxSelected) {
          showError('You can only select 2 logs');
          return;
        }
      setSelectedLogs([...selectedLogs, item]);
    } else {
      setSelectedLogs(selectedLogs.filter((log) => log.id !== item.id));
    }
  };

  const handleCompareLogs = async (selectedLogs) => {
    const response = await compareRevisionLogs({
      first_revision_id: selectedLogs[0].revision,
      second_revision_id: selectedLogs[1].revision,
    }, handleApiError);
    
    if (response?.success) {
      setRevisionCompareData(response?.data);
      openPopup('revision_compare');
      setSelectedLogs([]);
      closePopup('revision_logs');
    }
  };

  const handleClose = () => {
    closePopup('revision_logs');
    setSelectedLogs([]);
    setRevisionCompareData(null);
  };

  const handleLogsType = () => {
    setLogsType(logsType === 'detailed' ? 'simple' : 'detailed');
    setSelectedLogs([]);
  };

  return (
    <>
      <ReusableModal
        open={openedPopup('revision_logs')}
        handleClose={handleClose}
        title="Revision Logs"
        size={{ maxWidth: '80%' }}
      >
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableComponent
            columns={RevisionLogsColumns}
            data={tableData}
            hasCheckbox={false}
            hasAction={false}
            hasPagination={false}
          />
        )}
        <Box className="modalFooter" sx={{ marginTop: '15px', display: 'flex', justifyContent: 'end' }}>
          
          <Box className="rightButtonsGroup">
            <CustomButton
              variant="outlined"
              className="small-padded-bold-button"
              onClick={() => handleCompareLogs(selectedLogs)}
              disabled={selectedLogs.length !== 2}
            >
              Compare Logs
            </CustomButton>
            <CustomButton
              variant="contained"
              color={'primary'}
              className="small-padded-bold-button"
              onClick={handleLogsType}
            >
              {logsType === 'detailed' ? 'Simple Logs' : 'Detailed Logs'}
            </CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

RevisionLogsModal.propTypes = {
  openPopup: PropTypes.func.isRequired,
  closePopup: PropTypes.func.isRequired,
  openedPopup: PropTypes.func.isRequired,
  selectedStoryId: PropTypes.string.isRequired,
  setRevisionCompareData: PropTypes.func.isRequired,
};

export default RevisionLogsModal;
