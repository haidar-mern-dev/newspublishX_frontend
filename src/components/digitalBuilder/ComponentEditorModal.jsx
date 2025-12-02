import { Box, CircularProgress, Typography } from '@mui/material';
import { BookMinus, LockIcon } from 'lucide-react';
import palette from '../../theme/palette';
import ReusableModal from '../common/ReusableModal';
import TableComponent from '../common/TableComponent';
import * as UiComponents from '../ui';
import ComponentForm from './ComponentForm';

const ComponentEditorModal = ({
  open,
  isEdit,
  showComponentForm,
  loadingEditorData,
  componentData,
  revisionsData,
  categoryList,
  isSaving,
  handleClose,
  handleSave,
  toggleFormRevision,
  setComponentData,
}) => {
  const handleApplyRevision = (row) => {
    setComponentData((prev) => ({
      ...prev,
      title: row.title,
      html: row.html,
    }));
    toggleFormRevision(); // 👈 Switch back to ComponentForm
  };
  return (
    <ReusableModal
      open={open}
      size={{ maxWidth: '1250px' }}
      extraHeaderBtn={
        isEdit && (
          <UiComponents.CustomButton
            variant="outlined"
            onClick={toggleFormRevision}
          >
            {showComponentForm ? 'Revisions' : 'Edit'}
          </UiComponents.CustomButton>
        )
      }
      handleClose={handleClose}
      title={
        isEdit === false ? (
          <>Add Component</>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              Edit {componentData.title ? componentData.title : ''}
              <BookMinus size={20} />
            </Box>
            {componentData?.is_locked && (
              <Box sx={{marginLeft: '10px', display: 'flex', alignItems: 'center', gap: 1 }}>
                <LockIcon color="red" />
                <Typography variant="small" component="span" color={palette.neutral[600]}>
                  Locked
                </Typography>
              </Box>
            )}
            </Box>
            {!showComponentForm && (
              <Typography
                variant="small"
                component="span"
                color={palette.neutral[600]}
                sx={{ display: 'block' }}
              >
                Revision: #1
              </Typography>
            )}
          </Box>
        )
      }
    >
  
      <Box className="formPad noPad">
        {loadingEditorData ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : showComponentForm ? (
          <ComponentForm
            componentData={componentData}
            setComponentData={() => {}}
            saveComponent={handleSave}
            isSaving={isSaving}
            handleClose={handleClose}
            categoryList={categoryList}
          />
        ) : (
          <TableComponent
            columns={[
              { label: 'ID', key: 'number' },
              { label: 'Action', key: 'revision_action' },
              { label: 'Title', key: 'title' },
              {
                label: 'HTML',
                key: 'html',
                render: (row) => (
                  <Typography
                    variant="body2"
                    sx={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: 150,
                    }}
                  >
                    {row.html ? `${row.html.substring(0, 25)}...` : '-'}
                  </Typography>
                ),
              },
              { label: 'User', key: 'revision_user' },
              { label: 'Message', key: 'revision_comment' },
              {
                label: 'Status',
                key: 'status',
                render: (row) => (
                  <UiComponents.CustomButton
                    size="small"
                    variant="outlined"
                    onClick={() => handleApplyRevision(row)}
                  >
                    Apply
                  </UiComponents.CustomButton>
                ),
              },
            ]}
            data={revisionsData}
            hasPagination={false}
            hasAction={false}
            hasCheckbox={false}
            rowProps={(row) => ({
              sx: {
                backgroundColor: row.is_published_live ? '#E6F7FF' : 'inherit',
              },
            })}
          />
        )}
      </Box>
    </ReusableModal>
  );
};

export default ComponentEditorModal;
