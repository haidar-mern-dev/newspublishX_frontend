import { Box, CircularProgress, Grid } from "@mui/material";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { addAiStylebook, generatePrompt, updateAiStylebook } from "../../../../api/admin";
import { PATHS } from "../../../../routes/routePaths";
import Header from "../../../common/Header";
import { CustomButton, CustomInput, CustomTextarea } from "../../../ui";

const AddEditAiStyleBook = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { editData, isEdit } = location.state || { isEdit: false };

  const breadCrumbs = [
    { label: 'Settings', to: PATHS.ADMIN_PAGE },
    { label: 'Ai Stylebook', to: PATHS.AI_STYLEBOOK },
    { label: `${isEdit ? 'Edit' : 'Add'} Ai Stylebook` },
  ];
  const [loading, setLoading] = useState(false);
  const initialFormData = {
    title: '',
    content: '',
    prompt: '',
  };
  const [formData, setFormData] = useState(initialFormData);
  const [contentLoading, setContentLoading] = useState(false);
  const [errors, setErrors] = useState({
    title: '',
    content: '',
    prompt: '',
  });

  useEffect(() => {
    if (isEdit && editData) {
      setFormData(editData);
    } else {
      setFormData(initialFormData);
    }
  }, [editData, isEdit]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleSave = async () => {
    // Validate required fields
    const newErrors = {
      title: '',
      content: '',
      prompt: '',
    };
    let hasError = false;

    if (!formData.title?.trim()) {
      newErrors.title = 'Stylebook Title is required';
      hasError = true;
    }
    if (!formData.content?.trim()) {
      newErrors.content = 'Stylebook Content is required';
      hasError = true;
    }
    if (!formData.prompt?.trim()) {
      newErrors.prompt = 'Final Prompt is required';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setErrors({
      title: '',
      content: '',
      prompt: '',
    });

    setLoading(true);
    try {
      let response;
      if (isEdit) {
        response = await updateAiStylebook(formData);
      } else {
        response = await addAiStylebook(formData);
      }
      if (response?.success) {
        toast.success(
          isEdit ? 'AI stylebook updated successfully!'
            : 'New AI stylebook added successfully!'
        );
        setFormData(initialFormData);
        navigate(PATHS.AI_STYLEBOOK, { state: { shouldRefresh: true } });
      } else {
        console.error(
          isEdit ? 'Failed to update AI stylebook:'
            : 'Failed to add new AI stylebook:',
          response.message
        );
        toast.error(response.message || 'Operation failed');
      }
    } catch (error) {
      console.error(
        isEdit ? 'Error updating AI stylebook:'
          : 'Error adding new AI stylebook:',
        error
      );
      toast.error(isEdit ? 'Failed to update AI stylebook'
        : 'Failed to add new AI stylebook');
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePrompt = async () => {
    setContentLoading(true);
    try {
      const response = await generatePrompt({ content: formData.content });
      if (response?.success) {
        toast.success('Prompt generated successfully!');
        setFormData({ ...formData, prompt: response.data?.text });
      } else {
        toast.error(response?.message || 'Failed to generate prompt');
      }
    } catch (error) {
      console.error('Error generating prompt ', error);
      toast.error('Failed to generate prompt');
    } finally {
      setContentLoading(false);
    }
  }

  return (
    <>
      <Header
        title="Ai Stylebook"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />
      <Box
        sx={{
          background: "white",
          padding: "12px 20px",
          marginBottom: "16px",
          boxShadow: 'none'
        }}>
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              width: '100%',
              maxWidth: '1500px',
              '@media (min-width:2400)': {
                width: '60%',
              },
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <CustomInput
                  label="Stylebook Title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  error={!!errors.title}
                  helperText={errors.title}
                />
              </Grid>
              <Grid item xs={12}>
                <CustomTextarea
                  label="Stylebook Content"
                  type="text"
                  name="content"
                  multiline={false}
                  minRows={10}
                  value={formData.content}
                  disabled={contentLoading}
                  onChange={handleInputChange}
                  required
                  error={!!errors.content}
                  helperText={errors.content}
                />
                <Box sx={{ display: 'flex', mt: 2, justifyContent: 'flex-end' }}>
                  <CustomButton disabled={formData.content === ''} onClick={() => handleGeneratePrompt()} variant="outlined" size="small" color="secondary">Generate Enhanced Prompt</CustomButton>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <CustomTextarea
                  label="Final Prompt"
                  type="text"
                  name="prompt"
                  minRows={10}
                  value={formData.prompt}
                  onChange={handleInputChange}
                  required
                  error={!!errors.prompt}
                  helperText={errors.prompt}
                />
              </Grid>
            </Grid>
            <Box
              className="formActions"
              sx={{
                position: 'sticky',
                bottom: 0,
                backgroundColor: '#fff',
                padding: '5px 0px 24px  0px',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                width: '100%',
              }}
            >
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                disabled={loading}
                onClick={handleSave}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Save'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </>
  )
}

export default AddEditAiStyleBook