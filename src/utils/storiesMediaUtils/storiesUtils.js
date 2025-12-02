import { toast } from 'sonner';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';

const BASE_URL = import.meta.env.VITE_API_URL;

// Utility function to normalize backend data that can be either a single value or array
export const normalizeToArray = (value) => {
  if (value === null || value === undefined) {
    return [];
  }
  if (Array.isArray(value)) {
    return value;
  }
  return [value];
};

export const formatFiltersForBadges = (filters) => {
  const formattedFilters = [];

  if (filters?.retouched) {
    formattedFilters.push({
      key: filters.retouched.value,
      label: `Retouched: ${filters.retouched.label}`,
      type: 'retouched',
    });
  }

  // Format section_id filter (handle both single value and array)
  if (filters?.section_id) {
    if (Array.isArray(filters.section_id)) {
      // Handle array of sections (for backward compatibility)
      filters.section_id.forEach((section) => {
        formattedFilters.push({
          key: section.value,
          label: section.label,
          type: 'section_id',
        });
      });
    } else if (filters.section_id && (typeof filters.section_id === 'object' ? filters.section_id.value : filters.section_id)) {
      // Handle single section value
      const section = typeof filters.section_id === 'object' ? filters.section_id : { value: filters.section_id, label: filters.section_id };
      formattedFilters.push({
        key: section.value,
        label: section.label,
        type: 'section_id',
      });
    }
  }

  // Format channel_id filter (handle both single value and array)
  if (filters?.channel_id) {
    if (Array.isArray(filters.channel_id)) {
      // Handle array of channels (for backward compatibility)
      filters.channel_id.forEach((channel) => {
        formattedFilters.push({
          key: channel.value,
          label: channel.label,
          type: 'channel_id',
        });
      });
    } else if (filters.channel_id && (typeof filters.channel_id === 'object' ? filters.channel_id.value : filters.channel_id)) {
      // Handle single channel value
      const channel = typeof filters.channel_id === 'object' ? filters.channel_id : { value: filters.channel_id, label: filters.channel_id };
      formattedFilters.push({
        key: channel.value,
        label: channel.label,
        type: 'channel_id',
      });
    }
  }

  // Format pages filter
  if (filters?.pages) {
    formattedFilters.push({
      key: filters.pages.value,
      label: filters.pages.label,
      type: 'pages',
    });
  }

  // Format date filter
  if (filters?.from_date) {
    formattedFilters.push({
      key: 'from_date',
      label: `From: ${formatDateYMD(filters.from_date)}`,
      type: 'from_date',
    });
  }

  if (filters?.to_date) {
    formattedFilters.push({
      key: 'to_date',
      label: `To: ${formatDateYMD(filters.to_date)}`,
      type: 'to_date',
    });
  }

  if (filters?.page_numbers) {
    formattedFilters.push({
      key: filters.page_numbers.value,
      label: `Page: ${filters.page_numbers.label}`,
      type: 'page_numbers',
    });
  }

  // Format status filter (handle both single value and array)
  if (filters?.status) {
    if (Array.isArray(filters.status)) {
      // Handle array of statuses (for backward compatibility)
      filters.status.forEach((status) => {
        formattedFilters.push({
          key: status?.value,
          label: status?.label,
          type: 'status',
        });
      });
    } else if (filters.status && (typeof filters.status === 'object' ? filters.status.value : filters.status)) {
      // Handle single status value
      const status = typeof filters.status === 'object' ? filters.status : { value: filters.status, label: filters.status };
      formattedFilters.push({
        key: status.value,
        label: status.label,
        type: 'status',
      });
    }
  }

  // Format author filter (handle both single value and array)
  if (filters?.author) {
    if (Array.isArray(filters.author)) {
      // Handle array of authors (for backward compatibility)
      filters.author.forEach((author) => {
        formattedFilters.push({
          key: author.value,
          label: author.label,
          type: 'author',
        });
      });
    } else if (filters.author && (typeof filters.author === 'object' ? filters.author.value : filters.author)) {
      // Handle single author value
      const author = typeof filters.author === 'object' ? filters.author : { value: filters.author, label: filters.author };
      formattedFilters.push({
        key: author.value,
        label: author.label,
        type: 'author',
      });
    }
  }

  // Format search criteria filter
  if (filters?.search_criteria) {
    formattedFilters.push({
      key: 'search_criteria',
      label: filters.search_criteria,
      type: 'search_criteria',
    });
  }

  if (filters?.sort) {
    formattedFilters.push({
      key: 'sort',
      label: filters.sort.label,
      type: 'sort',
    });
  }

  if (filters?.date) {
    formattedFilters.push({
      key: 'date',
      label: `Date: ${formatDateYMD(filters.date)}`,
      type: 'date',
    });
  }

  return formattedFilters;
};

export const formatDateYMD = (date) => {
  if (!date) return null;
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatMediaDetails = (data) => {
  return [
    { label: 'Image Title', value: data?.im_files_title },
    { label: 'Image Name', value: data?.im_files_img_name },
    {
      label: 'Captured On',
      value: new Date(data?.im_files_date_captured).toLocaleString(),
    },
    {
      label: 'Upload Date',
      value: new Date(data?.im_files_upload_date).toLocaleString(),
    },
    { label: 'Keywords', value: data?.im_files_keywords || 'N/A' },
    {
      label: 'Categories',
      value:
        data?.categories?.map((cat) => cat.IMG_CAT_NAME).join(', ') || 'N/A',
    },
    {
      label: 'Related Stories',
      value:
        data?.related_stories?.map((story) => story.A_TITLE).join(', ') ||
        'N/A',
    },
  ];
};

export const deleteFilter = (filters, filterKey, filterValue) => {
  const updatedFilters = { ...filters };
  if (filterKey === 'section_id') {
    // Handle both single value and array
    if (Array.isArray(updatedFilters.section_id)) {
      updatedFilters.section_id = updatedFilters.section_id.filter(
        (item) => item.value !== filterValue.key
      );
    } else {
      updatedFilters.section_id = '';
    }
  } else if (filterKey === 'channel_id') {
    // Handle both single value and array
    if (Array.isArray(updatedFilters.channel_id)) {
      updatedFilters.channel_id = updatedFilters.channel_id.filter(
        (item) => item.value !== filterValue.key
      );
    } else {
      updatedFilters.channel_id = '';
    }
  } else if (filterKey === 'status') {
    // Handle both single value and array
    if (Array.isArray(updatedFilters.status)) {
      updatedFilters.status = updatedFilters.status.filter(
        (item) => item.value !== filterValue.key
      );
    } else {
      updatedFilters.status = '';
    }
  } else if (filterKey === 'author') {
    // Handle both single value and array
    if (Array.isArray(updatedFilters.author)) {
      updatedFilters.author = updatedFilters.author.filter(
        (item) => item.value !== filterValue.key
      );
    } else {
      updatedFilters.author = '';
    }
  } else if (filterKey === 'from_date') {
    updatedFilters.from_date = null;
  } else if (filterKey === 'to_date') {
    updatedFilters.to_date = null;
  } else if (filterKey === 'page_numbers') {
    updatedFilters.page_numbers = '';
  } else if (filterKey === 'search_criteria') {
    updatedFilters.search_criteria = '';
  } else if (filterKey === 'retouched') {
    updatedFilters.retouched = '';
  } else if (filterKey === 'sort') {
    updatedFilters.sort = '';
  } else if (filterKey === 'date') {
    updatedFilters.date = '';
  }
  return updatedFilters;
};

export const mapRelatedStories = (stories) => {
  return stories.map((story) => ({
    storyName: story.A_TITLE,
    issueDate: story.A_ISSUEDATE,
    author: story?.authors[0]?.name || 'N/A',
  }));
};

export const mapRelatedMedia = (media) => {
  return media.map((item) => ({
    im_files_id: item.im_files_id,
    im_files_title: item.im_files_title,
    main_image_url: item?.main_image_url,
    status: item?.status?.IMG_STA_NAME || 'Pending',
    size_text: item.size_text || 'N/A',
    im_files_upload_date: item?.im_files_upload_date || null,
  }));
};

export const logsColumns = [
  { label: 'Date & Time	', key: 'dateTime', type: 'text' },
  { label: 'User', key: 'user', type: 'text' },
  { label: 'Actions', key: 'actions', type: 'text' },
  { label: 'Assigned To	', key: 'assignedTo', type: 'text' },
  { label: 'Description', key: 'description', type: 'text' },
];

export const handleMapLogs = (logs) => {
  return logs?.map((log) => ({
    dateTime: log.ilog_datetime || '-',
    user: log?.user?.name || '-',
    actions: log.ilog_activity_type || '-',
    status: log?.ilog_activity_type || '-',
    assignedTo: log?.ilog_assignedto || '-',
    description: log?.ilog_description || '-',
  }));
};

export const formatRevisionLogs = (data) => {
  return data.map((data) => ({
    id: Math.random() * 1000,
    date_time: data.ALOG_DATETIME
      ? new Date(data.ALOG_DATETIME).toLocaleString('en-GB').replace(',', '')
      : 'N/A',
    user: data.user && data.user.name ? data.user.name : '-',
    actions: data.ALOG_ACTIVITYTYPE
      ? data.ALOG_ACTIVITYTYPE.charAt(0).toUpperCase() +
      data.ALOG_ACTIVITYTYPE.slice(1)
      : 'N/A',
    section:
      data.section && data.section.SEC_NAME ? data.section.SEC_NAME : 'N/A',
    words: data.ALOG_NBRWORDS !== undefined ? data.ALOG_NBRWORDS : 0,
    characters: 0,
    page: data.ALOG_PAGENUM !== undefined ? String(data.ALOG_PAGENUM) : 'N/A',
    previous_status:
      data.previous_status && data.previous_status.STA_NAME
        ? data.previous_status.STA_NAME
        : 'N/A',
    status: data.status && data.status.STA_NAME ? data.status.STA_NAME : 'N/A',
    assigned_to: data.assigned_to !== null ? data.assigned_to : '-',
    description:
      data.ALOG_DESCRIPTION && data.ALOG_DESCRIPTION.trim() !== ''
        ? data.ALOG_DESCRIPTION
        : 'N/A',
    revision: data.revision ? data?.revision?.RIV_ID : null,
  }));
};

export const handleStoryPreview = async (storyId) => {
  try {
    const response = await getApiCall(endPoints.stories.storyPreview, {
      story_id: storyId,
    });
    const { content, url } = response.data || {};

    const formData = new FormData();
    formData.append('article_data_json', content);
    formData.append('coming_from_article_widget', 1);

    // Redirect to the URL after appending formData
    const redirectUrl = new URL(url);
    redirectUrl.searchParams.append('article_data_json', content);
    redirectUrl.searchParams.append('coming_from_article_widget', 1);
    window.location.href = redirectUrl.toString();
  } catch (error) {
    console.error('Error fetching story preview:', error);
  }
};

export const formatMediaData = (data) => {
  return data.map((item) => ({
    media: item?.main_image_url || item?.thumbs_urls?.medium,
    id: item?.im_files_id,
    name: item?.im_files_title,
    size: item?.status?.IMG_STA_NAME,
    caption: item?.im_files_caption,
    description: item?.im_files_description || '',
    status: {
      value: item?.status?.IMG_STA_NAME,
      label: item?.status?.IMG_STA_NAME,
      color: item?.status?.IMG_STA_COLOR,
    },
    statusId: item?.status?.IMG_STA_ID,
    type: item?.type,
    focal_point: item?.focal_point,
  }));
};

export const transformedCreateStoryData = (formValues) => {
  return {
    channel_id: formValues?.channel_id?.value,
    section_id: formValues?.section_id?.value,
    ...(formValues?.subsection_id?.value && {
      subsection_id: formValues?.subsection_id?.value,
    }),
    ...(formValues?.content_type_id?.value && {
      content_type_id: formValues?.content_type_id?.value,
    }),
  };
};

// Helper function to get the auth token
export const getAuthToken = () => {
  const authToken = localStorage.getItem('token');
  if (!authToken) {
    toast.error('Authentication token not found');
  }
  return authToken;
};

// Helper function to fetch the media download
export const fetchDownloadMedia = async (authToken, storyId) => {
  const response = await fetch(
    `${BASE_URL}${endPoints.media.downloadAllMedia}?story_id=${storyId}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to download media');
  }

  return response;
};

// Helper function to handle the download response
export const handleDownloadResponse = async (response) => {
  const blob = await response.blob();
  const downloadUrl = window.URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = downloadUrl;

  const contentDisposition = response.headers.get('content-disposition');
  const filename = contentDisposition
    ? contentDisposition.split('filename=')[1].replace(/"/g, '')
    : 'downloaded_file.zip';

  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();

  window.URL.revokeObjectURL(downloadUrl);
  document.body.removeChild(link);
};

export const fetchDownloadNews = async (newsIds) => {
  const authToken = getAuthToken();
  const params = new URLSearchParams();

  newsIds.forEach((id) => {
    params.append('ids[]', id);
  });

  const response = await fetch(
    `${BASE_URL}${endPoints.news.downloadNews}?${params.toString()}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to download news');
  }

  return response;
};

export const handleDownloadNewsResponse = async (response) => {
  const blob = await response.blob();
  const downloadUrl = window.URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = downloadUrl;

  const contentDisposition = response.headers.get('content-disposition');
  const filename = contentDisposition
    ? contentDisposition.split('filename=')[1].replace(/"/g, '')
    : 'downloaded_file.zip';

  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();

  window.URL.revokeObjectURL(downloadUrl);
  document.body.removeChild(link);
};

export const STORY_PAYLOAD = (formData, selectedData, selectedItem) => {
  const dateProperties =
    selectedData?.date?.selectedDateRange?.value !== 'custom'
      && selectedData?.date?.selectedDateRange?.value !== 'all'
      && selectedData?.date?.selectedDateRange?.value !== 'older_than_days'
      && selectedData?.date?.selectedDateRange?.value !== 'x_days_onwards'
      ? {
        custom_date_range: {
          value: selectedData?.date?.selectedDateRange?.value,
        },
      } : selectedData?.date?.selectedDateRange?.value === 'all' ? {
        all_dates: {
          value: '',
        },
      } : selectedData?.date?.selectedDateRange?.value === 'older_than_days' ? {
        older_than_days: {
          value: selectedData?.date?.olderThanDays,
        },
      } : selectedData?.date?.selectedDateRange?.value === 'x_days_onwards' ? {
        x_days_onwards: {
          value: selectedData?.date?.xDaysOnwards,
        },
      }
        : {
          date_from: { value: selectedData?.date?.startDateStr },
          date_to: { value: selectedData?.date?.endDateStr },
        };

  console.log(selectedData, "selectedData xxx qweqwe");
  // Create properties object with all possible properties
  const properties = {
    //date
    ...dateProperties,

    //content
    ...(selectedData?.content?.articleContent && {
      content: {
        value: selectedData?.content?.articleContent,
        criteria: selectedData?.content?.selectedArticleOption,
      },
    }),

    // story content exclude
    ...(selectedData?.content?.excludeContent && {
      excontent: {
        value: selectedData?.content?.excludeContent,
        criteria: selectedData?.content?.selectedExcludeArticleOption,
      },
    }),

    ...(selectedData?.content?.selectedSearchIn?.value && {
      art_body_search: {
        value: selectedData?.content?.selectedSearchIn?.value,
      },
    }),

    //language
    ...(selectedData?.language?.value && {
      art_lan: {
        value: selectedData?.language?.value,
        criteria: 'exact',
      },
    }),

    //publication
    ...(selectedData?.publication_section?.selectedPublication?.value && {
      art_publication: {
        value: selectedData?.publication_section?.selectedPublication?.value,
      },
    }),

    //section
    ...(selectedData?.publication_section?.selectedSection.length > 0 && {
      art_section: {
        value: selectedData?.publication_section?.selectedSection.map(section => section.value),
      },
    }),

    //artcle
    ...(selectedData?.status?.selectedStatus?.length > 0 && {
      art_status: {
        value: selectedData?.status?.selectedStatus.map(status => status.value),
      },
    }),

    //assigned to
    ...(selectedData?.assigned_to?.selectedAssignedTo && {
      art_assigned_to: {
        value: selectedData?.assigned_to?.selectedAssignedTo,
      },
    }),

    //flag
    ...(selectedData?.story_flag?.flag?.value && {
      flag: {
        value: [selectedData?.story_flag?.flag?.value],
      },
    }),

    //group
    ...(selectedData?.groups?.excludeGroup && {
      user_groups_excluded: {
        value: [selectedData?.groups?.excludeGroup],
      },
    }),

    ...(selectedData?.groups?.includeGroup && {
      user_groups: {
        value: [selectedData?.groups?.includeGroup],
      },
    }),

    //checkin/checkout/postponed handling
    ...(selectedData?.checkin_checkout?.selectedCheckin && (() => {
      const checkinValue = selectedData?.checkin_checkout?.selectedCheckin;

      if (checkinValue === 'checkin') {
        return {
          checkin: {
            value: 'checkin',
          },
        };
      } else if (checkinValue === 'postponed') {
        return {
          postponed: {
            value: 'postponed',
          },
        };
      } else if (checkinValue === 'checkout') {
        return {
          checkout: {
            value: selectedData?.checkin_checkout?.selectedRole ?
              (Array.isArray(selectedData?.checkin_checkout?.selectedRole)
                ? selectedData?.checkin_checkout?.selectedRole?.map(role => Number(role.toString().trim()))
                : selectedData?.checkin_checkout?.selectedRole?.split(',')?.map(role => Number(role.trim()))
              ) : [],
          },
        };
      }

      return {};
    })()),

    //author role
    ...(selectedData?.article_author?.selectedAuthor && {
      article_author: {
        value: selectedData?.article_author?.selectedAuthor,
      },
    }),

    ...(selectedData?.article_author?.selectedRole && {
      author_roles: {
        value: selectedData?.article_author?.selectedRole,
      },
    }),

    ...(selectedData?.article_author?.selectedCreator && {
      article_creator: {
        value: selectedData?.article_author?.selectedCreator,
      },
    }),

    //page number
    ...(selectedData?.page_numbers?.pageNumber?.value && {
      target_page: {
        value: [selectedData?.page_numbers?.pageNumber?.value],
      },
    }),
  };

  return {
    filter_category: selectedItem,
    actions: [
      {
        action: 'add',
        data: {
          order: 1,
          access_type: formData.access_type,
          title: formData.title,
          type: formData.type,
          access_roles: formData.access_roles,
          isVisible: true,
          properties,
          deleted_properties: formData?.deleted_properties || [],
        },
      },
    ],
  };
};

export const MEDIA_PAYLOAD = (formData, selectedData, selectedItem) => {
  const dateProperties =
    selectedData?.date?.selectedDateRange?.value === 'custom'
      ? {
        start_date_c: { value: selectedData?.date?.startDateStr },
        end_date_c: { value: selectedData?.date?.endDateStr },
        img_date_search_type: {
          value: "date_range"
        },
      } :
      selectedData?.date?.selectedDateRange?.value === 'older_than_days'
        ? {
          older_than_days: {
            value: selectedData?.date?.olderThanDays
          },
          img_date_search_type: {
            value: "older_than_days"
          },
        } :
        selectedData?.date?.selectedDateRange?.value === 'x_days_onwards'
          ? {
            x_days_onwards: {
              value: selectedData?.date?.xDaysOnwards
            },
            img_date_search_type: {
              value: "x_days_onwards"
            },
          } :
          selectedData?.date?.selectedDateRange?.value === 'all' ? {
            img_date_search_type: {
              value: 'all_dates',
            },
          } :
            {
              img_date_search_type: {
                value: selectedData?.date?.selectedDateRange?.value,
              },
            };

  // Create properties object with only non-empty values

  const properties = {
    //date
    ...dateProperties,

    //content
    ...(selectedData?.content?.articleContent && {
      image_content: {
        value: selectedData?.content?.articleContent,
      },
    }),

    //content search criteria
    ...(selectedData?.content?.selectedArticleOption && {
      img_content_search: {
        value: selectedData?.content?.selectedArticleOption,
      },
    }),

    //content exclude
    ...(selectedData?.content?.excludeContent && {
      image_content_nor: {
        value: selectedData?.content?.excludeContent,
      },
    }),

    //content search criteria exclude
    ...(selectedData?.content?.selectedExcludeArticleOption && {
      img_content_search_nor: {
        value: selectedData?.content?.selectedExcludeArticleOption,
      },
    }),

    //publication
    ...(selectedData?.publication_section?.selectedPublication?.value && {
      img_publication: {
        value: selectedData?.publication_section?.selectedPublication?.value,
      },
    }),

    //section
    ...(selectedData?.publication_section?.selectedSection.length > 0 && {
      img_section: {
        value: selectedData?.publication_section?.selectedSection.map(section => section.value),
      },
    }),

    // img_status
    ...(selectedData?.status?.selectedStatus.length > 0 && {
      img_status: {
        value: selectedData?.status?.selectedStatus.map(status => status.value),
      },
    }),

    // category
    ...(selectedData?.category?.category?.value && {
      img_category: {
        value: selectedData?.category?.category?.value,
      },
    }),

    // owner
    ...(selectedData?.owner_upload?.owner && {
      img_owner: {
        value: selectedData?.owner_upload?.owner,
      },
    }),

    //uploaded by
    ...(selectedData?.owner_upload?.uploadedBy && {
      img_uploaded_by: {
        value: selectedData?.owner_upload?.uploadedBy,
      },
    }),

    //Media Title
    ...(selectedData?.media_title?.headline && {
      img_title: {
        value: selectedData?.media_title?.headline,
      },
    }),

    //Media Code
    ...(selectedData?.media_title?.mediaCode && {
      img_code: {
        value: selectedData?.media_title?.mediaCode,
      },
    }),

    //Caption
    ...(selectedData?.caption?.caption && {
      img_caption: {
        value: selectedData?.caption?.caption,
      },
    }),

    //Description
    ...(selectedData?.caption?.description && {
      img_desc: {
        value: selectedData?.caption?.description,
      },
    }),

    //Assign To
    ...(selectedData?.assigned_to?.selectedAssignedTo && {
      img_assign_to: {
        value: selectedData?.assigned_to?.selectedAssignedTo,
      },
    }),
  };

  return {
    filter_category: selectedItem,
    actions: [
      {
        action: 'add',
        data: {
          order: 1,
          access_type: formData.access_type,
          title: formData.title,
          type: formData.type,
          access_roles: formData.access_roles,
          isVisible: true,
          properties,
          deleted_properties: formData?.deleted_properties || [],
        },
      },
    ],
  };
};

export const NEWS_PAYLOAD = (formData, selectedData, selectedItem) => {
  const dateProperties = (() => {
    const dateRange = selectedData?.news_date?.selectedDateRange?.value;
    switch (dateRange) {
      case 'before':
        return {
          date_created: {
            criteria: dateRange,
            value: `${selectedData?.news_date?.selectionValue || 10} ${selectedData?.news_date?.selectedDateSelection?.value
              }`,
            type: 'date',
          },
        };

      case 'all_dates':
        return {
          date_created: {
            value: 'all_dates',
            // criteria: 'all_dates',
            type: 'date',
          },
        };

      case 'today':
        return {
          date_created: {
            value: 'today',
            criteria: 'today',
            type: 'date',
          },
        };

      case 'date_range': {
        // Convert ISO dates to MM/DD/YYYY format for backend
        const formatDateForBackend = (dateStr) => {
          if (!dateStr) return '';
          const date = new Date(dateStr);
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const day = date.getDate().toString().padStart(2, '0');
          const year = date.getFullYear();
          return `${month}/${day}/${year}`;
        };

        return {
          date_created: {
            value: JSON.stringify({
              from: formatDateForBackend(selectedData?.news_date?.startDate),
              to: formatDateForBackend(selectedData?.news_date?.endDate),
            }),
            criteria: dateRange,
            type: 'date',
          },
        };
      }

      default:
        return {};
    }
  })();
  console.log(selectedData, "selectedData xxx 2345");
  // Create properties object with only non-empty values
  const properties = {
    //date
    ...dateProperties,


    //View Type
    ...(selectedData?.view_type?.selectedViewType && {
      view_type: {
        value: selectedData?.view_type?.selectedViewType.value,
      },
    }),

    //Provider
    ...(selectedData?.provider?.selectedProviders?.length > 0 && {
      provider: {
        value: selectedData?.provider?.selectedProviders,
      },
    }),

    //Status
    ...(selectedData?.status?.selectedStatus?.value && {
      news_status: {
        value: Array.isArray(selectedData?.status?.selectedStatus?.value)
          ? selectedData?.status?.selectedStatus?.value
          : [selectedData?.status?.selectedStatus?.value],
      },
    }),

    //Priority
    ...(selectedData?.priority?.selectedPriority?.value && {
      priority: {
        value: selectedData?.priority?.selectedPriority.value,
      },
    }),

    //Language
    ...(selectedData?.language?.value && {
      language: {
        value: selectedData?.language?.value,
        criteria: 'exact',
      },
    }),

    //Total Number of Records
    ...(selectedData?.filter_display?.totalRecords && {
      total_number_of_records: {
        value: selectedData?.filter_display?.totalRecords,
      },
    }),

    //Text News Display
    ...(selectedData?.filter_display?.displayRecords && {
      text_news_display: {
        value: selectedData?.filter_display?.displayRecords,
      },
    }),

    //Sort By
    ...(selectedData?.filter_display?.sortBy?.value &&
      selectedData?.filter_display?.sortOrder?.value &&
    {
      sort_by: {
        value: selectedData?.filter_display?.sortBy?.value,
        criteria: selectedData?.filter_display?.sortOrder?.value.toUpperCase() || 'ASC',
      },
    }),

    // //Sort Order
    // ...(selectedData?.filter_display?.sort_order?.value && {
    //   sort_order: {
    //     value: selectedData?.filter_display?.sort_order?.value,
    //     criteria:
    //       selectedData?.filter_display?.sort_order?.value.toUpperCase() ||
    //       'ASC',
    //   },
    // }),

    //Text Condition
    ...(selectedData?.text_condition?.length > 0 && {
      text_condition: {
        value: selectedData?.text_condition?.map((condition) => ({
          color: condition.field1,
          text: condition.field2,
        })),
      },
    }),

    //Word Count
    ...((selectedData?.words_count?.lowerValue || selectedData?.words_count?.upperValue) && {
      word_count: {
        value: {
          min: selectedData?.words_count?.lowerValue || 0,
          max: selectedData?.words_count?.upperValue || Infinity,
        },
      },
    }),

    // news status
    ...(selectedData?.status?.news_status?.length > 0 && {
      news_status: {
        value: selectedData?.status?.news_status.map(status => status.value),
      },
    }),

    // news Include content
    ...(selectedData?.article_content?.includeContent?.headline?.text && {
      headline: {
        value: selectedData?.article_content?.includeContent?.headline?.text,
        criteria: selectedData?.article_content?.includeContent?.headline?.select?.value,
      },
    }),

    ...(selectedData?.article_content?.includeContent?.content?.text && {
      content: {
        value: selectedData?.article_content?.includeContent?.content?.text,
        criteria: selectedData?.article_content?.includeContent?.content?.select?.value,
      },
    }),

    ...(selectedData?.article_content?.includeContent?.genre?.text && {
      genre: {
        value: selectedData?.article_content?.includeContent?.genre?.text,
        criteria: selectedData?.article_content?.includeContent?.genre?.select?.value,
      },
    }),

    // news Exclude content
    ...(selectedData?.article_content?.excludeContent?.headline?.text && {
      exheadline: {
        value: selectedData?.article_content?.excludeContent?.headline?.text,
        criteria: selectedData?.article_content?.excludeContent?.headline?.select?.value,
      },
    }),

    ...(selectedData?.article_content?.excludeContent?.content?.text && {
      excontent: {
        value: selectedData?.article_content?.excludeContent?.content?.text,
        criteria: selectedData?.article_content?.excludeContent?.content?.select?.value,
      },
    }),

    ...(selectedData?.article_content?.excludeContent?.genre?.text && {
      exgenre: {
        value: selectedData?.article_content?.excludeContent?.genre?.text,
        criteria: selectedData?.article_content?.excludeContent?.genre?.select?.value,
      },
    }),
  };

  return {
    filter_category: selectedItem,
    actions: [
      {
        action: 'add',
        data: {
          order: 1,
          access_type: formData?.access_type || 'PUBLIC',
          title: formData?.title || 'News Filter',
          type: formData?.type,
          access_roles: formData?.access_roles,
          isVisible: true,
          properties,
          deleted_properties: formData?.deleted_properties || [],
          filter_type: formData?.filter_type || 'TEXT',
        },
      },
    ],
  };
};

export const NEWS_BASKET_PAYLOAD = (formData, isEdit = false, editData = null) => {
  if (isEdit) {

    // Edit payload structure
    return {
      filter_category: 'news_baskets',
      actions: [
        {
          action: 'edit',
          data: {
            id: editData.id,
            title: formData.title,
            access_type: formData.accessType || 'PRIVATE',
            type: formData.type,
            properties: editData.properties || [],
            is_visible: editData.is_visible !== undefined ? editData.is_visible : true,
            is_default: editData.is_default !== undefined ? editData.is_default : false,
            order: 1,
          }
        }
      ]
    };
  } else {
    // Add payload structure
    return {
      filter_category: 'news_baskets',
      actions: [{
        action: 'add',
        data: {
          access_type: formData.accessType,
          title: formData.title,
          type: formData.type,
          is_visible: true,
          order: 1,
        }
      }]
    };
  }
};

// Helper function to determine if a URL is a video
export const isVideoUrl = (url) => {
  if (!url) return false;

  // Check if the URL ends with a video extension
  const videoExtensions = [
    '.mp4',
    '.webm',
    '.ogg',
    '.mov',
    '.avi',
    '.wmv',
    '.flv',
    '.mkv',
  ];
  const lowerCaseUrl = url.toLowerCase();

  // Check for direct video file URLs
  if (videoExtensions.some((ext) => lowerCaseUrl.endsWith(ext))) {
    return true;
  }

  // Check for common video hosting platforms
  const videoHosts = [
    'youtube.com/watch',
    'youtu.be',
    'vimeo.com',
    'dailymotion.com',
    'media.ccc.de/v/',
  ];

  return videoHosts.some((host) => lowerCaseUrl.includes(host));
};
