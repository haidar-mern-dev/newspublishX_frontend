import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { endPoints } from '../api/endpoints';
import { getApiCall } from '../api/methods';
import {
  setDropdownAdminChannelsList,
  setDropdownAdminOrganizationList,
  setDropdownCountriesList,
  setUserList,
} from '../store/actions/dropdownActions';

export const useFetchAuthorDependencies = (isModalOpen) => {
  const dispatch = useDispatch();
  const {
    adminChannelsList,
    adminOrganizationalList,
    countries,
    users,
  } = useSelector((state) => state.dropdown.dropdownData);

  const fetchDependencies = useCallback(async () => {
    try {
      const [channels, organizations, countriesData, usersData] = await Promise.all([
        getApiCall(endPoints.admin.getAdminChannelsList),
        getApiCall(endPoints.admin.getAdminOrganizationalList),
        getApiCall(endPoints.admin.getCountriesList),
        getApiCall(endPoints.admin.getUserList),
      ]);
  
      if (channels?.data) dispatch(setDropdownAdminChannelsList(channels.data));
      if (organizations?.data) dispatch(setDropdownAdminOrganizationList(organizations.data));
      if (countriesData?.data) dispatch(setDropdownCountriesList(countriesData.data));
      if (usersData?.data) dispatch(setUserList(usersData.data));
    } catch (error) {
      console.error('Error fetching dependencies:', error);
      toast.error('Failed to load required data');
    }
  }, [dispatch]);

  useEffect(() => {
    if (isModalOpen) {
      if (
        !adminChannelsList?.length ||
        !adminOrganizationalList?.length ||
        !countries?.length ||
        !users?.length
      ) {
        fetchDependencies();
      }
    }
  }, [
    isModalOpen,
    adminChannelsList,
    adminOrganizationalList,
    countries,
    users,
    fetchDependencies,
  ]);

  return {
    adminChannelsList,
    adminOrganizationalList,
    countries,
    users,
  };
}; 