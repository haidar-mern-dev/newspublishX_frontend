import { Box, Divider } from '@mui/material';
import { Form } from 'formik';
import { CustomButton, CustomCheckbox, CustomInput } from '../../../ui';

const ADHostForm = ({ values, errors, touched, handleChange, handleSubmit, isEdit, isSubmitting }) => {
  return (
    <Form onSubmit={handleSubmit}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
        }}
      >
        {/* General Settings Section */}
        <Box sx={{ width: '100%', padding: '0 5px 0px' }}>
          <p>General Settings</p>
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="Host Name"
            name="adh_name"
            required
            value={values.adh_name}
            onChange={handleChange}
            error={Boolean(touched.adh_name && errors.adh_name)}
            helperText={touched.adh_name && errors.adh_name}
            placeholder="e.g., server-01.example.com"
          />
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="Description"
            name="adh_description"
            value={values.adh_description}
            onChange={handleChange}
            error={Boolean(touched.adh_description && errors.adh_description)}
            helperText={touched.adh_description && errors.adh_description}
            placeholder="Optional description"
          />
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="Domain"
            name="adh_domain"
            required
            value={values.adh_domain}
            onChange={handleChange}
            error={Boolean(touched.adh_domain && errors.adh_domain)}
            helperText={touched.adh_domain && errors.adh_domain}
            placeholder="e.g., example.com"
          />
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomCheckbox
            label="Api Mode"
            name="adh_api_mode"
            checked={values.adh_api_mode}
            onChange={handleChange}
          />
        </Box>

        {/* LDAP Settings Section */}
        <Box sx={{ width: '100%', padding: '0 5px 0px' }}>
          <Divider />
          <p>LDAP Settings</p>
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="Host"
            name="adh_host"
            required
            value={values.adh_host}
            onChange={handleChange}
            error={Boolean(touched.adh_host && errors.adh_host)}
            helperText={touched.adh_host && errors.adh_host}
            placeholder="e.g., ldap.example.com or 192.168.1.100"
          />
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="Credentials"
            name="adh_credentials"
            type="password"
            required
            value={values.adh_credentials}
            onChange={handleChange}
            error={Boolean(touched.adh_credentials && errors.adh_credentials)}
            helperText={touched.adh_credentials && errors.adh_credentials}
            placeholder="Password (min 6 characters)"
          />
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="Port"
            name="adh_port"
            type="number"
            required
            value={values.adh_port}
            onChange={handleChange}
            error={Boolean(touched.adh_port && errors.adh_port)}
            helperText={
              (touched.adh_port && errors.adh_port) ||
              'Standard ports: 389 (LDAP), 636 (LDAPS)'
            }
            placeholder="389"
          />
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="User Name"
            name="adh_userName"
            required
            value={values.adh_userName}
            onChange={handleChange}
            error={Boolean(touched.adh_userName && errors.adh_userName)}
            helperText={touched.adh_userName && errors.adh_userName}
            placeholder="e.g., cn=admin,dc=example,dc=com"
          />
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="Base DN"
            name="adh_baseDN"
            value={values.adh_baseDN}
            onChange={handleChange}
            placeholder="e.g., ou=Users,dc=example,dc=com"
          />
        </Box>
        
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            label="User Filter"
            name="adh_userFilter"
            required
            value={values.adh_userFilter}
            onChange={handleChange}
            error={Boolean(touched.adh_userFilter && errors.adh_userFilter)}
            helperText={touched.adh_userFilter && errors.adh_userFilter}
            placeholder="e.g., (objectClass=user)"
          />
        </Box>
      </Box>

      {/* Form Actions */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '10px',
          marginTop: '24px',
          paddingBottom: '24px',
        }}
      >
        <CustomButton
          type="submit"
          variant="contained"
          loading={isSubmitting}
        >
          {isEdit ? 'Update' : 'Save'}
        </CustomButton>
      </Box>
    </Form>
  );
};

export default ADHostForm;

