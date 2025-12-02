import {
  Avatar,
  Box,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
} from '@mui/material';
import {
  ArrowLeft,
  ChevronRight,
  FileText,
  Image,
  Newspaper,
  ShoppingBag,
} from 'lucide-react';
import PropTypes from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { CustomIconButton } from 'components/ui';
import * as UiComponents from 'components/ui';
import { endPoints } from '../../../../api/endpoints';
import { getApiCall, postApiCall } from '../../../../api/methods';
import { resetAllFilters } from '../../../../store/actions/filtersActions';
import { refreshFilters } from '../../../../store/actions/listActions';
import {
  setFilterContent,
  setFilterContentError,
  setEditManageStoriesFilters,
  fetchStoriesFiltersThunk,
} from '../../../../store/actions/storiesMediaActions';
import palette from '../../../../theme/palette';
import ReusableModal from "../../../common/ReusableModal";
import AddNewContent from '../AddNewContent';
import AddNewNewsBasket from '../AddNewNewsBasket';
import DragDropFilterContent from '../DragDropFilterContent';
import styles from './styles.module.scss';

const StoriesFilterModal = ({ closePopup }) => {
  const dispatch = useDispatch();
  const [storiesSections, setStoriesSections] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modifications, setModifications] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const selectedFilterCategory = searchParams.get('filter_category');

  const [users, setUsers] = useState([]);
  const openedPopupDetails = useSelector((state) => state.storiesState.popups);
  const refreshFilters = useSelector((state) => state.list.refreshFilters);

  const fetchStoriesSections = async () => {
    try {
      const response = await getApiCall(endPoints.stories.storiesManageFilter);
      setStoriesSections(response.data);
    } catch (error) {
      toast.error('Error fetching stories sections');
      console.error('Error fetching stories sections:', error);
    }
  };

  const fetchFilterContent = async () => {
    dispatch(setFilterContent([]));
    setLoading(true);
    try {
      const response = await getApiCall(
        endPoints.stories.storiesManageFilterContent,
        { filter_category: selectedItem?.key }
      );
      // delete check
      dispatch(setFilterContent(response.data));
    } catch (error) {
      console.error('Error fetching filter content:', error);
      dispatch(setFilterContentError(error));
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await getApiCall(endPoints.stories.storiesUsers);
      setUsers(response?.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const refetchItems = async () => {
    await fetchFilterContent();
  };

  useEffect(() => {
    fetchStoriesSections();
    fetchUsers();

    // Clean up editData when component unmounts
    return () => {
      dispatch(setEditManageStoriesFilters(null));
    };
  }, [dispatch]);

  useEffect(() => {
    if (selectedItem) {
      fetchFilterContent();
    }
  }, [selectedItem]);

  // Refetch filter content when refreshFilters counter changes
  useEffect(() => {
    if (selectedItem && refreshFilters > 0) {
      fetchFilterContent();
    }
  }, [refreshFilters, selectedItem]);

  // Refetch filter sections when refreshFilters counter changes
  useEffect(() => {
    if (refreshFilters > 0) {
      fetchStoriesSections();
    }
  }, [refreshFilters]);

  const filterContentList = {
    filterList: 'filtersList',
    filterOpended: 'filterOpended',
    addNewContent: 'addNewContent',
    editNewContent: 'editNewContent',
  };

  const [modalContentType, setModalContentType] = React.useState(
    filterContentList.filterList
  );

  const handleAddNewContent = (isEdit = false) => {
    setModalContentType(
      isEdit
        ? filterContentList.editNewContent
        : filterContentList.addNewContent
    );
  };
  const updateStoriesOnEdit = () => {
    refetchItems();
  };
  const handleBackButton = () => {
    dispatch(resetAllFilters());
    setModifications([]);

    // Clear edit data when going back
    if (modalContentType === filterContentList.editNewContent) {
      dispatch(setEditManageStoriesFilters(null));
    }

    if (filterContentList.filterOpended === modalContentType) {
      setSearchParams({});
      setSelectedItem(null);
      setModalContentType(filterContentList.filterList);
    } else if (
      modalContentType === filterContentList.addNewContent ||
      modalContentType === filterContentList.editNewContent
    ) {
      setModalContentType(filterContentList.filterOpended);
    } else {
      setModalContentType(filterContentList.filterList);
    }
  };

  const getIcon = (iconKey) => {
    switch (iconKey) {
      case 'Newspaper':
        return <Newspaper />;
      case 'Image':
        return <Image />;
      case 'FileText':
        return <FileText />;
      case 'ShoppingBag':
        return <ShoppingBag />;
      default:
        return null;
    }
  };

  const handleItemClick = (section) => {
    setSelectedItem(section);
    setModalContentType(filterContentList.filterOpended);
    setSearchParams({ filter_category: section?.title.toLowerCase() });
  };

  const handleAddModification = (action, data) => {
    const updatedModifications = modifications.filter(
      (modification) => modification.data.id !== data.id
    );
    if (updatedModifications.length > 0) {
      setModifications([...updatedModifications, { action, data }]);
    } else if (action === "delete") {
      setModifications([...updatedModifications, { action, data }]);
    }
    else {
      setModifications([{ action, data }]);
    }
  };

  const handleSave = async () => {
    try {
      await postApiCall(endPoints.stories.filtersOperation, {
        filter_category: selectedItem?.key.toLowerCase(),
        actions: modifications,
      });
      // Fetch updated filters from API
      dispatch(fetchStoriesFiltersThunk());
      await refetchItems();
      toast.success('Changes saved successfully');
    } catch (error) {
      console.error('Error saving changes:', error);
      toast.error('Error saving changes, refetching items');
      await refetchItems();
    } finally {
      setModifications([]);
    }
  };

  const handleClose = () => {
    dispatch(resetAllFilters());
    dispatch(setEditManageStoriesFilters(null));
    setSearchParams({});
    closePopup('manage_filters');
    setModalContentType(filterContentList.filterList);
    setModifications([]);
  };

  useEffect(() => {
    checkModalContentType();
  }, [modalContentType]);

  const checkModalContentType = () => {
    if (modalContentType !== filterContentList.filterList) {
      return true;
    }
    return false;
  };

  return (
    <>
      <ReusableModal
        open={openedPopupDetails?.includes('manage_filters')}
        handleClose={handleClose}
        icon={checkModalContentType() ? ArrowLeft : null}
        title={`Manage ${
          filterContentList.filterList !== modalContentType
            ? selectedFilterCategory
            : ''
        } Filters`}
        iconFunction={handleBackButton}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filterContentList.filterList === modalContentType && (
            <Grid item xs={12} md={6}>
              <List dense={false} className={styles?.listWrap}>
                {storiesSections?.map((section) => (
                  <ListItem
                    key={section?.id}
                    className={styles?.listItem}
                    onClick={() => handleItemClick(section)}
                    secondaryAction={
                      <CustomIconButton edge="end" aria-label="more">
                        <ChevronRight color={palette.neutral[500]} />
                      </CustomIconButton>
                    }
                  >
                    <ListItemAvatar sx={{ minWidth: 24 }}>
                      <Avatar
                        className={styles?.listItemIcon}
                        sx={{
                          backgroundColor: 'transparent',
                          color: palette.neutral[500],
                          width: '24px',
                        }}
                      >
                        {getIcon(section?.icon)}
                      </Avatar>
                    </ListItemAvatar>
                    <p className={styles?.listItemTitle}>{section?.title}</p>
                  </ListItem>
                ))}
              </List>
            </Grid>
          )}
          {(filterContentList.editNewContent === modalContentType ||
            filterContentList.addNewContent === modalContentType) &&
            (selectedItem?.title === 'Stories' ? (
              <AddNewContent
                users={users}
                handleClose={handleClose}
                isEdit={modalContentType === filterContentList.editNewContent}
                updateStoriesOnEdit={updateStoriesOnEdit}
                refetchItems={refetchItems}
              />
            ) : selectedItem?.title === 'Media' ? (
              <AddNewContent
                users={users}
                handleClose={handleClose}
                isEdit={modalContentType === filterContentList.editNewContent}
                refetchItems={refetchItems}
              />
            ) : selectedItem?.title === 'News' ? (
              <AddNewContent
                users={users}
                handleClose={handleClose}
                isEdit={modalContentType === filterContentList.editNewContent}
                refetchItems={refetchItems}
              />
            ) : selectedItem?.title === 'News Baskets' ? (
              <AddNewNewsBasket
                handleClose={handleClose}
                isEdit={modalContentType === filterContentList.editNewContent}
                refetchItems={refetchItems}
              />
            ) : null)}
          {filterContentList.filterOpended === modalContentType && (
            <DragDropFilterContent
              handleAddNewContent={handleAddNewContent}
              selectedItem={selectedItem}
              handleSave={handleSave}
              handleAddModification={handleAddModification}
              refetchItems={refetchItems}
              modifications={modifications}
              loading={loading}
            />
          )}

          {filterContentList.filterList !== modalContentType &&
            filterContentList.addNewContent !== modalContentType &&
            filterContentList.editNewContent !== modalContentType && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <UiComponents.CustomButton
                  variant="contained"
                  onClick={handleSave}
                >
                  Save
                </UiComponents.CustomButton>
              </Box>
            )}
        </Box>
      </ReusableModal>
    </>
  );
};

StoriesFilterModal.propTypes = {
  closePopup: PropTypes.func.isRequired,
};

export default StoriesFilterModal;
