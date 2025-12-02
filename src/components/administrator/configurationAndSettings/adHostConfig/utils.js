export const transformToApiPayload = (values) => ({
  id: values.id,
  name: values.adh_name,
  description: values.adh_description,
  domain: values.adh_domain,
  api_mode: values.adh_api_mode,
  host: values.adh_host,
  credential: values.adh_credentials,
  port: values.adh_port,
  user_name: values.adh_userName,
  base_dn: values.adh_baseDN,
  user_filter: values.adh_userFilter,
});

export const transformToFormValues = (data) => ({
  id: data.adh_id || '',
  adh_name: data.adh_name || '',
  adh_description: data.adh_description || '',
  adh_domain: data.adh_domain || '',
  adh_api_mode: data.adh_api_mode || false,
  adh_host: data.adh_host || '',
  adh_credentials: data.adh_credential || '',
  adh_port: data.adh_port || '',
  adh_userName: data.adh_user_name || '',
  adh_baseDN: data.adh_base_dn || '',
  adh_userFilter: data.adh_user_filter || '',
});

export const getInitialFormValues = () => ({
  adh_name: '',
  adh_description: '',
  adh_domain: '',
  adh_api_mode: false,
  adh_host: '',
  adh_credentials: '',
  adh_port: 389, // Default LDAP port
  adh_userName: '',
  adh_baseDN: '',
  adh_userFilter: '(objectClass=user)', // Default LDAP filter
});

