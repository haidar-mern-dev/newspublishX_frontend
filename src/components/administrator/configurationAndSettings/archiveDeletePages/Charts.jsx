import { Box, Card, Tab, Tabs } from "@mui/material"
import PropTypes from 'prop-types';
import { useState } from "react";
import { CustomButton } from "../../../ui"
import BarChart from "./charts/BarChart";
import DonutChart from "./charts/DonutChart";

const Charts = () => {
  function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }

  CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

  const [value, setValue] = useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Card
        sx={{
          background: "white",
          padding: "32px",
          marginBottom: "16px"
        }}
        id="generalInfo"
      >
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="File Count" />
            <Tab label="Image Count" />
            <Tab label="Image Per Status" />
            <Tab label="News Per Provider" />
            <Tab label="News Per Status" />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          <BarChart />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <DonutChart title="Images Count" />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <DonutChart title="Images Per Status" />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <DonutChart title="Text News Per Provider" />
            <DonutChart title="Images News Per Provider" />
          </Box>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          <DonutChart title="News Per Status" />
        </CustomTabPanel>
      </Card>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
        }}>
        <CustomButton
          variant="contained"
          color="primary"
          size="medium"
          type="submit"
        >
          Save
        </CustomButton>
      </Box>
    </>
  )
}

export default Charts