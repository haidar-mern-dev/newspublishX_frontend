import { Card, Grid } from '@mui/material';
import Header from '../../common/Header';
import { CustomButton, CustomCheckbox, CustomDatePicker, CustomSelect } from '../../ui';


const SynchroniseStories = () => {

  return (
    <>
      <Header title="Synchronise Stories" isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          // startIcon={<Plus size={16} />}
          onClick={() => {
            // setIsEdit(false);
            // setIsModalOpen(true);
          }}
        >
          Synchronise
        </CustomButton>
      </Header>
      <Card
        sx={{
          background: 'white',
          padding: '12px 20px',
          marginTop: '16px',
          marginBottom: '16px',
        }}
      >
        <Grid container spacing={2}>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomSelect
              label="Channel"
              id="channel"
              name="channel"
              options={[
                { label: 'Channel 1', value: 'channel1' },
                { label: 'Channel 2', value: 'channel2' },
                { label: 'Channel 3', value: 'channel3' },
              ]}
            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomDatePicker
              label="Current Issue"
            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomSelect
              label="Change Image Status"
              id="changeImageStatus"
              name="changeImageStatus"
              options={[
                { label: 'changeImageStatus', value: 'Change Image Status' },
              ]}
            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomSelect
              label="Change Story Status"
              id="changeStoryStatus"
              name="changeStoryStatus"
              options={[
                { label: 'Change Story Status', value: 'channel1' },
              ]}
            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomCheckbox
              label="Update Page Number"

            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomCheckbox
              label="Update Issue Number"

            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomCheckbox
              label="Forbid Unlink Images Not Published"

            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomCheckbox
              label="Update Channel/Section"

            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomSelect
              label="Change Page Status"
              id="changePageStatus"
              name="changePageStatus"
              options={[
                { label: 'Change page Status', value: 'channel1' },
              ]}
            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomSelect
              label="Pages"
              id="pages"
              name="pages"
              options={[
                { label: 'pages', value: 'channel1' },
              ]}
            />
          </Grid>
          < Grid item xs={12} md={6} sx={{ marginBottom: "16px" }}>
            <CustomCheckbox
              label="Forbid Update Story Text"

            />
          </Grid>
        </Grid>
      </Card>

    </>
  );
};

export default SynchroniseStories;
