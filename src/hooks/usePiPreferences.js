import { useFormik } from 'formik';
import { useState, useCallback } from 'react';
import * as Yup from 'yup';

export const usePiPreferences = () => {
  const [menuData, setMenuData] = useState({});
  const [formData, setFormData] = useState({});
  
  const validationSchema = Yup.object().shape({
    template: Yup.object().required('Template is required'),
  });

  const formik = useFormik({
    initialValues: {
      template: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      try {
        console.log('Save Pi Preferences:', { ...values, ...formData, menuData });
        // API call would go here
        return { success: true };
      } catch (error) {
        console.error('Save failed:', error);
        return { success: false, error };
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleMenuDataChange = useCallback((key, field, value) => {
    setMenuData((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  }, []);

  const handleFormDataChange = useCallback((field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const resetForm = useCallback(() => {
    formik.resetForm();
    setMenuData({});
    setFormData({});
  }, [formik]);

  return {
    formik,
    menuData,
    formData,
    handleMenuDataChange,
    handleFormDataChange,
    resetForm,
  };
}; 