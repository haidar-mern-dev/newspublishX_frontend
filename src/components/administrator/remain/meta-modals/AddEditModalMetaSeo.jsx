import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomSelect, CustomTextarea } from "../../../ui";

const AddEditModalMetaSeo = ({ isModalOpen, setIsModalOpen, isEdit }) => {
  const isSaving = false;

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title={isEdit ? 'Edit Meta Seo Management' : 'Add New Meta Seo Management'}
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
              <Grid item xs={4}>
                <CustomSelect
                  label="Section"
                  name="section"
                  options={[
                    { value: 'Section 1', label: 'Section 1' },
                    { value: 'Section 2', label: 'Section 2' },
                    { value: 'Section 3', label: 'Section 3' },
                  ]}
                />
              </Grid>
              <Grid item xs={4}>
                <CustomSelect
                  label="Sub Section"
                  name="subSection"
                  options={[
                    { value: 'Sub Section 1', label: 'Sub Section 1' },
                    { value: 'Sub Section 2', label: 'Sub Section 2' },
                    { value: 'Sub Section 3', label: 'Sub Section 3' },
                  ]}
                />
              </Grid>
              <Grid item xs={4}>
                <CustomSelect
                  label="Child Sub Section"
                  name="childSubSection"
                  options={[
                    { value: 'Child Sub Section 1', label: 'Child Sub Section 1' },
                    { value: 'Child Sub Section 2', label: 'Child Sub Section 2' },
                    { value: 'Child Sub Section 3', label: 'Child Sub Section 3' },
                  ]}
                />
              </Grid>
              <Grid item xs={12}>
                <CustomTextarea
                  label="Meta Keywords"
                  type="text"
                  minRows={4}
                  name="metaKeywords"
                />
              </Grid>
              <Grid item xs={12}>
                <CustomTextarea
                  label="Meta Description"
                  name="metaDescription"
                  minRows={4}
                />
              </Grid>
              <Grid item xs={12}>
                <CustomTextarea
                  label="Meta Title"
                  minRows={4}
                  name="metaTitle"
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

AddEditModalMetaSeo.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
};

export default AddEditModalMetaSeo;
