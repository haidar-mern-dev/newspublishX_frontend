import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';

import ReusableModal from '../../../../components/common/ReusableModal';
import { CustomButton, CustomInput } from '../../../../components/ui';

const AddEditModal = ({ isModalOpen, setIsModalOpen, isEdit = true }) => {
  const isSaving = false;

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title={isEdit ? 'Edit Payment' : 'Add New Author'}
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
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Amount"
                  type="number"
                  // value={value
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Date"
                  type="date"
                  // value={value
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Payment Type"
                  type="text"
                  // value={value
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Payment Method"
                  type="text"
                  // value={value
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Payment Status"
                  type="text"
                  // value={value
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Payment Method"
                  type="text"
                  // value={value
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

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
};

export default AddEditModal;
