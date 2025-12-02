import { Box, Card, Typography } from "@mui/material";
import { ArrowLeft } from "lucide-react";
import PropTypes from 'prop-types';
import { memo } from 'react';
import { CustomButton } from "../../../components/ui";

/**
 * Profile header component with action buttons
 */
const ProfileHeader = memo(({ 
  style,
  resetForm,
  navigateBack
}) => {
  return (
    <Card
      sx={{
        background: "white",
        padding: "22px",
        marginBottom: "16px",
        boxShadow: 'none'
      }}
      id="generalInfo"
    >
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <ArrowLeft
            color="#838799"
            style={{
              cursor: "pointer",
              marginRight: "8px"
            }}
            onClick={navigateBack}
          />
          <Typography className={style.Heading}>
            Profile Settings
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <CustomButton
            variant="outlined"
            color="primary"
            onClick={resetForm}
            sx={{ marginRight: "8px" }}
          >
            Discard Changes
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            type="submit"
          >
            Save
          </CustomButton>
        </Box>
      </Box>
    </Card>
  );
});

ProfileHeader.propTypes = {
  style: PropTypes.object.isRequired,
  resetForm: PropTypes.func.isRequired,
  navigateBack: PropTypes.func.isRequired
};

ProfileHeader.displayName = 'ProfileHeader';

export default ProfileHeader;