import dayjs from 'dayjs';
import { useState } from 'react';
import { toast } from 'sonner';
import { createTask, deleteTask } from '../api/stories';

export const useTaskManagement = (onTaskChange) => {
  const [isLoading, setIsLoading] = useState(false);

  const formatTaskData = (formData) => {
    const formattedStartDate = dayjs(formData.startDate?.target?.value).format(
      'YYYY-MM-DD HH:mm:ss'
    );
    const formattedEndDate = dayjs(formData.endDate?.target?.value).format(
      'YYYY-MM-DD HH:mm:ss'
    );

    return {
      name: formData.name,
      channel_id: formData.publication?.value || null,
      section_id: formData.section?.value || null,
      assigned_to: formData.assignedTo?.value || null,
      status: formData.status?.value || 1,
      description: formData.description,
      place: formData.location,
      start_date: formattedStartDate,
      end_date: formattedEndDate,
      group_id: formData.group?.value || null,
    };
  };

  const createNewTask = async (formData) => {
    try {
      setIsLoading(true);
      const payload = formatTaskData(formData);
      const res = await createTask(payload);

      if (res?.success) {
        toast.success('Task created successfully');
        if (onTaskChange) {
          await onTaskChange(['my_tasks', 'all_tasks']);
        }
        return { success: true };
      } else {
        toast.error('Error creating task', res?.message);
        return { success: false, message: res?.message };
      }
    } catch (error) {
      console.error('API error creating task:', error);
      toast.error('An error occurred while creating the task');
      return { success: false, error };
    } finally {
      setIsLoading(false);
    }
  };

  const removeTask = async (taskId) => {
    try {
      setIsLoading(true);
      const res = await deleteTask({ id: taskId });

      if (res?.success) {
        toast.success('Task deleted successfully');
        if (onTaskChange) {
          await onTaskChange(['my_tasks', 'all_tasks']);
        }
        return { success: true };
      } else {
        toast.error('Failed to delete task');
        return { success: false, message: res?.message };
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('An error occurred while deleting the task');
      return { success: false, error };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    createNewTask,
    removeTask,
    isLoading,
  };
}; 