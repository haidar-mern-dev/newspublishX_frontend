/* eslint-disable no-useless-escape */
import * as Yup from 'yup';

export const adHostValidationSchema = Yup.object({
  adh_name: Yup.string()
    .required('Host Name is required')
    .min(1, 'Host Name must be at least 1 character')
    .max(255, 'Host Name must be at most 255 characters')
    .matches(
      /^[a-zA-Z0-9][a-zA-Z0-9.-]*[a-zA-Z0-9]$|^[a-zA-Z0-9]$/,
      'Host Name must follow standard hostname conventions (alphanumeric, hyphens, periods only, cannot start/end with hyphen or period)'
    )
    .test(
      'no-consecutive-periods',
      'Host Name cannot contain consecutive periods',
      (value) => {
        return value ? !value.includes('..') : true;
      }
    )
    .test(
      'no-spaces',
      'Host Name cannot contain spaces or special characters other than hyphens and periods',
      (value) => {
        return value ? !/\s/.test(value) : true;
      }
    ),

  adh_description: Yup.string()
    .max(500, 'Description must be at most 500 characters')
    .matches(
      /^[a-zA-Z0-9\s\-.,;:!?'"()\[\]{}@#$%&*+=<>/\\|`~]*$/,
      'Description contains invalid characters'
    ),

  adh_domain: Yup.string()
    .required('Domain is required')
    .min(1, 'Domain must be at least 1 character')
    .max(255, 'Domain must be at most 255 characters')
    .matches(
      /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/,
      'Invalid domain format (e.g., example.com)'
    )
    .test('valid-tld', 'Domain must have a valid top-level domain', (value) => {
      if (!value) return true;
      const parts = value.split('.');
      return parts.length >= 2 && parts[parts.length - 1].length >= 2;
    }),

  adh_host: Yup.string()
    .required('Host is required')
    .min(1, 'Host must be at least 1 character')
    .max(255, 'Host must be at most 255 characters')
    .test(
      'valid-host-format',
      'Host must be a valid hostname or IP address',
      (value) => {
        if (!value) return true;

        // IPv4 regex
        const ipv4Regex =
          /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;

        // Hostname regex (similar to domain but allows single labels)
        const hostnameRegex =
          /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;

        return ipv4Regex.test(value) || hostnameRegex.test(value);
      }
    ),

  adh_credentials: Yup.string()
    .required('Credentials are required')
    .min(6, 'Credentials must be at least 6 characters')
    .max(255, 'Credentials must be at most 255 characters')
    .test(
      'secure-password',
      'Credentials should contain a mix of characters for security',
      (value) => {
        if (!value || value.length < 6) return true;
        return (
          /[a-zA-Z]/.test(value) &&
          /[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)
        );
      }
    ),

  adh_port: Yup.number()
    .typeError('Port must be a number')
    .required('Port is required')
    .integer('Port must be an integer')
    .min(1, 'Port must be at least 1')
    .max(65535, 'Port must be at most 65535')
    .test(
      'common-ldap-ports',
      'Consider using standard LDAP ports (389 for LDAP, 636 for LDAPS)',
      () => true
    ),

  adh_userName: Yup.string()
    .required('User Name is required')
    .min(1, 'User Name must be at least 1 character')
    .max(255, 'User Name must be at most 255 characters')
    .test(
      'valid-username-format',
      'User Name should be a valid username or distinguished name',
      (value) => {
        if (!value) return true;

        // Check for DN format (e.g., cn=admin,dc=example,dc=com)
        const dnRegex = /^([a-zA-Z]+=.+,?)+$/;

        // Check for UPN format (e.g., user@domain.com)
        const upnRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        // Check for simple username (alphanumeric with some special chars)
        const simpleUsernameRegex = /^[a-zA-Z0-9._-]+$/;

        return (
          dnRegex.test(value) ||
          upnRegex.test(value) ||
          simpleUsernameRegex.test(value)
        );
      }
    ),

  adh_userFilter: Yup.string()
    .required('User Filter is required')
    .min(1, 'User Filter must be at least 1 character')
    .max(255, 'User Filter must be at most 255 characters')
    .matches(
      /^\s*\(.*\)\s*$/,
      'User Filter must be a valid LDAP filter enclosed in parentheses (e.g., (objectClass=user))'
    )
    .test(
      'valid-ldap-filter',
      'User Filter should contain valid LDAP filter syntax',
      (value) => {
        if (!value) return true;

        // Check for balanced parentheses
        const openParens = (value.match(/\(/g) || []).length;
        const closeParens = (value.match(/\)/g) || []).length;

        return openParens === closeParens && openParens > 0;
      }
    ),
});

