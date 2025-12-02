import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../common/ReusableModal';
import { CustomButton, CustomSelect } from '../ui';

const CustomFieldsModal = ({ isModalOpen, setIsModalOpen, isEdit = true }) => {
  const isSaving = false;

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title={isEdit ? 'Edit Article Multi Section' : 'Edit Article Multi Section'}
    >
      <Box className="formPad noPad">
        {isSaving ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container spacing={2}>
              <Typography variant="h6" fontWeight={700} component="h6">Add Custom Field UI </Typography>
            </Grid>
            <Box
              className="formActions"
              sx={{
                position: 'sticky',
                bottom: 0,
                backgroundColor: '#fff',
                padding: '5px 0px 5px  0px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'row-reverse',
                gap: '10px',
                width: '100%',
              }}
            >
              <Box sx={{ mt: '20px' }}>

                <CustomSelect
                  options={[{ value: 'text', label: 'Text' }, { value: 'number', label: 'Number' }, { value: 'date', label: 'Date' }, { value: 'checkbox', label: 'Checkbox' }, { value: 'radio', label: 'Radio' }, { value: 'select', label: 'Select' }, { value: 'textarea', label: 'Textarea' }]}
                  value={''}
                  fullWidth={false}
                  onChange={() => { }}
                />
              </Box>
              <Box sx={{ mt: '20px' }}>

                <CustomSelect
                  options={[{ value: 'text', label: 'Text' }, { value: 'number', label: 'Number' }, { value: 'date', label: 'Date' }, { value: 'checkbox', label: 'Checkbox' }, { value: 'radio', label: 'Radio' }, { value: 'select', label: 'Select' }, { value: 'textarea', label: 'Textarea' }]}
                  value={''}
                  maxWidth={200}
                  fullWidth={false}
                  onChange={() => { }}
                />
              </Box>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                // onClick={saveCommon}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Save'
                )}
              </CustomButton>
            </Box>
          </>
        )}
      </Box>
    </ReusableModal>
  );
};

CustomFieldsModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
};

export default CustomFieldsModal;

