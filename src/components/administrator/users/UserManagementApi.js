import { useCallback } from "react";
import { toast } from "sonner";
import { endPoints } from "../../../api/endpoints";
import { deleteApiCallSafe, getApiCallSafe, postApiCallSafe } from "../../../api/methods";
import {
  setDropdownChannelsList,
  setRolesList,
  setSectionByChannelIdList,
  setUserList
} from "../../../store/actions/dropdownActions";

export const useUserManagementAPI = (dispatch) => {

  const fetchChannel = useCallback(async () => {
    try {
      const res = await getApiCallSafe(endPoints.storiesPrepare.publications);
      if (res?.success) {
        dispatch(setDropdownChannelsList(res?.data));
      } else {
        toast.error('Failed to fetch channels');
      }
    } catch {
      toast.error('Error fetching channels');
    }
  }, [dispatch]);


  const fetchRolesList = useCallback(async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getRoles);
      if (res?.success) {
        dispatch(setRolesList(res.data));
      } else {
        toast.error('Failed to fetch roles');
      }
    } catch {
      toast.error('Error fetching roles');
    }
  }, [dispatch]);

  const fetchSectionByChannel = useCallback(async (channelId) => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getAuthorSectionByChannelID, {
        channel_ids: [channelId]
      });
      if (res?.success) {
        dispatch(setSectionByChannelIdList(res.data));
      } else {
        toast.error('Failed to fetch sections');
      }
    } catch {
      toast.error('Error fetching sections');
    }
  }, [dispatch]);

  const fetchUserList = useCallback(async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getUserList);
      if (res?.success) {
        dispatch(setUserList(res?.data));
      } else {
        toast.error('Failed to fetch users');
      }
    } catch {
      toast.error('Error fetching users');
    }
  }, [dispatch]);

  const fetchUserManagementData = async (payload) => {
    try {
      const params = {
        per_page: payload?.per_page || 15,
        active_type: !payload.value ? 'active' : 'inactive',
      };

      if (payload?.publication_id?.value) {
        params.publication_id = payload.publication_id.value;
      }
      if (payload?.section_id?.value) {
        params.section_id = payload.section_id.value;
      }
      if (payload?.sub_section_id?.value) {
        params.sub_section_id = payload.sub_section_id.value;
      }
      if (payload?.role_id?.value) {
        params.role_id = payload.role_id.value;
      }
      if (payload?.users_ids && payload.users_ids.length > 0) {
        params.ids = payload.users_ids.map((item) => item.value);
      }

      const res = await getApiCallSafe(endPoints.admin.getUserManagement, params, true);
      if (res?.success) {
        return { data: res?.data, pagination: res?.pagination };
      } else {
        toast.error(res?.message || 'Failed to fetch user data');
        return null;
      }
    } catch {
      toast.error('Error fetching user data');
      return null;
    }
  };

  const enableDisableUser = useCallback(async (userId, disable) => {
    try {
      // Error handling strategy: Show user-friendly messages for API failures
      const res = await postApiCallSafe(endPoints.admin.enableDisableUser, {
        user_id: userId,
        disable
      });
      if (res?.success) {
        toast.success("User status updated successfully");
        return true;
      } else {
        toast.error(res?.message || "Failed to update user status");
        return false;
      }
          } catch (error) {
        // Fallback error handling for unexpected errors
        toast.error('Error updating user status');
        return false;
      }
  }, []);

  const deleteUser = useCallback(async (userId) => {
    try {
      const res = await deleteApiCallSafe(endPoints.admin.deleteUser, { id: userId });
      if (res?.success) {
        toast.success("User deleted successfully");
        return true;
      } else {
        toast.error(res?.message || "Failed to delete user");
        return false;
      }
    } catch {
      toast.error("Error deleting user");
      return false;
    }
  }, []);

  return {
    fetchChannel,
    fetchRolesList,
    fetchSectionByChannel,
    fetchUserList,
    fetchUserManagementData,
    enableDisableUser,
    deleteUser
  };
};
