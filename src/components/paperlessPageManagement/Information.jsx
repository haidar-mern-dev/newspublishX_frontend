import { Box, Grid } from "@mui/material";
import { CustomButton } from "../ui";

function Information() {

  return (
    <>
      <Grid container spacing={2} >
        <Grid item xs={4}>
          Story ID:
        </Grid>
        <Grid item xs={8}>
        </Grid>
        <Grid item xs={4}>
          Story Headline:
        </Grid>
        <Grid item xs={8}>

        </Grid>
        <Grid item xs={4}>
          Last Status:
        </Grid>
        <Grid item xs={8}>
          For Publishing
        </Grid>
        <Grid item xs={4}>
          Fetch Edited:
        </Grid>
        <Grid item xs={8}>
          On
        </Grid>
        <Grid item xs={4}>
          Reserved Type:
        </Grid>
        <Grid item xs={8}>
          Undefined
        </Grid>
        <Grid item xs={4}>
          Reserved By:
        </Grid>
        <Grid item xs={8}>

        </Grid>
      </Grid>
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 4 }}>
        <CustomButton
          label="Information"
          variant="outlined"
          color="secondary"
          onClick={() => { }}
        >
          Go Back
        </CustomButton>
        <CustomButton
          label="Cancel"
          onClick={() => { }}
        >
          Save
        </CustomButton>
      </Box>
    </>
  )
}

export default Information