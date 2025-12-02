import dayjs from 'dayjs';
import { useState } from 'react';
import { toast } from 'sonner';
import { createEvent } from '../api/stories';

export const useEventCreation = (onSuccessRefetch) => {
  const [loading, setLoading] = useState(false);

  const formatEventData = (data) => {
    console.log({ data });
    const extractDateValue = (field) => {
      return field?.target?.value || field;
    };

    const formattedStartDate = dayjs(extractDateValue(data.startDate)).format(
      'YYYY-MM-DD'
    );
    const formattedStartTime = dayjs(extractDateValue(data.startTime)).format(
      'HH:mm'
    );

    const formattedEndDate = dayjs(extractDateValue(data.endDate)).format(
      'YYYY-MM-DD'
    );
    const formattedEndTime = dayjs(extractDateValue(data.endTime)).format(
      'HH:mm'
    );

    return {
      name: data.name,
      publication_id: data.publication?.value || null,
      section_id: data.section?.value || null,
      group_id: data.group?.value || null,
      location: data.location,
      start_date: `${formattedStartDate} ${formattedStartTime}`,
      end_date: `${formattedEndDate} ${formattedEndTime}`,
      description: data.description,
      recurrence: data.recurrence,
    };
  };

  const saveEvent = async (formData) => {
    setLoading(true);
    try {
      const payload = formatEventData(formData);
      const res = await createEvent(payload);

      if (res?.success) {
        toast.success('Event created successfully');
        if (onSuccessRefetch) await onSuccessRefetch();
        return true;
      } else {
        toast.error('Failed to create event', res?.message);
        return false;
      }
    } finally {
      setLoading(false);
    }
  };

  return { saveEvent, loading };
};
