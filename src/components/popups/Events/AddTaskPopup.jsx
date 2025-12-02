import { Box, CircularProgress, Grid } from '@mui/material';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { getChannels, getSection } from '../../../api/digitalBuilder';
import { getApiCallSafe } from '../../../api/methods';
import { getGroups, getUserList } from '../../../api/stories';
import ReusableModal from '../../common/ReusableModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomDatePicker,
  CustomInput,
  CustomSelect,
  CustomTextarea,
  CustomTimePicker
} from '../../ui';

const AddTaskPopup = ({
  open,
  handleClose,
  onSubmit,
  loading,
  isEdit,
  // eventData,
  id,
}) => {
  const [channels, setChannels] = useState([]);
  const [sections, setSections] = useState([]);
  const [groups, setGroups] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [isGroupTask, setIsGroupTask] = useState(false);
  const [users, setUsers] = useState([]);
  const [startTime, setStartTime] = useState(dayjs());
  const [endTime, setEndTime] = useState(dayjs().add(5, 'minute'));
  const currentUser = useSelector((state) => state.user);
  const [taskData, setTaskData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    location: Yup.string().required('Location is required'),
    description: Yup.string().required('Description is required'),
    section: Yup.object().required('Section is required'),
    publication: Yup.object().required('Publication is required'),
    status: Yup.object().required('Status is required'),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      publication: '',
      section: '',
      group: '',
      location: '',
      startDate: null,
      startTime: { target: { value: dayjs(), name: 'startTime' } },
      endDate: null,
      endTime: { target: { value: dayjs().add(5, 'minute'), name: 'endTime' } },
      description: '',
      assignedTo: currentUser?.id || '', // Set the logged-in user as "Assigned To"
      status: '',
    },
    validationSchema,
    onSubmit: (values) => {
      const res = onSubmit(values);
      if(res) {
        handleClose();
        formik.resetForm();
      }
    },
  });

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    submitCount,
  } = formik;

  useEffect(() => {
    const fetchChannelsAndGroups = async () => {
      try {
        setDropdownLoading(true);
        const [channelsRes, groupsRes, usersRes] = await Promise.all([
          getChannels(),
          getGroups(),
          getUserList(),
        ]);

        const mappedChannels = channelsRes?.data?.map((channel) => ({
          value: channel.PUB_ID,
          label: channel.PUB_NAME,
          // ...channel,
        }));
        setChannels(mappedChannels);

        const mappedGroups = groupsRes?.data.map((group) => ({
          value: group.gm_id,
          label: group.gm_name,
          // ...group,
        }));
        setGroups(mappedGroups);
        const mappedUsers = usersRes?.data?.map((user) => ({
          value: user.USERID,
          label: user.name,
          // ...user,
        }));
        setUsers(mappedUsers);

        setDropdownLoading(false);
      } catch (error) {
        console.error('Error fetching channels or groups:', error);
      }
    };

    if (open) {
      fetchChannelsAndGroups();
    }
  }, [open]);

  useEffect(() => {
    const fetchSection = async () => {
      try {
        let res;
        if (values?.publication?.value) {
          res = await getSection({ channel_id: [values.publication.value] });
        } else {
          res = await getSection();
        }

        if (res?.success) {
          const mappedSections = res.data.map((section) => ({
            value: section.SEC_ID,
            label: section.SEC_NAME,
          }));
          setSections(mappedSections);
        }
      } catch (err) {
        console.error('Error fetching related sections:', err);
        setSections([]);
      }
    };
    fetchSection();
  }, [values.publication]);

  // Options for Status Dropdown
  const statusOptions = [
    { value: 1, label: 'Not Started' },
    { value: 2, label: 'Pending' },
    { value: 3, label: 'Done' },
    { value: 4, label: 'Not Started - Office' },
    { value: 5, label: 'Cancelled' },
    { value: 6, label: '2252024' },
  ];

  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const fetchTaskData = async () => {
    setIsLoading(true);
    const res = await getApiCallSafe(
      `/stories/task/${id}`
    )
    if (res?.success)
      setTaskData(res?.data);
    else
      toast.error('Something went wrong while fetching task data');
  }

  useEffect(() => {
    if (isEdit && id) {
      fetchTaskData();
    }
  }, [id, isEdit]);

  useEffect(() => {
    if (isEdit && taskData) {
      const { at_name,
        at_publication,
        at_section,
        at_assignedto,
        group,
        at_place,
        at_start_date,
        at_end_date,
        at_description,
        at_status,
      } = taskData;
      setFieldValue('name', at_name);
      setFieldValue('publication', at_publication ? {
        value: at_publication.PUB_ID,
        label: at_publication.PUB_NAME
      } : null);
      setFieldValue('section', at_section ? {
        value: at_section.SEC_ID,
        label: at_section.SEC_NAME
      } : null);
      setFieldValue('isGroupTask', group ? true : false)
      setFieldValue('group', group ? {
        value: group.gm_id,
        label: group.gm_name,
      } : null);
      setFieldValue('location', at_place);
      setFieldValue('startDate', at_start_date);
      setFieldValue('startTime',
        {
          target:
          {
            value: dayjs(at_start_date).toISOString(),
            name: 'startTime'
          }
        });
      setStartTime(dayjs(at_start_date).toISOString());
      setFieldValue('endDate', at_end_date);
      setFieldValue('endTime',
        {
          target:
          {
            value: dayjs(at_end_date).toISOString(),
            name: 'endTime'
          }
        });
      setEndTime(dayjs(at_end_date).toISOString());
      setFieldValue('description', at_description);
      setFieldValue('assignedTo', at_assignedto ? {
        value: at_assignedto.USERID,
        label: at_assignedto.name
      } : null)
      setFieldValue('status', at_status ? {
        value: at_status.ts_id,
        label: at_status.ts_name
      } : null)
      setIsLoading(false);
    }
  }, [taskData]);

  return (
    <ReusableModal open={open} handleClose={handleClose} title={isEdit ? 'Edit Task' : 'Add Task'}>
      <Box className="noBg">
        {loading || isLoading ? <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="300px"
        >
          <CircularProgress />
        </Box> :
          <form onSubmit={handleSubmit}>
            <Grid container spacing={6}>
              <Grid item xs={12} sm={6} md={6}>
                <CustomInput
                  label="Task Name"
                  id="name"
                  name="name"
                  inputRef={inputRef}
                  // autoFocus={true}
                  value={values.name}
                  onChange={handleChange}
                  error={touched.name && !!errors.name}
                  helperText={touched.name && errors.name}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6} md={6}>
                <CustomSelect
                  label="Publication"
                  name="publication"
                  value={values.publication}
                  onChange={(e) => setFieldValue('publication', e.target.value)}
                  onBlur={handleBlur}
                  options={channels}
                  error={touched.publication && !!errors.publication}
                  helperText={touched.publication && errors.publication}
                  loading={dropdownLoading}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6} md={6}>
                <CustomSelect
                  label="Section"
                  name="section"
                  value={values.section}
                  onChange={(e) => setFieldValue('section', e.target.value)}
                  onBlur={handleBlur}
                  options={sections}
                  error={touched.section && !!errors.section}
                  helperText={touched.section && errors.section}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomInput
                  label="Location"
                  id="location"
                  name="location"
                  value={values.location}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.location && !!errors.location}
                  helperText={touched.location && errors.location}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomCheckbox
                  label="Is Group Task"
                  name="isGroupTask"
                  checked={isGroupTask}
                  onChange={(e) => setIsGroupTask(e.target.checked)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomSelect
                  label="Group"
                  name="group"
                  value={values.group}
                  onChange={(e) => setFieldValue('group', e.target.value)}
                  onBlur={handleBlur}
                  options={groups}
                  error={touched.group && !!errors.group}
                  helperText={touched.group && errors.group}
                  disabled={!isGroupTask} // Disabled if not a Group task
                />
              </Grid>

              <Grid item xs={12} sm={6} md={7}>
                <CustomDatePicker
                  label="Start Date"
                  name="startDate"
                  value={values.startDate}
                  onChange={(val) => setFieldValue('startDate', val)}
                  error={touched.startDate && !!errors.startDate}
                  helperText={touched.startDate && errors.startDate}
                  disablePast={isEdit ? false : true}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={5}>
                <CustomTimePicker
                  label="Start Time"
                  name="startTime"
                  value={startTime}
                  onChange={(val) => {
                    setStartTime(val.target.value);
                    setFieldValue('startTime', val);
                  }}
                  error={touched.startTime && !!errors.startTime}
                  helperText={touched.startTime && errors.startTime}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={7}>
                <CustomDatePicker
                  label="End Date"
                  name="endDate"
                  value={values.endDate}
                  onChange={(val) => setFieldValue('endDate', val)}
                  error={touched.endDate && !!errors.endDate}
                  helperText={touched.endDate && errors.endDate}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={5}>
                <CustomTimePicker
                  label="End Time"
                  name="endTime"
                  value={endTime}
                  onChange={(val) => {
                    setEndTime(val.target.value);
                    setFieldValue('endTime', val)
                  }}
                  error={touched.endTime && !!errors.endTime}
                  helperText={touched.endTime && errors.endTime}
                />
              </Grid>

              <Grid item xs={12} sm={12} md={12}>
                <CustomTextarea
                  label="Task Description"
                  id="description"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  minRows={3}
                  error={touched.description && !!errors.description}
                  helperText={touched.description && errors.description}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={6}>
                <CustomSelect
                  label="Status"
                  name="status"
                  value={values.status}
                  onChange={handleChange}
                  options={statusOptions} // Added status options
                  error={(touched.status || submitCount > 0) && !!errors.status}
                  helperText={(touched.status || submitCount > 0) && errors.status}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6} md={6}>
                <CustomSelect
                  label="Assign To"
                  name="assignedTo"
                  value={values.assignedTo}
                  onChange={handleChange}
                  options={users}
                  error={touched.assignedTo && !!errors.assignedTo}
                  helperText={touched.assignedTo && errors.assignedTo}
                />
              </Grid>
            </Grid>

            <Box mt={7} display="flex" justifyContent="flex-end" gap={5}>
              <CustomButton
                variant="outlined"
                size="large"
                color="primary"
                onClick={handleClose}
              >
                Close
              </CustomButton>
              <CustomButton
                variant="contained"
                size="large"
                color="primary"
                type="submit"
                disabled={loading}
              >
                save
              </CustomButton>
            </Box>
          </form>
        }
      </Box>
    </ReusableModal>
  );
};

AddTaskPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  loading: PropTypes.bool,
  isEdit: PropTypes.bool,
  id: PropTypes.number || PropTypes.string || null,
};

export default AddTaskPopup;
