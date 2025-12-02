import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from "../../../common/ReusableModal";
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect
} from "../../../ui";

const AddEditModalSeoTags = ({ isModalOpen, setIsModalOpen, isEdit }) => {
  const isSaving = false;

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title={isEdit ? 'Edit SEO Tags Module' : 'Add SEO Tags Module'}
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
              <Grid item xs={6}>
                <CustomInput
                  label="SEO Tags Module Name"
                  name="section"
                />
              </Grid>
              <Grid item xs={6}>
                <CustomInput
                  label="SEO Tags Module Normalized Name"
                />
              </Grid>
              <Grid item xs={6}>
                <CustomInput
                  label="SEO Tags Module Description"
                />
              </Grid>
              <Grid item xs={6} sx={{ mt: 7 }}>
                <CustomCheckbox
                  label="Active Tag"
                  name="activeTag"
                />
              </Grid>
              <Grid item xs={6}>
                <CustomInput
                  label="test"
                />
              </Grid>
              <Grid item xs={6}>
                <CustomInput
                  label="kk"
                  isRequired={true}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomCheckbox
                  label="{selected channel name}"
                />
              </Grid>
              <Grid item xs={6}>
                <CustomSelect
                  label="Test"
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

AddEditModalSeoTags.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
};

export default AddEditModalSeoTags;
