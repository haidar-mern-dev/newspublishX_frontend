import { Box, Typography } from '@mui/material';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

import TableComponent from '../common/TableComponent';
import * as UiComponents from '../ui';

const NumberGeneraterStep2 = () => {
  const [workingDays, setWorkingDays] = useState({
    monday: false,
    tuesday: false,
    wednesday: false,
    thursday: false,
    friday: false,
    saturday: false,
    sunday: false,
  });

  const [holidays, setHolidays] = useState([
    { id: 1, name: 'New Year', date: '2023-01-01' },
    { id: 2, name: 'Christmas', date: '2023-12-25' },
  ]);

  const handleCheckboxChange = (event) => {
    setWorkingDays({
      ...workingDays,
      [event.target.name]: event.target.checked,
    });
  };

  const handleDeleteHoliday = (id) => {
    const updatedHolidays = holidays.filter((holiday) => holiday.id !== id);
    setHolidays(updatedHolidays);
  };

  const columns = [
    {
      label: 'Holiday Name',
      key: 'name',
      type: 'text',
    },
    {
      label: 'Date',
      key: 'date',
      type: 'text',
    },
    {
      label: 'Actions',
      key: 'actions',
      render: (row) => (
        <UiComponents.CustomIconButton
          aria-label="delete"
          onClick={() => handleDeleteHoliday(row.id)}
        >
          <Trash2 color="#FF4953" size={20} />
        </UiComponents.CustomIconButton>
      ),
    },
  ];

  return (
    <Box sx={{ width: '100%' }}>
      {/* Working Days Section */}
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Working Days
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
        <UiComponents.CustomCheckbox
          label="Monday"
          name="monday"
          checked={workingDays.monday}
          onChange={handleCheckboxChange}
        />
        <UiComponents.CustomCheckbox
          label="Tuesday"
          name="tuesday"
          checked={workingDays.tuesday}
          onChange={handleCheckboxChange}
        />
        <UiComponents.CustomCheckbox
          label="Wednesday"
          name="wednesday"
          checked={workingDays.wednesday}
          onChange={handleCheckboxChange}
        />
        <UiComponents.CustomCheckbox
          label="Thursday"
          name="thursday"
          checked={workingDays.thursday}
          onChange={handleCheckboxChange}
        />
        <UiComponents.CustomCheckbox
          label="Friday"
          name="friday"
          checked={workingDays.friday}
          onChange={handleCheckboxChange}
        />
        <UiComponents.CustomCheckbox
          label="Saturday"
          name="saturday"
          checked={workingDays.saturday}
          onChange={handleCheckboxChange}
        />
        <UiComponents.CustomCheckbox
          label="Sunday"
          name="sunday"
          checked={workingDays.sunday}
          onChange={handleCheckboxChange}
        />
      </Box>

      {/* Table Section for Holidays */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
          Holidays
        </Typography>
        <TableComponent
          columns={columns}
          data={holidays}
          hasAction={false}
          hasCheckbox={false}
          hasPagination={false}
        />
      </Box>
    </Box>
  );
};

export default NumberGeneraterStep2;
