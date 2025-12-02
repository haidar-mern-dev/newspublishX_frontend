import dayjs from 'dayjs';
import { useFormik } from 'formik';
import * as Yup from 'yup';

export const usePrepareStoryForm = (initialData) => {
  const formik = useFormik({
    initialValues: {
      articleName: initialData?.A_NAME || '',
      publication: initialData?.publication?.PUB_ID || '',
      section: initialData?.section?.SEC_ID || '',
      Subsection: initialData?.subsection?.subs_id || '',
      issueData: dayjs(initialData?.A_ISSUEDATE) || '',
      assignedTo: initialData?.A_ASSIGNEDTO || '',
      assignedBy: '',
      articlesFlags: initialData?.flag || '',
      status: initialData?.status?.STA_ID || '',
      storyType: initialData?.content_type?.ct_id || '',
      Keywords: '',
    },
    validationSchema: Yup.object({
      articleName: Yup.string().required('Article Name is required'),
      publication: Yup.number().required('Publication type is required'),
      section: Yup.number().required('Section is required'),
      Subsection: Yup.number().required('Subsection is required'),
      issueData: Yup.date().required('Issue Date is required'),
      assignedTo: Yup.string().required('Assigned to is required'),
      assignedBy: Yup.string().required('Assigned by is required'),
      articlesFlags: Yup.string().required('Flag is required'),
      status: Yup.number().required('Status is required'),
      storyType: Yup.string().required('Story Type is required'),
      Keywords: Yup.string().required('Keywords is required'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      try {
        // Form submission logic will be handled by the component
        console.log('Form values:', values);
      } catch (error) {
        console.error('Error submitting form:', error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return formik;
}; 