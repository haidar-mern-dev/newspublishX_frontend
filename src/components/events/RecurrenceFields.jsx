import { Grid } from '@mui/material';
import * as UiComponents from '../ui';

const RecurrenceFields = ({
  recurrence,
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  setFieldValue,
}) => {
  const endDropdown = [
    { value: 'after', label: 'After' },
    { value: 'onDate', label: 'On Date' },
  ];
  const assignedTo = [
    { value: 'Need1API1', label: 'API Pending1' },
    { value: 'NeedAPI1', label: 'API Pending2' },
    { value: 'NeedAPI2', label: 'API Pending3' },
  ];
  const user = 'User 3';

  if (!recurrence) return null;
  return (
    <>
      {recurrence !== 'Single_Event' && (
        <Grid item xs={12} sm={12} md={12}>
          <UiComponents.CustomSelect
            id="end"
            label="End"
            name="end"
            value={values.end}
            onChange={(e) => {
              const selected = e.target.value;

              setFieldValue('end', e.target.value);

              setFieldValue('daily', '');
              setFieldValue('endON', null);
            }}
            onBlur={handleBlur}
            options={endDropdown}
            error={touched.end && !!errors.end}
            helperText={touched.end && errors.end}
            required
          />
        </Grid>
      )}
      {values.end?.value === 'after' && (
        <Grid item xs={12} sm={2}>
          <UiComponents.CustomInput
            label="Daily"
            id="daily"
            name="daily"
            type="number"
            value={values.daily || ''}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.daily && !!errors.daily}
            helperText={touched.daily && errors.daily}
            required
          />
        </Grid>
      )}

      {values.end?.value === 'onDate' && (
        <Grid item xs={12} sm={6}>
          <UiComponents.CustomDatePicker
            id="endON"
            label="End On"
            name="endON"
            value={values.endON}
            onChange={(val) => setFieldValue('endON', val)}
            error={touched.endON && !!errors.endON}
            helperText={touched.endON && errors.endON}
            required
          />
        </Grid>
      )}

      <Grid item xs={12} sm={12} md={12}>
        <UiComponents.CustomInput
          label="Task Name"
          id="taskName"
          name="taskName"
          value={values.taskName}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.taskName && !!errors.taskName}
          helperText={touched.taskName && errors.taskName}
          required
        />
      </Grid>
      <Grid item xs={12} sm={6} md={6}>
        <UiComponents.CustomSelect
          id="assignedTo"
          label="Assigned To"
          name="assignedTo"
          value={values.assignedTo}
          onChange={(e) => setFieldValue('assignedTo', e.target.value)}
          onBlur={handleBlur}
          options={assignedTo}
          error={touched.assignedTo && !!errors.assignedTo}
          helperText={touched.assignedTo && errors.assignedTo}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={6}>
        <UiComponents.CustomInput
          label="Assign From"
          id="assignFrom"
          name="assignFrom"
          value={user}
          required
          disabled
        />
      </Grid>
      <Grid item xs={12} sm={12} md={12}>
        <UiComponents.CustomTextarea
          label="Task Description"
          id="taskdescription"
          name="taskdescription"
          value={values.taskdescription}
          onChange={handleChange}
          onBlur={handleBlur}
          minRows={3}
          required
        />
      </Grid>
    </>
  );
};

export default RecurrenceFields;
