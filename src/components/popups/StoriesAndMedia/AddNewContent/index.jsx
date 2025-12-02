import { Box, Button, CircularProgress, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { endPoints } from '../../../../api/endpoints';
import { getApiCall, postApiCallSafe } from '../../../../api/methods';
import { useStoriesData } from '../../../../hooks/useStoriesData';
import { setCreatorOptions, setProvidersList, setRolesList } from '../../../../store/actions/dropdownActions';
import {
  addFilterChip,
  resetAllFilters,
  setFilterValue,
} from '../../../../store/actions/filtersActions';
import {
  fetchStoriesFiltersThunk,
  setEditManageStoriesFilters,
} from '../../../../store/actions/storiesMediaActions';
import palette from '../../../../theme/palette';
import { ADDITIONAL_PUBLICATION_OPTIONS, ARTICLE_CONTENT_OPTIONS } from '../../../../utils/constants';
import {
  CONDITION_TYPE_OPTIONS,
  CRITERIA_MAPPING,
  DATE_RANGE_OPTIONS,
  DATE_SELECTION_OPTIONS,
  NEWS_PRIORITY_MAP,
  NEWS_PRIORITY_OPTIONS,
  ARTICLE_DATE_RANGE_OPTIONS,
  AUTHOR_CREATOR_OPTIONS,
  CHECKIN_OPTIONS,
} from '../../../../utils/constants/StoriesConstants';
import {
  MEDIA_PAYLOAD,
  NEWS_PAYLOAD,
  STORY_PAYLOAD,
  normalizeToArray,
} from '../../../../utils/storiesMediaUtils/storiesUtils';
import * as UiComponents from '../../../ui';
import FilterStartEndContent from '../FilterStartEndContent';

const AddNewContent = ({ users, handleClose, isEdit, updateStoriesOnEdit, refetchItems }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const selectedItem = searchParams[0]?.get('filter_category');
  const selectedData = useSelector(
    (state) => state.filters.filterValues[selectedItem]
  );
  const editData = useSelector(
    (state) => state.storiesMedia.editManageStoriesFilters
  );
  const { activeFilterId } = useSelector((state) => state.list);
  const { fetchStories } = useStoriesData();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const groupOptions = users.map((user) => ({
    id: user?.RoleID,
    name: user?.Name,
  }));

  const payloadMap = {
    stories: STORY_PAYLOAD,
    news: NEWS_PAYLOAD,
    media: MEDIA_PAYLOAD,
  };

  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    title: '',
    access_type: 'PRIVATE',
    type: 'text',
    access_roles: [],
  });

  const filterOptions = [
    { label: 'Text', value: 'TEXT' },
    { label: 'Image', value: 'IMAGES' },
    { label: 'Text Images', value: 'TEXT_AND_IMAGES' },
  ];

  // Function to generate filter chips based on editData properties
  const generateFilterChipsFromEditData = useCallback(async (editData, selectedItem, usersList, dropdownData) => {
    if (!editData?.properties || !Array.isArray(editData.properties)) {
      return;
    }

    const chips = [];

    for (const prop of editData.properties) {
      const { fp_field_name, fp_value, fp_criteria, nfp_field_name, nfp_value } = prop;

      // Date filter chips
      if (fp_field_name === 'date_from' || fp_field_name === 'start_date_c') {
        const dateTo = editData.properties.find(p =>
          p.fp_field_name === 'date_to' || p.fp_field_name === 'end_date_c'
        );
        if (fp_value && dateTo?.fp_value) {
          chips.push({
            id: `${selectedItem}-date-${uuidv4()}`,
            category: selectedItem,
            type: 'date',
            label: `Date: ${fp_value} to ${dateTo.fp_value}`,
            value: { startDateStr: fp_value, endDateStr: dateTo.fp_value }
          });
        }
      }
      // date for news
      if (fp_field_name === 'news_date') {
        if (fp_value) {
          let dateLabel = `Date: ${fp_value}`;

          // Handle different date formats
          if (fp_criteria === 'date_range') {
            try {
              const dateRangeData = JSON.parse(fp_value);
              if (dateRangeData.from && dateRangeData.to) {
                dateLabel = `Date Range: ${dateRangeData.from} to ${dateRangeData.to}`;
              }
            } catch {
              // If not JSON, use the value as is
              dateLabel = `Date: ${fp_value}`;
            }
          } else if (fp_criteria === 'today') {
            dateLabel = 'Date: Today';
          } else if (fp_criteria === 'before') {
            dateLabel = `Date: Before (${fp_value})`;
          }

          chips.push({
            id: `${selectedItem}-news-date-${uuidv4()}`,
            category: selectedItem,
            type: 'news_date',
            label: dateLabel,
            value: { newsDate: fp_value }
          });
        }
      }

      // Content filter chips
      if (fp_field_name === 'content' || fp_field_name === 'image_content') {
        if (fp_value) {
          chips.push({
            id: `${selectedItem}-content-${uuidv4()}`,
            category: selectedItem,
            type: 'content-include',
            label: `Article: ${fp_value} (Include)`,
            value: { articleContent: fp_value, selectedArticleOption: fp_criteria || 'exact' }
          });
        }
      }

      // Exclude content filter chips
      if (fp_field_name === 'excontent' || fp_field_name === 'image_content_nor') {
        if (fp_value) {
          chips.push({
            id: `${selectedItem}-exclude-content-${uuidv4()}`,
            category: selectedItem,
            type: 'content-exclude',
            // label: `${selectedItem === 'stories' ? 'Article' : 'Media'} ${articleContent} (Include)`,
            label: `Article: ${fp_value} (Exclude)`,
            value: { excludeContent: fp_value, selectedExcludeArticleOption: fp_criteria || 'exact' }
          });
        }
      }

      // Groups filter chips
      if (fp_field_name === 'user_groups' || fp_field_name === 'user_groups_excluded') {
        if (fp_value) {
          // Map group IDs to names
          const response = await getApiCall(endPoints.stories.getGroups);
          if (response?.data) {
            const groupLabels = response.data.find(g => g.gm_id === Number(fp_value));
            if (groupLabels?.gm_name) {
              chips.push({
                id: `${selectedItem}-groups-${uuidv4()}`,
                category: selectedItem,
                type: fp_field_name === 'user_groups' ? 'groups-include' : 'groups-exclude',
                label: `Groups: ${groupLabels.gm_name} ${fp_field_name === 'user_groups' ? '(Include)' : '(Exclude)'}`,
                // value: { includeGroup: fp_value }
              });
            }
          }
        }
      }

      // Media title filter chips
      if (fp_field_name === 'img_title') {
        if (fp_value) {
          chips.push({
            id: `${selectedItem}-media-title-${uuidv4()}`,
            category: selectedItem,
            type: 'media_title',
            label: `Media Headline: ${fp_value}`,
            value: { headline: fp_value, headlineCriteria: fp_criteria || 'contains' }
          });
        }
      }

      // if (fp_field_name === 'img_code') {
      //   if (fp_value) {
      //     chips.push({
      //       id: `${selectedItem}-media-code-${uuidv4()}`,
      //       category: selectedItem,
      //       type: 'media_title',
      //       label: `Code: ${fp_value}`,
      //       value: { mediaCode: fp_value, mediaCodeCriteria: fp_criteria || 'contains' }
      //     });
      //   }
      // }

      // Caption filter chips
      if (fp_field_name === 'img_caption') {
        if (fp_value) {
          chips.push({
            id: `${selectedItem}-caption-${uuidv4()}`,
            category: selectedItem,
            type: 'caption',
            label: `Caption: ${fp_value}`,
            value: { caption: fp_value, captionCriteria: fp_criteria || 'contains' }
          });
        }
      }

      // Description filter chips
      if (fp_field_name === 'img_desc') {
        if (fp_value) {
          chips.push({
            id: `${selectedItem}-description-${uuidv4()}`,
            category: selectedItem,
            type: 'caption',
            label: `Description: ${fp_value}`,
            value: { description: fp_value, descriptionCriteria: fp_criteria || 'contains' }
          });
        }
      }

      // Category filter chips
      if (fp_field_name === 'img_category') {
        if (fp_value) {
          // Map category ID to name
          const category = dropdownData?.categoriesTypes?.find(c => c.id === Number(fp_value));
          const categoryLabel = category ? category.name : `Category ${fp_value}`;

          chips.push({
            id: `${selectedItem}-category-${uuidv4()}`,
            category: selectedItem,
            type: 'category',
            label: `Category: ${categoryLabel}`,
            value: { category: { value: fp_value } }
          });
        }
      }

      // Owner filter chips
      if (fp_field_name === 'img_owner') {
        if (fp_value) {
          chips.push({
            id: `${selectedItem}-owner-${uuidv4()}`,
            category: selectedItem,
            type: 'owner_upload',
            label: `Owner: ${fp_value}`,
            value: { owner: fp_value }
          });
        }
      }

      // Status filter chips
      if (fp_field_name === 'art_status' || fp_field_name === 'img_status') {
        if (fp_value) {
          // Ensure fp_value is always treated as an array for consistent filtering
          const statusIds = normalizeToArray(fp_value);
          // Map status ID to name
          const status = selectedItem === 'stories' ? dropdownData?.statuses?.filter(s => statusIds.includes(String(s.STA_ID))) :
            dropdownData?.mediaStatuses?.filter(s => statusIds.includes(String(s.IMG_STA_ID)));
          const statusLabel = status ? status : `Status 3456 ${fp_value}`;

          chips.push({
            id: `${selectedItem}-status-${uuidv4()}`,
            category: selectedItem,
            type: 'status',
            label: `Statuses: ${statusLabel.map(s => s.STA_NAME || s.IMG_STA_NAME).join(', ')}`,
            value: { selectedStatus: { value: fp_value } }
          });
        }
      }

      // Language filter chips
      if (fp_field_name === 'art_lan') {
        if (fp_value) {
          chips.push({
            id: `${selectedItem}-language-${uuidv4()}`,
            category: selectedItem,
            type: 'language',
            label: `Language: ${fp_value}`,
            value: { value: fp_value }
          });
        }
      }

      // Publication filter chips
      if (fp_field_name === 'art_publication' || fp_field_name === 'img_publication') {
        if (fp_value) {
          // Map publication ID to name
          const combinedPublicationOptions = [
            ...ADDITIONAL_PUBLICATION_OPTIONS,
            ...(dropdownData?.channels ?? []).map((publication) => ({
              value: publication?.PUB_ID,
              label: publication?.PUB_NAME,
            })),
          ];


          const publication = combinedPublicationOptions.find(p => p.value === Number(fp_value));
          const publicationLabel = publication ? publication.label : `Publication ${fp_value}`;

          chips.push({
            id: `${selectedItem}-publication-${uuidv4()}`,
            category: selectedItem,
            type: 'publication_section',
            label: `Publication: ${publicationLabel}`,
            value: { selectedPublication: { value: publication.value } }
          });
        }
      }

      // Section filter chips
      if (fp_field_name === 'art_section' || fp_field_name === 'img_section') {
        if (fp_value) {
          const sectionArray = normalizeToArray(fp_value);
          const filteredSections = sectionArray.filter(item => item !== "");
          if (filteredSections.length > 0) {
            // Map section IDs to names
            const sectionLabels = filteredSections.map(sectionId => {
              const section = dropdownData?.sections?.find(s => s.SEC_ID === Number(sectionId));
              return section ? section.SEC_NAME : `Section ${sectionId}`;
            });

            chips.push({
              id: `${selectedItem}-section-${uuidv4()}`,
              category: selectedItem,
              type: 'publication_section-sec',
              label: `Sections (Publication): ${sectionLabels.join(', ')}`,
              value: { selectedSection: { value: filteredSections } }
            });
          }
        }
      }

      // Assigned to filter chips
      if (fp_field_name === 'art_assigned_to' || fp_field_name === 'img_assign_to') {
        if (fp_value) {
          const normalizedValue = normalizeToArray(fp_value);
          // Map user IDs to names
          const userLabels = normalizedValue.map(userId => {
            const user = usersList?.find(u => u.RoleID === Number(userId));
            return user ? user.Name : `User ${userId}`;
          });

          chips.push({
            id: `${selectedItem}-assigned-${uuidv4()}`,
            category: selectedItem,
            type: 'assigned_to',
            label: `Assigned: ${userLabels.join(', ')}`,
            value: { selectedAssignedTo: normalizedValue.map(id => Number(id)) }
          });
        }
      }

      // Author filter chips
      if (fp_field_name === 'article_author') {
        if (fp_value) {
          const normalizedValue = normalizeToArray(fp_value);
          // Map author IDs to names
          const authorLabels = normalizedValue.map(authorId => {
            const user = usersList?.find(u => u.RoleID === Number(authorId));
            return user ? user.Name : `Author ${authorId}`;
          });

          chips.push({
            id: `${selectedItem}-author-${uuidv4()}`,
            category: selectedItem,
            type: 'article_author',
            label: `Article Authors: ${authorLabels.join(', ')}`,
            value: { selectedAuthor: normalizedValue.map(id => Number(id)) }
          });
        }
      }


      // Author roles filter chips
      if (fp_field_name === 'author_role') {
        if (fp_value) {
          const normalizedValue = normalizeToArray(fp_value);
          // Check if all available roles are selected
          let allAvailableRoleIds = dropdownData?.roles?.map(role => role.RoleID) || [];
          if (allAvailableRoleIds.length === 0) {
            const response = await getApiCall(endPoints.admin.getRoles);
            dispatch(setRolesList(response.data));
            allAvailableRoleIds = response.data.map(role => role.RoleID);
          }
          const hasAllRoles = allAvailableRoleIds.length > 0 &&
            allAvailableRoleIds.every(roleId => normalizedValue.includes(String(roleId)));
          const roleLabels = hasAllRoles
            ? ['All']
            : normalizedValue.map(roleId => {
              const role = dropdownData?.userRoles?.find(r => r.RoleID === Number(roleId));
              return role ? role.Name : `Role ${roleId}`;
            });

          chips.push({
            id: `${selectedItem}-author-roles-${uuidv4()}`,
            category: selectedItem,
            type: 'article_author-Roles',
            label: `Article Roles: ${roleLabels.join(', ')}`,
            value: { selectedAuthorRoles: normalizedValue.map(id => Number(id)) }
          });
        }
      }

      if (fp_field_name === 'article_creator') {
        if (fp_value) {
          if (!dropdownData?.creatorOptions || dropdownData?.creatorOptions.length === 0) {
            const rolesId = editData?.properties?.find(prop => prop.fp_field_name === 'author_role')?.fp_value;
            try {
              const response = await getApiCall(endPoints.user.getUsersByRoles,
                { role_ids: normalizeToArray(rolesId).map(id => Number(id)) }
              );
              const apiOptions = response.data.map((user) => ({
                value: user.USERID,
                label: user.name,
              }));
              dispatch(setCreatorOptions([...AUTHOR_CREATOR_OPTIONS, ...apiOptions]));
            } catch (error) {
              console.error('Error fetching creator options:', error);
            }
          }
          const normalizedValue = normalizeToArray(fp_value);
          const creator = dropdownData?.creatorOptions?.filter(s => normalizedValue.includes(String(s.value)));
          chips.push({
            id: `${selectedItem}-creator-${uuidv4()}`,
            category: selectedItem,
            type: 'article_author-Creator',
            label: `Creator: ${creator?.map(s => s.label)?.join(', ')}`,
            // value: { selectedCreator: creator.map(id => Number(id)) }
          });
        }
      }

      // Flag filter chips
      if (fp_field_name === 'flag' || fp_field_name === 'articles_flags') {
        if (fp_value) {
          // Map flag ID to name
          const flag = dropdownData?.storyFlag?.find(f => f.id === Number(fp_value)) ||
            dropdownData?.articleFlags?.find(f => f.id === Number(fp_value));
          const flagLabel = flag ? flag.name : `Flag ${fp_value}`;

          chips.push({
            id: `${selectedItem}-flag-${uuidv4()}`,
            category: selectedItem,
            type: 'story_flag',
            label: `Flag: ${flagLabel}`,
            value: { flag: { value: Number(fp_value) } }
          });
        }
      }

      // Page number filter chips
      if (fp_field_name === 'target_page') {
        if (fp_value) {
          chips.push({
            id: `${selectedItem}-page-${uuidv4()}`,
            category: selectedItem,
            type: 'page_numbers',
            label: `Page: ${fp_value}`,
            value: { pageNumber: { value: fp_value } }
          });
        }
      }

      // News specific filters (nfp_field_name)
      if (nfp_field_name === 'view_type') {
        if (nfp_value) {
          chips.push({
            id: `${selectedItem}-view-type-${uuidv4()}`,
            category: selectedItem,
            type: 'view_type',
            label: `View Type: ${nfp_value}`,
            value: { selectedViewType: { value: nfp_value } }
          });
        }
      }

      if (nfp_field_name === 'language') {
        if (nfp_value) {
          chips.push({
            id: `${selectedItem}-news-language-${uuidv4()}`,
            category: selectedItem,
            type: 'language',
            label: `Language: ${nfp_value}`,
            value: { value: nfp_value }
          });
        }
      }

      if (nfp_field_name === 'provider') {
        if (nfp_value) {
          // Check if providers data is empty or null, and fetch if needed
          if (!dropdownData?.providers || dropdownData.providers.length === 0) {
            try {
              const response = await getApiCall(endPoints.news.newsProviders);
              if (response?.data) {
                dispatch(setProvidersList(response.data));
              }
            } catch (error) {
              console.error('Error fetching providers:', error);
            }
          }
          const providerIds = Array.isArray(nfp_value) ? nfp_value : normalizeToArray(nfp_value.split(','));

          // Map provider ID to name - assuming providers are in a specific dropdown data field
          const provider = dropdownData?.providers?.filter(p => providerIds.includes(String(p.np_id)));

          const providerLabel = provider ? provider.map(p => p.np_name).join(', ') : `${nfp_value}`;

          chips.push({
            id: `${selectedItem}-provider-${uuidv4()}`,
            category: selectedItem,
            type: 'provider',
            label: `Provider: ${providerLabel}`,
            value: { selectedProvider: Number(nfp_value) }
          });
        }
      }

      if (nfp_field_name === 'news_status') {
        if (nfp_value) {
          // Map news status ID to name
          try {
            const response = await getApiCall(endPoints.news.getNewsStatus);
            const newsStatus = response.data.find(s => s.ns_id === Number(nfp_value));
            const statusLabel = newsStatus ? newsStatus.ns_name : `${nfp_value}`;
            chips.push({
              id: `${selectedItem}-news-status-${uuidv4()}`,
              category: selectedItem,
              type: 'status',
              label: `Status: ${statusLabel}`,
              value: { selectedStatus: { value: Number(nfp_value) } }
            });
          } catch (error) {
            console.error('Error fetching news status options:', error);
          }
        }
      }

      if (nfp_field_name === 'total_number_of_records' || nfp_field_name === 'text_news_display') {
        if (nfp_value) {
          chips.push({
            id: `${selectedItem}-total-number-of-records-${uuidv4()}`,
            category: selectedItem,
            type: "filter_display",
            label: `Filter Display`,
          });
        }
      }

      if (nfp_field_name === 'priority') {
        if (nfp_value) {
          chips.push({
            id: `${selectedItem}-priority-${uuidv4()}`,
            category: selectedItem,
            type: 'priority',
            label: `Priority: ${nfp_value}`,
            value: { selectedPriority: { value: nfp_value } }
          });
        }
      }

      if (nfp_field_name === 'headline') {
        if (nfp_value) {
          chips.push({
            id: `${selectedItem}-headline-${uuidv4()}`,
            category: selectedItem,
            type: "article_content-include",
            label: `Article Headline: ${nfp_value} (Include)`,
            value: { includeContent: { headline: { text: nfp_value } } },
          });
        }
      }

      if (nfp_field_name === 'exheadline') {
        if (nfp_value) {
          chips.push({
            id: `${selectedItem}-headline-${uuidv4()}`,
            category: selectedItem,
            type: "article_content-exclude",
            label: `Article Headline: ${nfp_value} (Exclude)`,
            value: { excludeContent: { headline: { text: nfp_value } } },
          });
        }
      }

      if (nfp_field_name === 'text_condition') {
        if (nfp_value) {
          chips.push({
            id: `${selectedItem}-text_condition-${uuidv4()}`,
            category: selectedItem,
            type: 'text_condition',
            label: 'Text Condition',
            value: { text_condition: { value: nfp_value } },
          });
        }
      }

      if (nfp_field_name === 'word_count') {
        if (nfp_value) {
          // Parse the word count value - it should be an object with conditionType, lowerValue, upperValue
          const wordCountValue = typeof nfp_value === 'object' ? nfp_value : { value: nfp_value };

          let chipLabel = 'Words Count';
          if (wordCountValue.conditionType?.value === 'greaterThan') {
            chipLabel = `Words Count > ${wordCountValue.lowerValue}`;
          } else if (wordCountValue.conditionType?.value === 'lessThan') {
            chipLabel = `Words Count < ${wordCountValue.upperValue}`;
          } else if (wordCountValue.conditionType?.value === 'inBetween') {
            chipLabel = `Words Count ${wordCountValue.lowerValue} - ${wordCountValue.upperValue}`;
          } else if (wordCountValue.value) {
            chipLabel = `Words Count: ${wordCountValue.value}`;
          }

          chips.push({
            id: `${selectedItem}-words_count-${uuidv4()}`,
            category: selectedItem,
            type: 'words_count',
            label: chipLabel,
            // value: wordCountValue,
          });
        }
      }
      if (fp_field_name === 'checkout_checkin_postponed_role'
        || fp_field_name === 'checkin'
        || fp_field_name === 'postponed'
      ) {
        if (fp_value) {
          const chipLabel = CHECKIN_OPTIONS.find(option => option.value === fp_value)?.label;
          console.log(chipLabel, "chipLabel xxxx");
          chips.push({
            id: `${selectedItem}-checkout_checkin_postponed_role-${uuidv4()}`,
            category: selectedItem,
            type: 'checkout_checkin_postponed_role',
            label: `Check-in Status: ${chipLabel ? chipLabel : 'Checked Out'}`,
            value: { selectedCheckin: fp_value },
          });
        }
      }
    }
    console.log(chips, "chips xxxx");

    // Dispatch all chips
    chips.forEach(chip => {
      dispatch(addFilterChip(chip));
    });
  }, [dispatch]);

  console.log(editData, isEdit, selectedItem, "editData xx 234");

  // Initialize form data with edit data if available
  useEffect(() => {
    const initializeEditData = async () => {
      if (isEdit && editData) {
        // Populate filter values for FilterStartEndContent component based on properties array
        if (editData?.properties?.length > 0 && selectedItem) {
          // Date filter handling
          const dateFrom = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'date_from' ||
              prop.fp_field_name === 'start_date_c'
          );
          const dateTo = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'date_to' ||
              prop.fp_field_name === 'end_date_c'
          );
          // const dateSearchType = editData.properties.find(
          //   (prop) => prop.fp_field_name === 'text_date_search_type'
          // );
          const customDateRange = editData.properties.find(
            (prop) => prop.fp_field_name === 'custom_date_range' ||
              prop.fp_field_name === 'all_dates' ||
              prop.fp_field_name === 'older_than_days' ||
              prop.fp_field_name === 'x_days_onwards'
          );
          if (
            customDateRange?.fp_field_name === 'older_than_days' ||
            customDateRange?.fp_field_name === 'x_days_onwards'
          ) {
            const dateValue = {
              selectedDateRange: ARTICLE_DATE_RANGE_OPTIONS.find(
                option => option.value === customDateRange?.fp_field_name),
              olderThanDays: customDateRange?.fp_value,
              xDaysOnwards: customDateRange?.fp_value,
            };
            dispatch(setFilterValue(selectedItem, 'date', dateValue));
          }

          else if (customDateRange?.fp_value || customDateRange?.fp_field_name === 'all_dates') {
            const dateValue = ARTICLE_DATE_RANGE_OPTIONS.find(
              (option) => option.value === customDateRange?.fp_value || option.value === 'all'
            );

            dispatch(setFilterValue(selectedItem, 'date', { selectedDateRange: dateValue }));
          }

          const mediaDate = editData.properties.find(
            (prop) => prop.fp_field_name === 'img_date_search_type'
          );
          if (mediaDate?.fp_value) {
            const dateValue = ARTICLE_DATE_RANGE_OPTIONS.find(
              (option) => option.value === mediaDate?.fp_value
            );
            if (dateValue?.value === 'custom') {
              dispatch(setFilterValue(selectedItem, 'date', { selectedDateRange: dateValue, startDateStr: dateFrom.fp_value, endDateStr: dateTo.fp_value }));
            } else if (mediaDate.fp_value === 'all_dates') {
              dispatch(setFilterValue(selectedItem, 'date', { selectedDateRange: {label: 'All Dates', value: 'all'} }));
            } else if (dateValue?.value === 'older_than_days') {
              const older_than_days = editData.properties.find(
                (prop) => prop.fp_field_name === 'older_than_days'
              );
              dispatch(setFilterValue(selectedItem, 'date', { selectedDateRange: dateValue, olderThanDays: older_than_days?.fp_value || '' }));
            } else if (dateValue?.value === 'x_days_onwards') {
              const x_days_onwards = editData.properties.find(
                (prop) => prop.fp_field_name === 'x_days_onwards'
              );
              dispatch(setFilterValue(selectedItem, 'date', { selectedDateRange: dateValue, xDaysOnwards: x_days_onwards?.fp_value || '' }));
            } else if (dateValue) {
              dispatch(setFilterValue(selectedItem, 'date', { selectedDateRange: dateValue }));
            }
          }


          if (dateFrom?.fp_value && dateTo?.fp_value) {
            const selectedDateRange = {
              label: 'Custom',
              value: 'custom',
            };

            const dateValue = {
              selectedDateRange,
              startDateStr: dateFrom.fp_value,
              endDateStr: dateTo.fp_value,
            };
            dispatch(setFilterValue(selectedItem, 'date', dateValue));
          }

          // Content/Article filter handling
          console.log(editData.properties, "editData.properties xx");
          const contentBody = editData.properties.find(
            (prop) =>
              // prop.fp_field_name === 'art_body' ||
              prop.fp_field_name === 'image_content'
          );

          const mediaContentCriteria = editData.properties.find(
            (prop) =>
              // prop.fp_field_name === 'art_body_search' ||
              prop.fp_field_name === 'img_content_search'
          );

          // const contentSearchIn = editData.properties.find(
          //   (prop) => prop.fp_field_name === 'article_field_type_search'
          // );

          const contentExclude = editData.properties.find(
            (prop) =>
              // prop.fp_field_name === 'text_content_exclude' ||
              prop.fp_field_name === 'image_content_nor'
          );

          const contentExcludeSearch = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'text_content_exclude_search' ||
              prop.fp_field_name === 'img_content_search_nor'
          );

          if (
            contentBody ||
            mediaContentCriteria ||
            contentExclude ||
            contentExcludeSearch
            // ||
            // contentSearchIn
          ) {
            const contentValue = {
              articleContent: contentBody?.fp_value || '',
              selectedArticleOption: mediaContentCriteria?.fp_value || 'exact',
              excludeContent: contentExclude?.fp_value || '',
              selectedExcludeArticleOption:
                contentExcludeSearch?.fp_value || 'exact',
              // selectedSearchIn: { value: contentSearchType?.fp_value },
            };

            console.log(contentValue, "contentValue MAIN xx");
            dispatch(setFilterValue(selectedItem, 'content', contentValue));
          }
          const articleContent = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'content'
          );
          const articleExContent = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'excontent'
          );
          const articleSearchIn = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'art_body_search'
          );
          if (articleContent || articleExContent || articleSearchIn) {
            const contentValue = {
              articleContent: articleContent?.fp_value || '',
              selectedArticleOption: articleContent?.fp_criteria || 'exact',
              excludeContent: articleExContent?.fp_value || '',
              selectedExcludeArticleOption:
                articleExContent?.fp_criteria || 'exact',
              selectedSearchIn: { value: articleSearchIn?.fp_value },
            };

            dispatch(setFilterValue(selectedItem, 'content', contentValue));
          }

          const groups = editData.properties.find(
            (prop) => prop.fp_field_name === 'user_groups'
          );
          const groupsExclude = editData.properties.find(
            (prop) => prop.fp_field_name === 'user_groups_excluded'
          );
          if (groups || groupsExclude) {
            dispatch(setFilterValue(selectedItem, 'groups', {
              includeGroup: groups?.fp_value || '',
              excludeGroup: groupsExclude?.fp_value || '',
            }));
          }

          // Media Title and Code handling - combine both in one dispatch to avoid overwriting
          const mediaTitle = editData.properties.find(
            (prop) => prop.fp_field_name === 'img_title'
          );
          const mediaCode = editData.properties.find(
            (prop) => prop.fp_field_name === 'img_code'
          );

          if (mediaTitle?.fp_value || mediaCode?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'media_title', {
                headline: mediaTitle?.fp_value || '',
                headlineCriteria: mediaTitle?.fp_criteria || 'contains',
                mediaCode: mediaCode?.fp_value || '',
                mediaCodeCriteria: mediaCode?.fp_criteria || 'contains',
              })
            );
          }

          // Caption handling
          const caption = editData.properties.find(
            (prop) => prop.fp_field_name === 'img_caption'
          );
          const description = editData.properties.find(
            (prop) => prop.fp_field_name === 'img_desc'
          );
          if (caption?.fp_value || description?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'caption', {
                caption: caption?.fp_value || '',
                captionCriteria: caption?.fp_criteria || 'contains',
                description: description?.fp_value || '',
                descriptionCriteria: description?.fp_criteria || 'contains',
              })
            );
          }

          // Category handling
          const category = editData.properties.find(
            (prop) => prop.fp_field_name === 'img_category'
          );
          if (category?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'category', {
                category: { value: category.fp_value },
              })
            );
          }

          // Owner/Upload handling
          const owner = editData.properties.find(
            (prop) => prop.fp_field_name === 'img_owner'
          );
          const uploadedBy = editData.properties.find(
            (prop) => prop.fp_field_name === 'img_uploaded_by'
          );
          if (owner?.fp_value || uploadedBy?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'owner_upload', {
                owner: owner?.fp_value || '',
                uploaded_by: { value: uploadedBy?.fp_value || '' },
              })
            );
          }

          // Status filter handling
          const status = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'art_status' ||
              prop.fp_field_name === 'img_status'
            // ||
            // prop.nfp_field_name === 'news_status'
          );

          if (status?.fp_value || status?.nfp_value) {
            // if (status?.nfp_field_name === 'news_status') {
            //   console.log(status.nfp_value, "1234567890 xxxx" ,status.nfp_value.split(',')  // ["1", "2", "3"]
            //   .map(Number));
            //   dispatch(
            //     setFilterValue(selectedItem, 'status', {
            //       selectedStatus: {
            //         value123: status.nfp_value.split(',')  // ["1", "2", "3"]
            //           .map(Number)
            //       },
            //     })
            //   );
            // } else {
            console.log(status.fp_value, "qqqqqqqqqqqqqqqqqqqqqq xxxx");

            // Normalize status.fp_value to always be an array
            const normalizedStatusValue = Array.isArray(status.fp_value)
              ? status.fp_value
              : normalizeToArray(status.fp_value.split(',')).map(Number);

            dispatch(
              setFilterValue(selectedItem, 'status', {
                selectedStatus: { value: normalizedStatusValue },
              })
            );
          }

          // Language filter handling
          const language = editData.properties.find(
            (prop) => prop.fp_field_name === 'art_lan'
          );
          if (language?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'language', {
                value: language.fp_value,
              })
            );
          }

          // news article content
          const newsArticleHeadline = editData.properties.find(
            (prop) => prop.nfp_field_name === 'headline'
          );
          const newsArticleContent = editData.properties.find(
            (prop) => prop.nfp_field_name === 'content'
          );
          const newsArticleGenre = editData.properties.find(
            (prop) => prop.nfp_field_name === 'genre'
          );
          const newsArticleExHeadline = editData.properties.find(
            (prop) => prop.nfp_field_name === 'exheadline'
          );
          const newsArticleExContent = editData.properties.find(
            (prop) => prop.nfp_field_name === 'excontent'
          );
          const newsArticleExGenre = editData.properties.find(
            (prop) => prop.nfp_field_name === 'exgenre'
          );

          if (
            newsArticleHeadline?.nfp_value ||
            newsArticleContent?.nfp_value ||
            newsArticleGenre?.nfp_value ||
            newsArticleExHeadline?.nfp_value ||
            newsArticleExContent?.nfp_value ||
            newsArticleExGenre?.nfp_value
          ) {
            dispatch(setFilterValue(selectedItem, 'article_content', {
              includeContent: {
                headline: {
                  text: newsArticleHeadline.nfp_value,
                  select: ARTICLE_CONTENT_OPTIONS.find(option => option.value === newsArticleHeadline.nfp_criteria)
                },
                content: {
                  text: newsArticleContent.nfp_value,
                  select: ARTICLE_CONTENT_OPTIONS.find(option => option.value === newsArticleContent.nfp_criteria)
                },
                genre: {
                  text: newsArticleGenre.nfp_value,
                  select: ARTICLE_CONTENT_OPTIONS.find(option => option.value === newsArticleGenre.nfp_criteria)
                },
              },
              excludeContent: {
                headline: {
                  text: newsArticleExHeadline.nfp_value,
                  select: ARTICLE_CONTENT_OPTIONS.find(option => option.value === newsArticleExHeadline.nfp_criteria)
                },
                content: {
                  text: newsArticleExContent.nfp_value,
                  select: ARTICLE_CONTENT_OPTIONS.find(option => option.value === newsArticleExContent.nfp_criteria)
                },
                genre: {
                  text: newsArticleExGenre.nfp_value,
                  select: ARTICLE_CONTENT_OPTIONS.find(option => option.value === newsArticleExGenre.nfp_criteria)
                },
              },
            }));
          }

          // news view type
          const newsViewType = editData.properties.find(
            (prop) => prop.nfp_field_name === 'view_type'
          );
          if (newsViewType?.nfp_value) {
            dispatch(
              setFilterValue(selectedItem, 'view_type', {
                selectedViewType: { value: newsViewType.nfp_value },
              })
            );
          }
          //News Language
          const newsLanguage = editData.properties.find(
            (prop) => prop.nfp_field_name === 'language'
          );
          if (newsLanguage?.nfp_value) {
            dispatch(
              setFilterValue(selectedItem, 'language', {
                value: newsLanguage.nfp_value,
              })
            );
          }

          // News Issue Date (maps to NewsDateSelection)
          const issueDate = editData.properties.find(
            (prop) => prop.nfp_field_name === 'date_created'
          );

          if (issueDate?.nfp_value) {
            let dateValue;

            if (issueDate.nfp_criteria === 'before') {
              const match = issueDate.nfp_value.match(/(\d+)\s+(\w+)/);
              if (match) {
                const [, selectionValue, timeUnit] = match;
                dateValue = {
                  selectedDateRange: DATE_RANGE_OPTIONS.find(
                    (option) => option.value === 'before'
                  ),
                  selectedDateSelection: DATE_SELECTION_OPTIONS.find(
                    (option) => option.value === timeUnit
                  ),
                  selectionValue: selectionValue,
                };
              }
            } else if (issueDate.nfp_criteria === 'today') {
              dateValue = {
                selectedDateRange: DATE_RANGE_OPTIONS.find(
                  (option) => option.value === issueDate.nfp_criteria
                ),
                startDate: new Date().toISOString(),
                endDate: new Date().toISOString(),
              };
            }
            else if (issueDate.nfp_value === 'all_dates') {
              dateValue = {
                selectedDateRange: DATE_RANGE_OPTIONS.find(
                  (option) => option.value === 'all_dates'
                ),
              };
            }
            else if (issueDate.nfp_criteria === 'date_range' || issueDate.nfp_criteria === 'all_dates') {
              // Handle date range case - parse JSON string with from/to dates
              try {
                const dateRangeData = JSON.parse(issueDate.nfp_value);
                if (dateRangeData.from && dateRangeData.to) {
                  // Convert MM/DD/YYYY to ISO format for consistency
                  const convertToISO = (dateStr) => {
                    const [month, day, year] = dateStr.split('/');
                    return new Date(year, month - 1, day).toISOString();
                  };

                  dateValue = {
                    selectedDateRange: DATE_RANGE_OPTIONS.find(
                      (option) => option.value === 'date_range'
                    ),
                    startDate: convertToISO(dateRangeData.from),
                    endDate: convertToISO(dateRangeData.to),
                  };
                }
              } catch (error) {
                console.error('Error parsing date range JSON:', error);
              }
            }

            if (dateValue) {
              dispatch(setFilterValue(selectedItem, 'news_date', dateValue));
            }
          }

          // News Provider (maps to ProviderSelection)
          const newsProvider = editData.properties.find(
            (prop) => prop.nfp_field_name === 'provider'
          );
          if (newsProvider?.nfp_value) {
            dispatch(
              setFilterValue(selectedItem, 'provider', {
                selectedProviders: newsProvider.nfp_value.split(',').map(Number),
              })
            );
          }

          // News Status (maps to status filter)
          const newsStatus = editData.properties.find(
            (prop) => prop.nfp_field_name === 'news_status'
          );
          if (newsStatus?.nfp_value) {
            dispatch(
              setFilterValue(selectedItem, 'status', {
                selectedStatus: {
                  value: newsStatus.nfp_value.split(',')
                    .map(Number)
                },
              })
            );
          }

          // News Priority (maps to PrioritySelection)
          const newsPriority = editData.properties.find(
            (prop) => prop.nfp_field_name === 'priority'
          );
          if (newsPriority?.nfp_value) {
            const priorityArray = newsPriority.nfp_value.split(',').map(Number);
            const maxPriority = Math.max(...priorityArray);
            let priorityValue;

            priorityValue = NEWS_PRIORITY_OPTIONS.find(
              (option) =>
                option.value === (NEWS_PRIORITY_MAP[maxPriority] || 'medium')
            );

            dispatch(
              setFilterValue(selectedItem, 'priority', {
                selectedPriority: { value: priorityValue, label: priorityValue },
              })
            );
          }

          // Total Number of Records (maps to FilterDisplaySelection)
          const totalRecords = editData.properties.find(
            (prop) => prop.nfp_field_name === 'total_number_of_records'
          );
          const textNewsDisplay = editData.properties.find(
            (prop) => prop.nfp_field_name === 'text_news_display'
          );

          const newsSortBy = editData.properties.find(
            (prop) => prop.nfp_field_name === 'sort_by'
          );

          if (totalRecords?.nfp_value || textNewsDisplay?.nfp_value || newsSortBy?.nfp_value) {
            dispatch(
              setFilterValue(selectedItem, 'filter_display', {
                totalRecords: totalRecords?.nfp_value || '',
                displayRecords: textNewsDisplay?.nfp_value || '',
                sortBy: newsSortBy?.nfp_value || 'date_created',
                sortOrder: newsSortBy?.nfp_criteria.toLowerCase() || 'asc',
              })
            );
          }

          // Text Condition (maps to TextConditionSelection)
          const textCondition = editData.properties.find(
            (prop) => prop.nfp_field_name === 'text_condition'
          );
          if (textCondition?.nfp_value) {
            try {
              const conditionData = JSON.parse(textCondition.nfp_value);
              if (conditionData.text && conditionData.color) {
                dispatch(
                  setFilterValue(selectedItem, 'text_condition', [
                    {
                      id: Date.now(),
                      field1: conditionData.color,
                      field2: conditionData.text,
                    },
                  ])
                );
              }
            } catch (error) {
              console.error('Error parsing text condition:', error);
            }
          }

          // Word Count (maps to WordsCountSelection)
          const wordCount = editData.properties.find(
            (prop) => prop.nfp_field_name === 'word_count'
          );
          if (wordCount?.nfp_value && wordCount?.nfp_criteria) {
            try {
              const countData = JSON.parse(wordCount.nfp_value);
              let wordCountValue;

              const componentCriteria =
                CRITERIA_MAPPING[wordCount.nfp_criteria] ||
                wordCount.nfp_criteria;

              if (
                wordCount.nfp_criteria === 'between' &&
                countData.min !== undefined &&
                countData.max !== undefined
              ) {
                wordCountValue = {
                  conditionType: CONDITION_TYPE_OPTIONS.find(
                    (option) => option.value === componentCriteria
                  ),
                  lowerValue: countData.min,
                  upperValue: countData.max,
                };
              }

              if (wordCountValue) {
                dispatch(
                  setFilterValue(selectedItem, 'words_count', wordCountValue)
                );
              }
            } catch (error) {
              console.error('Error parsing word count:', error);
            }
          }

          // Publication/Section filter handling
          const publication = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'art_publication' ||
              prop.fp_field_name === 'img_publication'
          );
          const section = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'art_section' ||
              prop.fp_field_name === 'img_section'
          );

          if (publication || section) {
            dispatch(
              setFilterValue(selectedItem, 'publication_section', {
                selectedPublication: publication?.fp_value
                  ? { value: Number(publication.fp_value) }
                  : null,
                selectedSection: section?.fp_value
                  ? {
                    value: normalizeToArray(section.fp_value).filter(item => item !== "")
                  }
                  : { value: [] },
              })
            );
          }

          // Author and Role handling
          const author = editData.properties.find(
            (prop) => prop.fp_field_name === 'article_author'
          );
          const authorRole = editData.properties.find(
            (prop) => prop.fp_field_name === 'author_role'
          );
          const authorCreator = editData.properties.find(
            (prop) => prop.fp_field_name === 'article_creator'
          );

          if (author?.fp_value || authorRole?.fp_value || authorCreator?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'article_author', {
                selectedAuthor: author?.fp_value
                  ? normalizeToArray(author.fp_value).map((id) => Number(id))
                  : [],
                selectedRole: authorRole?.fp_value
                  ? normalizeToArray(authorRole.fp_value).map((id) => Number(id))
                  : [],
                selectedCreator: authorCreator?.fp_value
                  ? normalizeToArray(authorCreator.fp_value).map((id) => Number(id))
                  : [],
              })
            );
          }

          // Assigned to handling
          const assignedTo = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'art_assigned_to' ||
              prop.fp_field_name === 'img_assign_to'
          );
          if (assignedTo?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'assigned_to', {
                selectedAssignedTo: assignedTo?.fp_value
                  ? normalizeToArray(assignedTo.fp_value).map((id) => Number(id))
                  : [],
              })
            );
          }

          // Checkin/Checkout handling
          const checkin = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'checkin' ||
              prop.fp_field_name === 'postponed'
          );
          if (checkin?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'checkin_checkout', {
                selectedCheckin: checkin?.fp_value || '',
                selectedRole: [],
              })
            );
          }

          // Handle checkout role selection with improved readability and error handling
          // const checkoutProperty = editData.properties.find(
          //   (prop) => prop.fp_field_name === 'checkout'
          // );
          const checkoutRoleProperty = editData.properties.find(
            (prop) => prop.fp_field_name === 'checkout_checkin_postponed_role'
          );

          // Only dispatch if both checkout and role properties exist and have values
          if (
            // checkoutProperty?.fp_value && 
            checkoutRoleProperty?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'checkin_checkout', {
                selectedCheckin: 'checkout',
                selectedRole: normalizeToArray(checkoutRoleProperty.fp_value).map(role => String(role)),
              })
            );
          }

          // Flag handling
          const flag = editData.properties.find(
            (prop) =>
              prop.fp_field_name === 'flag' ||
              prop.fp_field_name === 'articles_flags'
          );
          if (flag?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'story_flag', {
                flag: { value: Number(flag.fp_value) },
              })
            );
          }

          // Page number handling
          const targetPage = editData.properties.find(
            (prop) => prop.fp_field_name === 'target_page'
          );
          if (targetPage?.fp_value) {
            dispatch(
              setFilterValue(selectedItem, 'page_numbers', {
                pageNumber: { value: targetPage.fp_value },
              })
            );
          }

          // Extract access roles from roles_filter or roles_filter1
          let accessRoles = [];
          const rolesFilter = editData.properties.find(
            (prop) => prop.fp_field_name === 'roles_filter' && prop.fp_value
          );

          if (rolesFilter?.fp_value) {
            accessRoles = rolesFilter?.fp_value?.map((role) => Number(role));
            setFormData((prevState) => ({
              ...prevState,
              access_roles: accessRoles,
            }));
          }
        }


        // Prepare filter_type if needed
        let filterTypeOption = null;
        if (editData.filter_type && selectedItem === 'news') {
          filterTypeOption = filterOptions.find(option => option.value === editData?.filter_type);
        }

        setFormData({
          title: editData?.title || '',
          access_type: editData?.access_type || 'PRIVATE',
          type: editData?.type || 'text',
          access_roles: editData.
            access_roles.map((role) => ({ value: role.RoleID, label: role.Name })) || [],
          id: editData?.id,
          properties: editData?.properties || [],
          is_visible: editData?.is_visible || false,
          is_default: editData?.is_default || false,
          filter_type: filterTypeOption || { label: 'Text', value: 'TEXT' },
        });

        // Generate filter chips based on editData properties
        await generateFilterChipsFromEditData(editData, selectedItem, users, dropdownData);
      }
    };

    initializeEditData();
  }, [
    isEdit,
    editData,
    selectedItem,
    dispatch,
    generateFilterChipsFromEditData,
    users,
    dropdownData,
  ]);

  const handleTypeChange = (e) => {
    setFormData({ ...formData, filter_type: e.target.value });
  };

  console.log(editData, "editData xx");
  console.log(formData, "formData xx 123");
  const steps = [
    {
      content: (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <UiComponents.CustomInput
            placeholder="e.g. News Article"
            variant="outlined"
            label="Name"
            size="large"
            id={`${selectedItem}-name`}
            fullWidth
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
            {selectedItem === 'news' &&
              <Box>
                <Typography
                  variant="body1"
                  fontWeight={700}
                  sx={{ color: palette.variables.greyishBlue }}
                >
                  Type
                </Typography>
                <UiComponents.CustomSelect
                  size="large"
                  // filter_type
                  value={formData?.filter_type || { label: 'Text', value: 'TEXT' }}
                  options={[
                    { label: 'Text', value: 'TEXT' },
                    { label: 'Image', value: 'IMAGES' },
                    { label: 'Text Images', value: 'TEXT_AND_IMAGES' },
                  ]}
                  onChange={handleTypeChange}
                />
              </Box>}
            <Box>
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{ color: palette.variables.greyishBlue }}
              >
                Privilege
              </Typography>
              <UiComponents.CustomRadio
                label=""
                size="large"
                options={[
                  { label: 'Private', value: 'PRIVATE' },
                  { label: 'Public', value: 'PUBLIC' },
                ]}
                id={`${selectedItem}-privilege`}
                defaultValue="PRIVATE"
                value={formData.access_type}
                name="privilege"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    access_type: e.target.value,
                    access_roles: [],
                  })
                }
                row
              />
            </Box>
          </Box>
          {console.log(formData, "formData 123 xx")}
          {formData.access_type === 'PUBLIC' && (
            <Box>
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{ color: palette.variables.greyishBlue }}
                mb={3}
              >
                Role
              </Typography>
              {/* select all checkbox */}
              {/* <UiComponents.CustomCheckbox
                label="Select All"
                checked={formData.access_roles.length === groupOptions.length}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData({
                      ...formData,
                      access_roles: groupOptions.map((role) => ({
                        label: role.name,
                        value: role.id,
                      })),
                    });
                  } else {
                    setFormData({ ...formData, access_roles: [] });
                  }
                }}
              /> */}
              <UiComponents.CustomSelect
                label=""
                size="large"
                name="access_roles"
                isMultiple={true}
                options={groupOptions.map((role) => ({
                  label: role.name,
                  value: role.id,
                }))}
                value={formData.access_roles}
                onChange={({ target }) => {
                  setFormData({ ...formData, access_roles: target?.value });
                }}
                fullWidth
              />
            </Box>
          )}
        </Box>
      ),
    },
    {
      content: (
        <FilterStartEndContent
          selectedItem={selectedItem}
          filterValues={selectedData}
          formData={formData}
          setFormData={setFormData}
        />
      ),
    },
  ];


  const handleAddContent = async () => {
    try {
      setLoading(true);
      let payload;
      console.log(formData, selectedItem, selectedData, "formData before payload xx");
      if (isEdit) {

        const basePayload =
          payloadMap[selectedItem]?.(
            {
              ...formData,
              access_roles: formData?.access_roles?.map((role) => role.value),
              filter_type: formData?.filter_type?.value || 'TEXT',
            },
            selectedData,
            selectedItem
          ) ||
          MEDIA_PAYLOAD(
            {
              ...formData,
              access_roles: formData?.access_roles?.map((role) => role.value),
            },
            selectedData,
            selectedItem
          );

        payload = {
          ...basePayload,
          actions: [
            {
              ...basePayload.actions[0],
              action: 'edit',
              data: {
                ...basePayload.actions[0].data,
                id: editData.id,
                is_visible:
                  editData.is_visible !== undefined
                    ? editData.is_visible
                    : true,
                is_default:
                  editData.is_default !== undefined
                    ? editData.is_default
                    : false,
              },
            },
          ],
        };
      } else {
        payload =
          payloadMap[selectedItem]?.(
            {
              ...formData,
              access_roles: formData?.access_roles?.map((role) => role.value),
              filter_type: formData?.filter_type?.value || 'TEXT',
            },
            selectedData,
            selectedItem
          ) ||
          MEDIA_PAYLOAD(
            {
              ...formData,
              access_roles: formData?.access_roles?.map((role) => role.value),
            },
            selectedData,
            selectedItem
          );
      }
      console.log(formData, "formData xx");
      console.log(payload, "payload xx");
      console.log(selectedData, "selectedData xxx qweqwe");

      const response = await postApiCallSafe(
        endPoints.stories.filtersOperation,
        payload
      );
      if (response.success) {
        if (isEdit && updateStoriesOnEdit) {
          updateStoriesOnEdit({ id: editData.id, title: formData.title });
        } else {
          dispatch(fetchStoriesFiltersThunk());
          await refetchItems();
        }
        if (activeFilterId === formData.id && isEdit) {
          fetchStories();
        }
        toast.success(
          isEdit ? 'Filter updated successfully' : 'Content added successfully'
        );
      } else {
        toast.error(response.message || 'Something went wrong');
      }
    } catch (error) {
      toast.error(
        `Error ${isEdit ? 'updating' : 'adding'} content: ${error.message || 'Unknown error'
        }`
      );
    } finally {
      if (isEdit) {
        dispatch(setEditManageStoriesFilters(null));
      }
      handleClose();
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleAddContent();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
    dispatch(resetAllFilters());
  };

  return (
    <Box>
      {loading ?
        <Box
          sx={{
            width: '100%',
            minHeight: '200px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CircularProgress />
        </Box> : <>
          <Typography variant="h5">{steps[currentStep].label}</Typography>
          {steps[currentStep].content}
          <Box
            sx={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}
          >
            <Button
              variant="outlined"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={loading || formData.title === ''}
            >
              {currentStep === steps.length - 1
                ? isEdit
                  ? 'Update'
                  : 'Save'
                : 'Next'}
            </Button>
          </Box>
        </>
      }

    </Box>
  );
};

AddNewContent.propTypes = {
  users: PropTypes.array,
  handleClose: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
  refetchItems: PropTypes.func,
  updateStoriesOnEdit: PropTypes.func,
};

AddNewContent.defaultProps = {
  isEdit: false,
};

export default AddNewContent;
