import { Box, CircularProgress, Container } from '@mui/material';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { getCompanyDetails, updateCompanyDetails } from '../../../api/admin';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import {
  formatCompanyDetailsFormState,
  buildCompanyDetailsPayload,
} from '../../../utils/admin/adminUtils';
import { COMPANY_FIELDS } from '../../../utils/constants/AdminConstants';
import Header from '../../common/Header';
import { CustomButton, CustomInput, CustomTextarea } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Company Details', to: PATHS.MY_COMPANY_DETAILS },
];

const CompanyDetails = () => {
  const [formState, setFormState] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { handleApiError } = useError();

  const handleChange = (name, value) => {
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!formState.name || String(formState.name).trim() === '') {
      toast.error('Name is required');
      return;
    }
    const payload = buildCompanyDetailsPayload(formState);
    setIsSaving(true);
    const response = await updateCompanyDetails(payload, handleApiError);
    setIsSaving(false);
    if (response?.success) {
      toast.success('Company details updated successfully!');
    }
  };

  useEffect(() => {
    const fetchCompanyDetails = async () => {
      setIsLoading(true);
      const res = await getCompanyDetails(null, handleApiError);
      if (res?.success) {
        setFormState(formatCompanyDetailsFormState(res.data));
      } else {
        toast.error('Failed to fetch company details');
      }
      setIsLoading(false);
    };
    fetchCompanyDetails();
  }, []);
  if (isLoading) {
    return (
      <Box
        sx={{
          position: 'absolute',
          top: 10,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(255, 255, 255, 0.7)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Header
        title="Company Detail"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />
      <Container
        className="mainConnect"
        sx={{
          padding: '24px 24px 20px',
          minHeight: '100vh',
          backgroundColor: '#e8eeff',
        }}
        maxWidth="100%"
      >
        <Box
          sx={{
            display: 'flex',
            marginTop: '0 -6px 0 ',
            width: '100%',
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ width: '100%', padding: '0 5px 0px' }}>
            <p style={{ color: 'red' }}>License Validity: Permanent License</p>
            <h2>Channel Properties</h2>
          </Box>

          {COMPANY_FIELDS.map((field) => (
            <Box key={field.name} sx={{ width: '50%', padding: '0 6px 16px' }}>
              <CustomInput
                id={field.name}
                label={field.label}
                name={field.name}
                required={field.required || false}
                type={field.type || 'text'}
                value={formState[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
              />
            </Box>
          ))}

          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="youtube"
              label="YouTube"
              name="youtube"
              value={formState.youtube || ''}
              onChange={(e) => handleChange('youtube', e.target.value)}
            />
          </Box>

          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomTextarea
              label="Comments"
              id="comments"
              name="comments"
              value={formState.comments || ''}
              onChange={(e) => handleChange('comments', e.target.value)}
            />
          </Box>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            disabled={isSaving}
            onClick={handleSave}
          >
            {isSaving ? (
              <CircularProgress size={20} sx={{ color: '#fff' }} />
            ) : (
              'Save'
            )}
          </CustomButton>
        </Box>
      </Container>
    </>
  );
};

export default CompanyDetails;
