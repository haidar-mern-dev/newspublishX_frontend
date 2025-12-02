import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { endPoints } from '../../../../api/endpoints';
import { getApiCallSafe } from '../../../../api/methods';
import {
  setDropdownAdStatusList,
  setDropdownChannelsList,
  setDropdownTaskStatusList,
  setUserList,
  setDropdownImageStatusList,
  setDropdownPageStatusList,
  setDropdownUserGroupList,
  setDropdownNewsStatusList,
  setDropdownArticleStatusList,
  setDropdownCategoriesStatusList,
} from '../../../../store/actions/dropdownActions';
import ReusableModal from '../../../common/ReusableModal';
import { CustomSelect } from '../../../ui';
import ConditionalFormFields from './ConditionalFormFields';
import { newsPresRulesOptions } from './type';

const AddModal = ({ isModalOpen, setIsModalOpen, fetchData }) => {
  const [formValues, setFormValues] = useState({
    newsPressRules: null,
  });

  const dispatch = useDispatch();

  const {
    channels,
    pageStatus,
    adStatus,
    taskStatus,
    newsStatus,
    articleStatus,
    categoriesStatus,
    imageStatus,
    users,
    userGroup,
  } = useSelector((state) => state.dropdown.dropdownData);

  const dropdownDataMap = [
    {
      data: channels,
      endpoint: endPoints.storiesPrepare.publications,
      dispatchFunction: setDropdownChannelsList,
    },
    {
      data: adStatus,
      endpoint: endPoints.admin.getAdStatusList,
      dispatchFunction: setDropdownAdStatusList,
    },
    {
      data: taskStatus,
      endpoint: endPoints.admin.getTaskStatusList,
      dispatchFunction: setDropdownTaskStatusList,
    },
    {
      data: users,
      endpoint: endPoints.stories.getUserList,
      dispatchFunction: setUserList,
    },
    {
      data: imageStatus,
      endpoint: endPoints.admin.getImageStatusList,
      dispatchFunction: setDropdownImageStatusList,
    },
    {
      data: pageStatus,
      endpoint: endPoints.admin.pageStatus,
      dispatchFunction: setDropdownPageStatusList,
    },
    {
      data: newsStatus,
      endpoint: endPoints.admin.getNewsStatusList,
      dispatchFunction: setDropdownNewsStatusList,
    },
    {
      data: articleStatus,
      endpoint: endPoints.admin.getArticleStatus,
      dispatchFunction: setDropdownArticleStatusList,
    },
    {
      data: userGroup,
      endpoint: endPoints.admin.getGroupManagement,
      dispatchFunction: setDropdownUserGroupList,
    },
    {
      data: categoriesStatus,
      endpoint: endPoints.admin.getStoryCategoriesList,
      dispatchFunction: setDropdownCategoriesStatusList,
    },
  ];

  useEffect(() => {
    const fetchDropdownData = async () => {
      for (const { data, endpoint, dispatchFunction } of dropdownDataMap) {
        if (!data || data.length === 0) {
          const res = await getApiCallSafe(endpoint);
          if (res?.success) {
            dispatch(dispatchFunction(res?.data));
          }
        }
      }
    };

    fetchDropdownData();
  }, []);

  const handleClose = () => {
    setIsModalOpen(false);
    setFormValues({ newsPressRules: null });
  }

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={handleClose}
      title="Add News Press Rules"
    >
      <form>
        <Box className="formPad noPad">
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box>
              <Box sx={{ width: '100%' }}>
                <CustomSelect
                  isMultiple={false}
                  required={false}
                  name="newsPressRules"
                  label="News Press Rules"
                  value={formValues.newsPressRules}
                  onChange={(e) =>
                    setFormValues({
                      ...formValues,
                      newsPressRules: e.target.value,
                    })
                  }
                  options={newsPresRulesOptions}
                />
              </Box>
              <ConditionalFormFields
                selectedRule={formValues.newsPressRules?.value}
                fetchData={fetchData}
                handleClose={handleClose}
              />
            </Box>
          </Box>
        </Box>
      </form>
    </ReusableModal>
  );
};

AddModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  fetchData: PropTypes.func,
};

export default AddModal;
