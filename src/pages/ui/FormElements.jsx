import {
  Box,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from '@mui/material';
import { Bird, MoreHorizontal, Plus } from 'lucide-react';
import React from 'react';

import Header from '../../components/common/Header';
import TableComponent from '../../components/common/TableComponent';
import * as UiComponents from '../../components/ui';

const FormElements = () => {
  const [publication, setPublication] = React.useState([]);
  const [items, setItems] = React.useState(['1', '2']);
  const [activeStep, setActiveStep] = React.useState(0);
  const [listStyle, setListStyle] = React.useState('grid');
  const steps = ['Start', 'Sections', 'Color', 'Merge'];
  const options = [
    {
      id: '1',
      value: 'In publishing and graphic design',
      label: 'In publishing and graphic design',
    },
    {
      id: '2',
      value: 'LayoutInternational1',
      label: 'Layout International 1',
    },
    {
      id: '3',
      value: 'LayoutInternational2',
      label: 'Layout International 2',
    },
    {
      id: '4',
      value: 'LayoutInternational3',
      label: 'Layout International 3',
    },
  ];

  // Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
  const top100Films = [
    { title: 'The Shawshank Redemption', year: 1994 },
    { title: 'The Godfather', year: 1972 },
    { title: 'The Godfather: Part II', year: 1974 },
    { title: 'The Dark Knight', year: 2008 },
    { title: '12 Angry Men', year: 1957 },
    { title: "Schindler's List", year: 1993 },
    { title: 'Pulp Fiction', year: 1994 },
    {
      title: 'The Lord of the Rings: The Return of the King',
      year: 2003,
    },
  ];

  const headingSection = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 4,
    mb: 10,
  };

  const columns = [
    {
      label: 'User Name',
      key: 'user_name',
      type: 'text',
    },

    {
      label: 'Date',
      key: 'date',
      type: 'text',
    },
    {
      label: 'Version',
      key: 'version',
      type: 'text',
    },
    {
      label: 'Action',
      key: 'action',
      type: 'text',
    },
  ];
  const data = [
    {
      version: '1.0',
      date: '03-03-2022 10:32:21',
      action: 'add_page',
      user_name: 'John Doe',
    },
    {
      version: '2.0',
      date: '03-03-2022 10:29:49',
      action: 'add_page',
      user_name: 'Jane Doe',
    },
  ];

  return (
    <React.Fragment>
      <Header title="Form Elements" />
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Buttons
          </Typography>
        </Box>
        <UiComponents.CustomButton variant="contained" size="small">
          Small Contained Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton variant="outlined" size="small">
          Small Outlined Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton variant="text" color="primary" size="small">
          Small Text Button
        </UiComponents.CustomButton>

        <UiComponents.CustomButton variant="contained">
          Medium Contained Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton variant="outlined">
          Medium Outlined Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton variant="text" color="primary">
          Medium Text Button
        </UiComponents.CustomButton>

        <UiComponents.CustomButton variant="contained" loading={true}>
          Contained Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton variant="outlined" loading={true}>
          Outlined Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton
          variant="text"
          color="primary"
          loading={true}
        >
          Text Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton variant="contained" size="large">
          Large Contained Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton variant="outlined" size="large">
          Large Outlined Button
        </UiComponents.CustomButton>
        <UiComponents.CustomButton variant="text" color="primary" size="large">
          Large Text Button
        </UiComponents.CustomButton>

        <Box>
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            size="large"
            className="btn-with-icons"
          >
            <Plus size={18} />
          </UiComponents.CustomButton>
        </Box>
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Dropdowns
          </Typography>
        </Box>

        <UiComponents.CustomSelect
          isMultiple={true}
          size="small"
          label="Publication"
          value={publication}
          onChange={(event) => setPublication(event.target.value)}
          options={options}
        />

        <UiComponents.CustomSelect
          isMultiple
          size="medium"
          label="Publication"
          value={publication}
          onChange={(event) => setPublication(event.target.value)}
          options={options}
        />

        <UiComponents.CustomSelect
          isMultiple={true}
          size="large"
          label="Publication"
          value={publication}
          onChange={(event) => setPublication(event.target.value)}
          options={options}
        />
        <UiComponents.CustomMoreIconDropdown
          options={['Upload Media', 'View Logs', 'Duplicate Article']}
          onOptionSelect={(option) => {}}
          icon={MoreHorizontal}
          className="custom-menu"
        />
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Icon buttons
          </Typography>
        </Box>
        <UiComponents.CustomIconButton variant="text" color="primary">
          <UiComponents.CustomTooltip title="Small Icon Button">
            <Bird size={16} />
          </UiComponents.CustomTooltip>
        </UiComponents.CustomIconButton>
        <UiComponents.CustomIconButton
          variant="outlined"
          color="primary"
          size="large"
        >
          <UiComponents.CustomTooltip title="Large Icon Button">
            <Bird size={16} />
          </UiComponents.CustomTooltip>
        </UiComponents.CustomIconButton>
        <Box>
          <UiComponents.CustomGridToggle
            listStyle={listStyle}
            setListStyle={setListStyle}
          />
        </Box>
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Toggle Buttons
          </Typography>
        </Box>
        <UiComponents.CustomToggle
          label="Toggle Name"
          id="toggleName"
          size="small"
        />
        <UiComponents.CustomToggle
          label="Toggle Name"
          checked={true}
          id="toggleName1"
          size="small"
        />
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Checkboxes
          </Typography>
        </Box>
        <UiComponents.ListWithCheckbox
          options={options}
          size="small"
          selectedItems={items}
          onSelectionChange={(newItems) => setItems(newItems)}
        />
        <UiComponents.CustomCheckbox label="Indeterminate" indeterminate />
        <UiComponents.CustomCheckbox
          label="Checked"
          size="large"
          defaultChecked={true}
          name="checked"
        />
        <UiComponents.CustomCheckbox label="Unchecked" name="unchecked" />
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Table
          </Typography>
        </Box>
        <Box sx={{ gridColumn: 'span 3' }}>
          <TableComponent
            hasAction={false}
            columns={columns}
            data={data}
            // hasPagination={false}
          />
        </Box>
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Chips
          </Typography>
        </Box>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          <UiComponents.CustomBadge
            label="Outlined Primary"
            color="primary"
            variant="outlined"
          />
          <UiComponents.CustomBadge
            label="Outlined Secondary"
            color="secondary"
            variant="outlined"
          />
          <UiComponents.CustomBadge
            label="Outlined Error"
            color="error"
            variant="outlined"
          />
          <UiComponents.CustomBadge
            label="Outlined Success"
            color="success"
            variant="outlined"
          />
          <UiComponents.CustomBadge
            label="Outlined Warning"
            color="warning"
            variant="outlined"
          />
        </Stack>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          <UiComponents.CustomBadge
            label="Contained Primary"
            color="primary"
            variant="standard"
          />
          <UiComponents.CustomBadge
            label="Contained Secondary"
            color="secondary"
            variant="standard"
          />
          <UiComponents.CustomBadge
            label="Contained Error"
            color="error"
            variant="standard"
          />
          <UiComponents.CustomBadge
            label="Contained Success"
            color="success"
            variant="standard"
          />
          <UiComponents.CustomBadge
            label="Contained Warning"
            color="warning"
            variant="standard"
          />
        </Stack>
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Inputs
          </Typography>
        </Box>
        <UiComponents.CustomInput
          label="Input Name"
          id="inputName"
          size="small"
          required={true}
          helperText="This is help text...."
        />
        <UiComponents.CustomInput
          label="Input Name"
          id="inputName"
          size="medium"
          required={true}
          helperText="This is help text...."
        />
        <UiComponents.CustomInput
          label="Input Name"
          id="inputName"
          size="large"
          required={true}
          disabled={true}
          value="sdfksdjfksdjf"
          helperText="This is help text...."
        />
        <UiComponents.CustomTextarea
          label="Textarea Name"
          id="textareaName"
          minRows={4}
        />
        <UiComponents.CustomInputChip
          options={top100Films}
          defaultValue={[top100Films[0]]}
          label="Movies"
          placeholder="Select movies"
          freeSolo={true}
          size="small"
          onChange={(newValue) => console.log(newValue)}
        />

        <Box className="textbox-with-button">
          <UiComponents.CustomInput
            label="Company Name"
            id="inputName"
            size="large"
          />
          <Box className="textbox-btn-space">
            <UiComponents.CustomButton
              variant="outlined"
              color="primary"
              size="large"
              className="btn-with-icons"
            >
              <Plus size={18} />
            </UiComponents.CustomButton>
          </Box>
        </Box>
        <UiComponents.CustomSearchBar />
      </Box>

      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Radio Buttons
          </Typography>
        </Box>
        <UiComponents.CustomRadio
          label="Radio Name"
          id="radioName"
          required={true}
          name="radioName"
          options={[
            { value: '1', label: 'Radio 1' },
            { value: '2', label: 'Radio 2' },
          ]}
        />
        <UiComponents.CustomRadio
          label="Radio Name"
          id="radioName"
          required={true}
          name="radioName"
          options={[
            { value: '1', label: 'Radio 1' },
            { value: '2', label: 'Radio 2' },
          ]}
          groupStyles={{
            flexDirection: 'row',
          }}
        />
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Text Editor
          </Typography>
        </Box>
        <Box sx={{ gridColumn: 'span 3' }}>
          <UiComponents.CustomHtmlEditor
            value={''}
            setValue={(value) => {
              console.log(value);
            }}
            height="300px"
          />
        </Box>
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            File Upload
          </Typography>
        </Box>
        <Box sx={{ gridColumn: 'span 3' }}>
          <UiComponents.CustomFileUpload
            setFiles={(value) => console.log(value)}
            files={[]}
            id="files"
            label="Upload File"
            subLabel="Upload a file with a maximum size of 1MB"
          />
        </Box>
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Stepper
          </Typography>
        </Box>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Box sx={{ width: '100%', mb: 2 }}>
            <Stepper activeStep={activeStep} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
        </Box>
      </Box>

      <Box sx={headingSection}>
        {true && (
          <>
            <Box sx={{ display: 'flex', gap: 4 }}></Box>
          </>
        )}
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Notices
          </Typography>
        </Box>
        <UiComponents.CustomNotice
          text="Your response has been saved"
          variant="outlined"
          severity="success"
          sx={{ width: '100%' }}
        />
        <UiComponents.CustomNotice
          text="There are some unsaved changes. "
          variant="outlined"
          severity="warning"
          sx={{ width: '100%' }}
        />
        <UiComponents.CustomNotice
          text="The article is not allowed to be checked-in."
          variant="outlined"
          severity="error"
          sx={{ width: '100%' }}
        />
        <UiComponents.CustomNotice
          text="Your response has been saved"
          variant="filled"
          severity="success"
          sx={{ width: '100%' }}
        />
        <UiComponents.CustomNotice
          text="There are some unsaved changes. "
          variant="filled"
          severity="warning"
          sx={{ width: '100%' }}
        />
        <UiComponents.CustomNotice
          text="The article is not allowed to be checked-in."
          variant="filled"
          severity="error"
          sx={{ width: '100%' }}
        />
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            DatePicker
          </Typography>
        </Box>
        <UiComponents.CustomDatePicker
          onChange={() => console.log('sdf')}
          name="date"
          label="Date Picker Small"
          size="small"
        />
        <UiComponents.CustomDatePicker
          onChange={() => console.log('sdf')}
          name="date"
          label="Date Picker Medium"
          size="medium"
        />
        <UiComponents.CustomDatePicker
          onChange={() => console.log('sdf')}
          name="date"
          label="Date Picker Large"
          size="large"
        />
      </Box>
      <Box sx={headingSection}>
        <Box sx={{ gridColumn: 'span 3' }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            TimePicker
          </Typography>
        </Box>
        <UiComponents.CustomTimePicker
          label="Date Picker Small"
          size="small"
          onChange={() => console.log('sdf')}
          name="time"
        />
        <UiComponents.CustomTimePicker
          label="Date Picker Medium"
          onChange={() => console.log('sdf')}
          name="timer"
          size="medium"
        />
        <UiComponents.CustomTimePicker
          onChange={() => console.log('sdf')}
          name="time"
          label="Date Picker Large"
          size="large"
        />
      </Box>
    </React.Fragment>
  );
};

export default FormElements;
