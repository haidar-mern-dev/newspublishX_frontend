import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { endPoints } from '../../../../api/endpoints';
import { getApiCallSafe } from '../../../../api/methods';
import { setDropdownArticleStatusList, setDropdownChannelsList, setDropdownImageStatusList, setDropdownSectionList } from '../../../../store/actions/dropdownActions';
import { formatMaintenanceList } from '../../../../utils/admin/adminUtils';
import ReusableModal from '../../../common/ReusableModal';
import {
  CustomSelect,
} from '../../../ui';
import ConditionalFormFields from './ConditionalFormFields';

const NEW_ACTION_OPTIONS = [
  // 'publish_articles_to_cms',
  // 'count_daily_news_items_per_provider',
  // 'synchronize_ad',
  // 'sphinx_full_indexer',
  // 'sphinx_incremental_indexer',
  // 'process_email_queue',

]

const NeedToWork = [
  
];

const done = [
  'archive_delete_manager',
  'generate_exif_data',
  'count_daily_news_items_per_provider',
  'publish_articles_to_cms',
  'extractor_manager',
  'excel_articles_linking',
  'process_images_with_claro',
]

const AddMaintenanceManagementModal = ({
  isModalOpen,
  setIsModalOpen,
  fetchData,
}) => {
  const [formValues, setFormValues] = useState({
    action: null,
  });
  const dispatch = useDispatch();
  const { channels, sections, articleStatus, imageStatus } = useSelector((state) => state.dropdown.dropdownData);
  const [actionsList, setActionsList] = useState([]);

  const getActions = async () => {
    const response = await getApiCallSafe(endPoints.admin.managementActions);
    if (response.success) {
      const formattedActions = formatMaintenanceList(response.data);
      const updatedFormattedActions = formattedActions.map(action => {
        if (NEW_ACTION_OPTIONS.includes(action.value)) {
          return {
            ...action,
            label: `${action.label} (worked)`
          };
        }
        if (NeedToWork.includes(action.value)) {
          return {
            ...action,
            label: `${action.label} (need to work)`
          };
        }
        if (done.includes(action.value)) {
          return {
            ...action,
            label: `${action.label} (done)`
          };
        }
        return action;
      });
      setActionsList(updatedFormattedActions);
    }
  };

  useEffect(() => {
    getActions();
  }, []);

  const fetchChannels = async () => {
    const res = await getApiCallSafe(endPoints.storiesPrepare.publications);
    if (res.success)
      dispatch(setDropdownChannelsList(res.data));
    else
      toast.error('Something went wrong while fetching channels');
  };
  const fetchSections = async () => {
    const res = await getApiCallSafe(endPoints.storiesPrepare.sections);
    if (res.success)
      dispatch(setDropdownSectionList(res.data));
    else
      toast.error('Something went wrong while fetching sections');
  };

  const fetchArticleStatus = async () => {
    const res = await getApiCallSafe(endPoints.admin.getArticleStatus);
    if (res.success)
      dispatch(setDropdownArticleStatusList(res.data));
    else
      toast.error('Something went wrong while fetching article status');
  };

  const fetchImageStatus = async () => {
    const res = await getApiCallSafe(endPoints.admin.getImageStatusList);
    if (res.success)
      dispatch(setDropdownImageStatusList(res.data));
    else
      toast.error('Something went wrong while fetching article status');
  };

  useEffect(() => {
    if (channels.length === 0) {
      fetchChannels();
    }
    if (sections.length === 0) {
      fetchSections();
    }
    if (articleStatus.length === 0) {
      fetchArticleStatus();
    }
    if (imageStatus.length === 0) {
      fetchImageStatus();
    }
  }, []);


  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title="Add Maintenance Management Modal"
    >
      <Box className="formPad noPad">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box  >
            <Box sx={{ width: '100%' }}>
              <div style={{ display: 'flex' }}>
                <Box sx={{ width: '40%' }}>
                  <span>Add a New Action</span>
                  <CustomSelect
                    isMultiple={false}
                    name="duration"
                    value={formValues.action}
                    onChange={(e) => setFormValues({ ...formValues, action: e.target.value })}
                    options={actionsList}
                  />
                </Box>
              </div>
            </Box>
            <ConditionalFormFields
              selectedAction={formValues.action?.value}
              fetchData={fetchData}
              handleClose={() => setIsModalOpen(false)}
            />
            {
              !formValues.action && (
                <h6>Select an action</h6>
              )
            }

          </Box>
        </Box>
      </Box>
    </ReusableModal>
  );
};

AddMaintenanceManagementModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  fetchData: PropTypes.func,
};

export default AddMaintenanceManagementModal;
