import { useFormik } from 'formik';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getAdminChannelsList, getStoryCategoriesList } from '../api/admin';
import { createContentType, updateContentType, showContentType } from '../api/manageContentType';
import { useError } from '../contexts/ErrorContext';
import { PATHS } from '../routes/routePaths';
import {
  mapValidationsToFormFields,
  mapAllowedPublicationsToForm,
  mapVisibleComponentsToForm,
  buildSubmitPayload,
  defaultCustomFields,
} from './contentTypeFormUtils';

export const useContentTypeForm = (id, isEdit) => {
  const navigate = useNavigate();
  const { handleApiError } = useError();
  const [editItem, setEditItem] = useState(null);
  const [channels, setChannels] = useState([]);
  const [customFields, setCustomFields] = useState(defaultCustomFields);
  const [storyCategories, setStoryCategories] = useState([]);
  const channelsFetchedRef = useRef(false);
  const categoriesFetchedRef = useRef(false);

  // Fetch channels for allowed publications
  useEffect(() => {
    if (channelsFetchedRef.current) return;
    channelsFetchedRef.current = true;
    const fetchChannels = async () => {
      const response = await getAdminChannelsList(handleApiError);
      if (response?.success) {
        setChannels(response?.data || []);
      }
    };
    fetchChannels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load content type data for editing
  useEffect(() => {
    const loadContentType = async () => {
      if (!isEdit) return;
      try {
        const res = await showContentType({ id });
        if (res?.success) {
          setEditItem(res?.data);
        }
      } catch {
        // ignore
      }
    };
    loadContentType();
  }, [id, isEdit]);

  // Fetch story categories for custom fields
  useEffect(() => {
    if (categoriesFetchedRef.current) return;
    categoriesFetchedRef.current = true;
    const fetchCategories = async () => {
      const res = await getStoryCategoriesList(handleApiError);
      if (res?.success) {
        setStoryCategories(res.data || []);
      }
    };
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Merge categories with edit custom fields when available
  useEffect(() => {
    if (!Array.isArray(storyCategories) || storyCategories.length === 0) return;

    const base = storyCategories.map((c) => ({
      story_category_id: Number(c.ac_id),
      label: c.ac_value,
      enabled: false,
      mandatory: false,
    }));

    if (Array.isArray(editItem?.custom_fields) && editItem.custom_fields.length > 0) {
      const editMap = new Map(
        editItem.custom_fields.map((cf) => [
          Number(cf.story_category?.ac_id ?? cf.story_category_id),
          {
            enabled: Boolean(cf.enabled),
            mandatory: Boolean(cf.mandatory),
            label: cf.story_category?.ac_value,
          },
        ])
      );

      setCustomFields(
        base.map((item) =>
          editMap.has(item.story_category_id)
            ? { ...item, ...editMap.get(item.story_category_id) }
            : item
        )
      );
    } else {
      setCustomFields(base);
    }
  }, [storyCategories, editItem]);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await getStoryCategoriesList(handleApiError);
      if (res?.success) {
        const base = (res.data || []).map((c) => ({
          story_category_id: Number(c.ac_id),
          label: c.ac_value,
          enabled: false,
          mandatory: false,
        }));

        if (editItem?.custom_fields?.length) {
          const editMap = new Map(
            editItem.custom_fields.map((cf) => [
              Number(cf.story_category_id),
              { enabled: Boolean(cf.enabled), mandatory: Boolean(cf.mandatory) },
            ])
          );
          setCustomFields(
            base.map((item) =>
              editMap.has(item.story_category_id)
                ? { ...item, ...editMap.get(item.story_category_id) }
                : item
            )
          );
        } else {
          setCustomFields(base);
        }
      }
    };
    fetchCategories();
  }, [handleApiError, editItem]);

  // Custom field toggle functions
  const moveToActive = (storyCategoryId) => {
    setCustomFields(prev => prev.map(cf => 
      cf.story_category_id === storyCategoryId ? { ...cf, enabled: true } : cf
    ));
  };

  const moveToInactive = (storyCategoryId) => {
    setCustomFields(prev => prev.map(cf => 
      cf.story_category_id === storyCategoryId ? { ...cf, enabled: false } : cf
    ));
  };

  // Formik configuration
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: editItem?.ct_name || '',
      secondaryName: editItem?.ct_secondary_name || '',
      editor_type: editItem?.editor_type
        ? { value: editItem.editor_type, label: editItem.editor_type }
        : '',
      allowedPublications: mapAllowedPublicationsToForm(editItem?.allowed_publications, channels),
      visible_components: mapVisibleComponentsToForm(editItem?.visible_components),
      ...mapValidationsToFormFields(editItem?.validations),
    },
    onSubmit: async (values) => {
      const payload = buildSubmitPayload(values, customFields, isEdit, id);

      try {
        if (isEdit && id) {
          const res = await updateContentType(payload, handleApiError);
          if (res?.success) {
            toast.success(res?.message || 'Updated successfully');
            navigate(PATHS.MANAGE_CONTENT_TYPES);
          }
        } else {
          const res = await createContentType(payload);
          if (res?.success) {
            toast.success(res?.message || 'Created successfully');
            navigate(PATHS.MANAGE_CONTENT_TYPES);
          }
        }
      } catch (error) {
        toast.error(error?.message || 'Something went wrong');
      }
    },
  });

  return {
    formik,
    channels,
    customFields,
    moveToActive,
    moveToInactive,
  };
};
