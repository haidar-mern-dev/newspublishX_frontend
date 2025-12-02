import { Box } from '@mui/material';
import PropTypes from 'prop-types';

import { useEffect } from 'react';
import {
  CustomFileUpload,
  CustomInput,
  CustomSelect,
  CustomTextarea,
} from '../../../ui';

import AvatarInput from './AvatarInput';

const AuthorFormFields = ({
  formik,
  isInternal,
  isSectionDisabled,
  sectionIds,
  files,
  preview,
  handleFileChange,
  countries,
  adminChannelsList,
  adminOrganizationalList,
  users,
  AUTHOR_TYPES,
  fetchSectionList,
  handleDeleteAvatar,
}) => {
  useEffect(() => {
    if (formik.values.channel?.length > 0) {
      fetchSectionList(formik.values.channel);
    }
  }, [formik.values.channel, fetchSectionList]);
  console.log(formik.errors);
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box
        sx={{
          display: 'flex',
          marginTop: '0 -6px 0',
          width: '100%',
          flexWrap: 'wrap',
        }}
      >
        {/* Avatar Upload Section */}
        <Box
          sx={{
            width: '100%',
            padding: '0 6px 20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {!preview ? (
            <Box>
              <p style={{ marginTop: '0px', textAlign: 'center' }}>
                Change avatar
              </p>
              <CustomFileUpload
                label="Select an image to upload"
                subLabel="or drag and drop it here"
                setFiles={handleFileChange}
                files={files}
                id="upload_media"
              />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <AvatarInput src={preview} />
              <CustomFileUpload
                setFiles={(file) => handleFileChange(file, 'image')}
                files={files}
                onlyIcon={true}
                id="upload_media_v2"
              />
            </Box>
          )}
        </Box>

        {/* Form Fields */}
        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomSelect
            name="type"
            label="Type"
            value={formik.values.type}
            onChange={formik.handleChange}
            options={AUTHOR_TYPES}
            helperText={formik.touched.type && formik.errors.type}
            searchable={false}
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomSelect
            name="country"
            label="Country"
            value={formik.values.country}
            onChange={formik.handleChange}
            options={
              countries?.map((country) => ({
                value: country.cms_country_id,
                label: country.cms_country_name,
              })) || []
            }
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomInput
            required
            label="Email"
            name="email"
            type="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
        </Box>

        {/* Conditional Author Name Fields */}
        {isInternal ? (
          <Box sx={{ width: '50%', padding: '0 6px' }}>
            <CustomSelect
              required={isInternal}
              name="authorName"
              label="Author Name"
              value={formik.values.authorName}
              onChange={formik.handleChange}
              options={
                users?.map((user) => ({
                  value: user.USERID,
                  label: user.name,
                })) || []
              }
              error={
                formik.touched.authorName && Boolean(formik.errors.authorName)
              }
              helperText={formik.touched.authorName && formik.errors.authorName}
            />
          </Box>
        ) : (
          <>
            <Box sx={{ width: '25%', padding: '0 6px' }}>
              <CustomInput
                label="First Name"
                name="firstName"
                required={!isInternal}
                value={formik.values.firstName || ''}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.firstName && Boolean(formik.errors.firstName)
                }
                helperText={formik.touched.firstName && formik.errors.firstName}
              />
            </Box>
            <Box sx={{ width: '25%', padding: '0 6px' }}>
              <CustomInput
                label="Last Name"
                name="lastName"
                required={!isInternal}
                value={formik.values.lastName || ''}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.lastName && Boolean(formik.errors.lastName)
                }
                helperText={formik.touched.lastName && formik.errors.lastName}
              />
            </Box>
          </>
        )}

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomInput
            label="Author Title"
            name="authorTitle"
            required
            value={formik.values.authorTitle}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.authorTitle && Boolean(formik.errors.authorTitle)
            }
            helperText={formik.touched.authorTitle && formik.errors.authorTitle}
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomInput
            label="Author Initial"
            name="authorInitial"
            value={formik.values.authorInitial}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.authorInitial &&
              Boolean(formik.errors.authorInitial)
            }
            // helperText={
            //   formik.touched.authorInitial && formik.errors.authorInitial
            // }
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomInput
            label="Telephone"
            name="telephone"
            value={formik.values.telephone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomInput
            label="Mobile"
            name="mobile"
            value={formik.values.mobile}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomInput
            label="Twitter"
            name="twitter"
            value={formik.values.twitter}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomSelect
            required
            isMultiple
            name="channel"
            label="Channel"
            value={formik.values.channel}
            onChange={(e) => {
              formik.handleChange(e);
              fetchSectionList(e.target.value);
            }}
            options={
              adminChannelsList?.map((channel) => ({
                value: channel.PUB_ID,
                label: channel.PUB_NAME,
              })) || []
            }
            error={formik.touched.channel && Boolean(formik.errors.channel)}
            helperText={formik.touched.channel && formik.errors.channel}
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomSelect
            name="section"
            label="Section"
            disabled={isSectionDisabled}
            value={formik.values.section}
            onChange={formik.handleChange}
            options={sectionIds.map((section) => ({
              value: section.SEC_ID,
              label: section.SEC_NAME,
            }))}
            error={formik.touched.section && Boolean(formik.errors.section)}
            helperText={formik.touched.section && formik.errors.section}
            isCustomEmptyMessage={true}
            customEmptyMessage="Select a Channel first"
          />
        </Box>

        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomSelect
            name="organization"
            label="Organization Unit"
            value={formik.values.organization}
            onChange={formik.handleChange}
            options={
              adminOrganizationalList?.map((org) => ({
                value: org.ou_id,
                label: org.ou_name,
              })) || []
            }
            // error={
            //   formik.touched.organization && Boolean(formik.errors.organization)
            // }
            // helperText={
            //   formik.touched.organization && formik.errors.organization
            // }
          />
        </Box>

        <Box sx={{ width: '100%', padding: '0 6px' }}>
          <CustomTextarea
            name="description"
            label="Description"
            placeholder="Enter author description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
        </Box>
      </Box>
    </Box>
  );
};

AuthorFormFields.propTypes = {
  formik: PropTypes.object.isRequired,
  isInternal: PropTypes.bool.isRequired,
  isSectionDisabled: PropTypes.bool.isRequired,
  sectionIds: PropTypes.array.isRequired,
  files: PropTypes.array.isRequired,
  preview: PropTypes.any,
  handleFileChange: PropTypes.func.isRequired,
  countries: PropTypes.array,
  adminChannelsList: PropTypes.array,
  adminOrganizationalList: PropTypes.array,
  users: PropTypes.array,
  AUTHOR_TYPES: PropTypes.array.isRequired,
  fetchSectionList: PropTypes.func.isRequired,
  handleDeleteAvatar: PropTypes.func,
};

export default AuthorFormFields;
