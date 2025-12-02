import { useFormik } from 'formik';
import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { addAuthor, updateAuthor, getAuthorData } from '../api/admin';

const AUTHOR_TYPES = [
  { value: 1, label: 'Internal' },
  { value: 2, label: 'External' },
];

const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/jpg'];
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

// Replace the existing schema/validation (Scribe/Yup) with this validate function
const validate = (values) => {
  const errors = {};
  console.log(values);
  // required: name

  // internal author must pick an existing user (authorName should be { value, label })
  if (!values.authorTitle || String(values.authorTitle).trim() === '') {
    errors.authorTitle = 'Name is required';
  }

  // required: email + simple format check
  if (!values.email || String(values.email).trim() === '') {
    errors.email = 'Email is required';
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = 'Enter a valid email address';
  }

  // required: channels (array or selection)
  if (
    !values.channel ||
    (Array.isArray(values.channel) && values.channel.length === 0)
  ) {
    errors.channel = 'Please select at least one channel';
  }
  if (values.type?.value === 1) {
    if (
      !values.authorName ||
      (typeof values.authorName === 'object' &&
        Object.keys(values.authorName).length === 0)
    ) {
      errors.authorName = 'Please select an author name';
    }
  }
  if (values.type?.value === 2) {
    if (!values.firstName || String(values.firstName).trim() === '') {
      errors.firstName = 'First name is required for external authors';
    }
    if (!values.lastName || String(values.lastName).trim() === '') {
      errors.lastName = 'Last name is required for external authors';
    }
  }

  // NOTE: other fields MUST be optional — do NOT add `errors` entries for them here.
  // e.g. bio, avatar, organization, country, sections, etc. are intentionally left optional.

  return errors;
};

export const useAuthorForm = ({
  isEdit,
  authorData,
  onFormSubmitSuccess,
  sectionIds,
}) => {
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState(null);
  const [isLoadingAuthor, setIsLoadingAuthor] = useState(false);
  const [pendingSectionId, setPendingSectionId] = useState(null);

  const formik = useFormik({
    initialValues: {
      type: AUTHOR_TYPES[0],
      email: '',
      authorName: {},
      firstName: '',
      lastName: '',
      telephone: '',
      authorInitial: '',
      mobile: '',
      twitter: '',
      channel: [],
      country: {},
      section: {},
      authorTitle: '',
      organization: {},
      description: '',
    },
    validate, // <-- use the new validate function
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      try {
        const payload = {
          type: values.type?.label,
          author_initial: values.authorInitial,
          author_title: values.authorTitle,
          channel_ids: values.channel.map((c) => c.value),
          section_id: values.section?.value,
          organizational_unit_id: values.organization?.value,
          description: values.description,
          telephone: values.telephone,
          mobile: values.mobile,
          twitter: values.twitter,
        };

        if (values.type?.value === 1) {
          payload.user_id = values.authorName?.value;
        } else {
          payload.firstname = values.firstName;
          payload.lastname = values.lastName;
        }

        if (values.email) payload.email = values.email;
        if (values.country?.value) payload.country_id = values.country.value;

        let response;
        if (files.length > 0) {
          const formData = new FormData();
          Object.keys(payload).forEach((key) => {
            if (Array.isArray(payload[key])) {
              payload[key].forEach((item, index) =>
                formData.append(`${key}[${index}]`, item)
              );
            } else {
              formData.append(key, payload[key]);
            }
          });
          formData.append('avatar', files[0]);

          if (isEdit && authorData?.a_id) {
            formData.append('author_id', authorData.a_id);
            response = await updateAuthor(formData);
          } else {
            response = await addAuthor(formData);
          }
        } else {
          if (isEdit && authorData?.a_id) {
            response = await updateAuthor({
              ...payload,
              author_id: authorData.a_id,
            });
          } else {
            response = await addAuthor(payload);
          }
        }
        if (response?.success) {
          toast.success(
            `Author ${isEdit ? 'updated' : 'created'} successfully`
          );
          resetForm();
          setPreview(null);
          setFiles([]);
          if (onFormSubmitSuccess) onFormSubmitSuccess(response?.data);
        } else {
          toast.error(
            response?.message ||
              `Failed to ${isEdit ? 'update' : 'create'} author`
          );
        }
      } catch (error) {
        console.error('Error saving author:', error);
        toast.error(`Failed to ${isEdit ? 'update' : 'create'} author`);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const validateFile = (file) => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      toast.error('Only JPEG, PNG, and JPG formats are allowed.');
      return false;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error('Maximum file size is 2MB.');
      return false;
    }
    return true;
  };

  const uploadFiles = useCallback((selectedFiles) => {
    if (selectedFiles.length !== 1 || !validateFile(selectedFiles[0])) return;
    const file = selectedFiles[0];
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.onerror = () => toast.error('Error reading file');
    reader.readAsDataURL(file);
  }, []);

  const handleFileChange = useCallback(
    (selectedFiles) => {
      setFiles(selectedFiles);
      uploadFiles(selectedFiles);
    },
    [uploadFiles]
  );

  const populateAuthorData = useCallback((author) => {
    if (!author) return;
    try {
      const isInternal = author.a_type === 1;

      // Store section_id for later lookup when sectionIds becomes available
      if (author.section_id) {
        setPendingSectionId(author.section_id);
      }

      const mappedValues = {
        type: isInternal ? AUTHOR_TYPES[0] : AUTHOR_TYPES[1],
        authorInitial: author.a_initial || '',
        channel:
          author.publications?.map((p) => ({
            value: p.PUB_ID,
            label: p.PUB_NAME,
          })) || [],
        authorTitle:
          author.author_title || author.a_extra_fields?.author_title || '',
        organization: author.organization_unit
          ? {
              value: author.organization_unit.ou_id,
              label: author.organization_unit.ou_name,
            }
          : {},
        description: author.a_description || '',
        country: author.country
          ? { value: author.country.CountryID, label: author.country.Name }
          : {},
        section: {}, // Will be populated when sectionIds loads
      };

      if (isInternal) {
        Object.assign(mappedValues, {
          authorName: author.user
            ? { value: author.user.USERID, label: author.user.name }
            : {},
          email: author.a_email || author.a_ext_author_email || '',
          telephone: author.a_telephone || author.a_ext_author_telephone || '',
          mobile: author.a_mobile || author.a_ext_author_mobile || '',
          twitter: author.a_twitter || author.a_ext_author_twitter || '',
        });
      } else {
        Object.assign(mappedValues, {
          firstName: author.a_external_firstname || '',
          lastName: author.a_external_lastname || '',
          email: author.a_ext_author_email || '',
          telephone: author.a_ext_author_telephone || '',
          mobile: author.a_ext_author_mobile || '',
          twitter: author.a_ext_author_twitter || '',
        });
      }
      formik.setValues((prev) => ({ ...prev, ...mappedValues }));
      if (author.avatar) setPreview(author.avatar);
    } catch (error) {
      console.error('Error populating author data:', error);
      toast.error('Failed to load author data');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchAuthorData = useCallback(
    async (authorId) => {
      if (!authorId) return;
      setIsLoadingAuthor(true);
      try {
        const response = await getAuthorData({ author_id: authorId });
        if (response?.data) {
          populateAuthorData(response.data);
        } else {
          toast.error('Failed to load author details');
        }
      } catch (error) {
        console.error('Error fetching author details:', error);
        toast.error('Failed to load author details');
      } finally {
        setIsLoadingAuthor(false);
      }
    },
    [populateAuthorData]
  );

  useEffect(() => {
    if (isEdit) {
      if (authorData?.a_id) {
        fetchAuthorData(authorData.a_id);
      } else if (authorData) {
        populateAuthorData(authorData);
      }
    } else {
      formik.resetForm();
      setPreview(null);
      setFiles([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEdit, authorData, fetchAuthorData, populateAuthorData]);

  useEffect(() => {
    if (sectionIds?.length > 0 && pendingSectionId) {
      const foundSection = sectionIds.find(
        (s) => s.SEC_ID === pendingSectionId
      );
      if (foundSection) {
        formik.setFieldValue('section', {
          value: foundSection.SEC_ID,
          label: foundSection.SEC_NAME,
        });
        setPendingSectionId(null);
      }
    }
  }, [sectionIds, pendingSectionId]);

  return {
    formik,
    files,
    preview,
    isLoadingAuthor,
    handleFileChange,
    AUTHOR_TYPES,
  };
};
