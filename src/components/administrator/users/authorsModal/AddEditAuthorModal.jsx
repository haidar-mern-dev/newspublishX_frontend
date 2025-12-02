import { Box, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';
import { memo, useState, useCallback } from 'react';
import { toast } from 'sonner';

import { endPoints } from '../../../../api/endpoints';
import { getApiCall } from '../../../../api/methods';
import { useAuthorForm } from '../../../../hooks/useAuthorForm';
import { useFetchAuthorDependencies } from '../../../../hooks/useFetchAuthorDependencies';
import ReusableModal from '../../../common/ReusableModal';
import { CustomButton } from '../../../ui';
import AuthorFormFields from './AuthorFormFields';

const AddEditAuthorModal = memo(({
  isModalOpen,
  setIsModalOpen,
  isEdit,
  authorData,
  fetchTableData,
}) => {
  const [sectionIds, setSectionIds] = useState([]);

  const {
    adminChannelsList,
    adminOrganizationalList,
    countries,
    users,
  } = useFetchAuthorDependencies(isModalOpen);

  const {
    formik,
    files,
    preview,
    isLoadingAuthor,
    handleFileChange,
    AUTHOR_TYPES,
  } = useAuthorForm({
    isEdit,
    authorData,
    onFormSubmitSuccess: () => {
      setIsModalOpen(false);
      fetchTableData();
    },
    sectionIds,
  });
  

  const fetchSectionList = useCallback(async (channelIds) => {
    if (!channelIds || channelIds.length === 0) {
      setSectionIds([]);
      return;
    }
    const channelExtractedIds = channelIds.map((channel) => channel?.value);
    try {
      const response = await getApiCall(
        endPoints.admin.getAuthorSectionByChannelID,
        { channel_ids: channelExtractedIds }
      );
      setSectionIds(response?.data || []);
    } catch (error) {
      console.error('Error fetching sections:', error);
      toast.error('Failed to load sections');
    }
  }, []);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    formik.resetForm();
  }, [setIsModalOpen, formik]);

  const handleDeleteAvatar = useCallback(() => {
    handleFileChange([]);
    formik.setFieldValue('avatar', null);
  }, [formik]);

  const isInternal = formik.values?.type?.value === 1;
  const isSectionDisabled = formik.values.channel.length === 0;

  return (
    <ReusableModal
      bottomPadding={true}
      open={isModalOpen}
      handleClose={handleModalClose}
      title={`${isEdit ? 'Edit' : 'Add'} Author`}
    >
      <Box className="formPad noPad">
        {formik.isSubmitting || isLoadingAuthor ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <form onSubmit={formik.handleSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <AuthorFormFields
                formik={formik}
                isInternal={isInternal}
                isSectionDisabled={isSectionDisabled}
                sectionIds={sectionIds}
                files={files}
                preview={preview}
                handleFileChange={handleFileChange}
                countries={countries}
                adminChannelsList={adminChannelsList}
                adminOrganizationalList={adminOrganizationalList}
                users={users}
                AUTHOR_TYPES={AUTHOR_TYPES}
                fetchSectionList={fetchSectionList}
                handleDeleteAvatar={handleDeleteAvatar}
              />

              <Box
                className="formActions"
                sx={{
                  position: 'sticky',
                  bottom: 0,
                  backgroundColor: '#fff',
                  padding: '5px 0px 24px 0px',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '10px',
                  width: '100%',
                }}
              >
                <CustomButton
                  variant="outlined"
                  color="secondary"
                  size="medium"
                  onClick={handleModalClose}
                  disabled={formik.isSubmitting}
                >
                  Cancel
                </CustomButton>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  disabled={formik.isSubmitting}
                >
                  {formik.isSubmitting ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    `${isEdit ? 'Update' : 'Save'} Author`
                  )}
                </CustomButton>
              </Box>
            </Box>
          </form>
        )}
      </Box>
    </ReusableModal>
  );
});

AddEditAuthorModal.displayName = 'AddEditAuthorModal';

AddEditAuthorModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  authorData: PropTypes.object,
  fetchTableData: PropTypes.func.isRequired,
};

export default AddEditAuthorModal;
