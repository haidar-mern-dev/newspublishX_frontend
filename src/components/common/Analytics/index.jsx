import { ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { ChartNoAxesColumn } from "lucide-react";
import PropTypes from "prop-types";
import { Suspense } from "react";

function Analytics({setAnalyticsOpen}) {
  return (
    <ListItem
      className="menuButton"
      onClick={() => setAnalyticsOpen(true)}
    >
      <ListItemIcon>
        <Suspense
          fallback={<div style={{ width: '24px', height: '24px' }}></div>}
        >
          <ChartNoAxesColumn/>
        </Suspense>
      </ListItemIcon>
      <ListItemText primary="Analytics" />
    </ListItem>
  );
}

Analytics.propTypes = {
  setAnalyticsOpen: PropTypes.func.isRequired,
};


export default Analytics