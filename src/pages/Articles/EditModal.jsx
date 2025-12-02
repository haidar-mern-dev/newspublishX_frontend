import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';

import ReusableModal from '../../components/common/ReusableModal';
import {
  CustomButton,
  CustomDatePicker,
  CustomInput,
  CustomSelect,
} from '../../components/ui';

const EditModal = ({ isModalOpen, setIsModalOpen }) => {
  const isSaving = false;

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => {
        setIsModalOpen(false);
      }}
      title="Submit Payment"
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
                  label="Employee Number"
                  type="number"
                  // value={value
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelect
                  label="Employee Name"
                  options={[
                    { value: 'Option 1', label: 'Option 1' },
                    { value: 'Option 2', label: 'Option 2' },
                    { value: 'Option 3', label: 'Option 3' },
                  ]}
                  // value={value
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelect
                  label="Employee Name"
                  options={[
                    { value: 'Option 1', label: 'Option 1' },
                    { value: 'Option 2', label: 'Option 2' },
                    { value: 'Option 3', label: 'Option 3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelect
                  label="Secondary Author"
                  options={[
                    { value: 'Option 1', label: 'Option 1' },
                    { value: 'Option 2', label: 'Option 2' },
                    { value: 'Option 3', label: 'Option 3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelect
                  label="Channel"
                  options={[
                    { value: 'Option 1', label: 'Option 1' },
                    { value: 'Option 2', label: 'Option 2' },
                    { value: 'Option 3', label: 'Option 3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomDatePicker label="Issue Date" />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelect
                  label="Section"
                  options={[
                    { value: 'Option 1', label: 'Option 1' },
                    { value: 'Option 2', label: 'Option 2' },
                    { value: 'Option 3', label: 'Option 3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput label="Page Number" type="number" />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelect
                  label="Existing Article"
                  options={[
                    { value: 'Option 1', label: 'Option 1' },
                    { value: 'Option 2', label: 'Option 2' },
                    { value: 'Option 3', label: 'Option 3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelect
                  label="Story Headline"
                  options={[
                    { value: 'Option 1', label: 'Option 1' },
                    { value: 'Option 2', label: 'Option 2' },
                    { value: 'Option 3', label: 'Option 3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelect
                  label="Type"
                  options={[
                    { value: 'Option 1', label: 'Option 1' },
                    { value: 'Option 2', label: 'Option 2' },
                    { value: 'Option 3', label: 'Option 3' },
                  ]}
                  placeholder="Select One"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Number of Words"
                  type="number"
                  required={true}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Number of Images"
                  type="number"
                  required={true}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex' }}>
                  <CustomInput label="Price" type="number" required={true} />
                  <CustomButton
                    variant="contained"
                    color="primary"
                    onClick={() => {}}
                    sx={{ height: '35px', width: '120px', mt: 7, ml: 2 }}
                  >
                    Calculate
                  </CustomButton>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput label="Extra Fees" type="number" required={true} />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomInput
                  label="Contact Ref."
                  type="number"
                  required={true}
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

EditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default EditModal;
