import { Box } from "@mui/material";
import { useState } from "react";
import { toggleItem } from "../../utils/tableUtils";
import TableComponent from "../common/TableComponent";
import { CustomButton } from "../ui";

const columns = [
  {
    label: "Date Create",
    key: "date_create",
  },
  {
    label: "User",
    key: "user",
  },
];

const data = [
  {
    id: 1,
    date_create: "2023-01-01",
    user: "John Doe",
  },
  {
    id: 2,
    date_create: "2023-01-02",
    user: "Jane Smith",
  },
  {
    id: 3,
    date_create: "2023-01-03",
    user: "Bob Johnson",
  },
]

function Compare() {
  const [selectedItems, setSelectedItems] = useState([]);
  const allIds = data.map((item) => item.id);
  return (
    <>
      <TableComponent
        columns={columns}
        data={data}
        hasAction={false}
        hasCheckbox={true}
        onCheckboxChange={(e, item) =>
          toggleItem(e, item.sectionId, selectedItems, setSelectedItems, allIds)
        }
        selectedItems={selectedItems}
      />
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 4 }}>
        <CustomButton
          label="Compare"
          variant="outlined"
          color="secondary"
          onClick={() => { }}
        >
          Back
        </CustomButton>
        <CustomButton
          label="Cancel"
          onClick={() => { }}
        >
          Compare
        </CustomButton>
      </Box>
    </>
  )
}

export default Compare