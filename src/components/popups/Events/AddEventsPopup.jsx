import { Box, CircularProgress, Grid } from '@mui/material';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import * as Yup from 'yup';

import { getChannels, getSection } from '../../../api/digitalBuilder';
import { getGroups } from '../../../api/stories';
import ReusableModal from '../../common/ReusableModal';

import {
  CustomButton,
  CustomDatePicker,
  CustomInput,
  CustomRadio,
  CustomSelect,
  CustomTextarea,
  CustomTimePicker
} from '../../ui';

const AddEventsPopup = ({
  open,
  handleClose,
  onSubmit,
  loading,
  isEdit,
  eventData
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [channels, setChannels] = useState([]);
  const [sections, setSections] = useState([]);
  const [groups, setGroups] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [startTime, setStartTime] = useState(dayjs());
  const [endTime, setEndTime] = useState(dayjs().add(5, 'minute'));
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    location: Yup.string().required('Location is required'),
    publication: Yup.object().required('Publication is required'),
    section: Yup.object().required('Section is required'),
    group: Yup.object().required('Group is required'),
    startDate: Yup.object().required('Start Date is required'),
    endDate: Yup.object().required('End Date is required'),
    startTime: Yup.object().required('Start Time is required'),
    endTime: Yup.object().required('End Time is required'),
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
      recurrence: '',
    },
    validationSchema,
    onSubmit: (values) => {
      const res = onSubmit(values);
      if (res) {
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
  } = formik;

  useEffect(() => {
    const fetchChannelsAndGroups = async () => {
      try {
        setDropdownLoading(true);
        const [channelsRes, groupsRes] = await Promise.all([
          getChannels(),
          getGroups(),
        ]);

        const mappedChannels = channelsRes?.data?.map((channel) => ({
          value: channel.PUB_ID,
          label: channel.PUB_NAME,
          ...channel,
        }));
        setChannels(mappedChannels);
        const mappedGroups = groupsRes?.data.map((group) => ({
          value: group.gm_id,
          label: group.gm_name,
          ...group,
        }));
        setGroups(mappedGroups);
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

        if (values?.channel?.value) {
          res = await getSection({ channel_id: [values.channel.value] });
        } else {
          res = await getSection();
        }

        if (res?.success) {
          const mappedSections = res.data.map((section) => ({
            value: section.SEC_ID,
            label: section.SEC_NAME,
            // ...section,
          }));
          setSections(mappedSections);
        }
      } catch (err) {
        console.error('Error fetching related sections:', err);
        setSections([]);
      }
    };
    fetchSection();
  }, [values.channel]);

  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isEdit) {
      setIsLoading(true)
      const {
        event_name,
        event_pub,
        event_sec,
        group,
        event_location,
        startDate,
        endDate,
        event_desc,
        event_recurrence
      } = eventData;
      
      setFieldValue('name', event_name); startDate
      setFieldValue('publication', event_pub ? {
        value: event_pub.PUB_ID,
        label: event_pub.PUB_NAME
      } : null);
      setFieldValue('section', event_sec ? {
        value: event_sec.SEC_ID,
        label: event_sec.SEC_NAME
      } : null);
      setFieldValue('group', group ? {
        value: group.gm_id,
        label: group.gm_name,
      } : null);
      setFieldValue('location', event_location);
      setFieldValue('startDate', dayjs(startDate));
      setFieldValue('startTime', { target: { value: dayjs(startDate).toISOString(), name: 'startTime' } });
      setStartTime(dayjs(startDate).toISOString()),
        setFieldValue('endDate', dayjs(endDate));
      setFieldValue('endTime', { target: { value: dayjs(endDate).toISOString(), name: 'endTime' } });
      setEndTime(dayjs(endDate).toISOString());
      setFieldValue('description', event_desc);
      setFieldValue('recurrence', event_recurrence);
    }
  }, [isEdit]);

  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title={isEdit ? 'Edit Event' : 'Add Event'}
    >
      <Box className="noBg">
        <form onSubmit={handleSubmit}>
          <Box flex="1 1 auto" pr={1}>
            <Grid container spacing={6}>
              <Grid item xs={12} sm={6} md={6}>
                <CustomInput
                  inputRef={inputRef}
                  label="Name"
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.name && !!errors.name}
                  helperText={touched.name && errors.name}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomSelect
                  id="Channel"
                  label="Publication"
                  name="publication"
                  value={values.publication}
                  onChange={(e) =>
                    setFieldValue('publication', e.target.value)
                  }
                  //onBlur={handleBlur}
                  options={channels}
                  error={touched.publication && !!errors.publication}
                  helperText={touched.publication && errors.publication}
                  loading={dropdownLoading}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomSelect
                  id="Section"
                  label="Section"
                  name="section"
                  value={values.section}
                  onChange={(e) => setFieldValue('section', e.target.value)}
                  //onBlur={handleBlur}
                  options={sections}
                  error={touched.section && !!errors.section}
                  helperText={touched.section && errors.section}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <CustomSelect
                  id="Group"
                  label="Group"
                  name="group"
                  value={values.group}
                  onChange={(e) => setFieldValue('group', e.target.value)}
                  //onBlur={handleBlur}
                  options={groups}
                  error={touched.group && !!errors.group}
                  helperText={touched.group && errors.group}
                  loading={dropdownLoading}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12}>
                <CustomTextarea
                  label="Location"
                  id="location"
                  name="location"
                  value={values.location}
                  onChange={handleChange}
                  //onBlur={handleBlur}
                  error={touched.location && !!errors.location}
                  helperText={touched.location && errors.location}
                  minRows={3}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6} md={7}>
                <CustomDatePicker
                  id="startDate"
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
                  id="startTime"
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
                  id="endDate"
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
                  id="endTime"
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
                  label="Description"
                  id="description"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  //onBlur={handleBlur}
                  minRows={3}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={12}>
                <CustomRadio
                  label=""
                  id="recurrence"
                  name="recurrence"
                  value={values.recurrence}
                  onChange={(e) =>
                    setFieldValue('recurrence', e.target.value)
                  }
                  options={[
                    { value: 'Single_Event', label: 'Single Event' },
                    { value: 'daily', label: 'Daily' },
                    { value: 'monthly', label: 'Monthly' },
                    { value: 'yearly', label: 'Yearly' },
                  ]}
                  groupStyles={{
                    flexDirection: 'row',
                  }}
                  className="events-radio-lists"
                />

              </Grid>

            </Grid>
          </Box>
          <Box
            className="bottom-sticky"
            mt={2}
            pt={2}
            display="flex"
            justifyContent="flex-end"
            gap={5}
          >
            <CustomButton
              variant="contained"
              size="large"
              color="primary"
              type="submit"
              disabled={loading}
              startIcon={
                loading ? (
                  <CircularProgress size={18} color="inherit" />
                ) : null
              }
            >
              {loading ? 'Saving...' : 'Save'}
            </CustomButton>
          </Box>
        </form>
      </Box>
    </ReusableModal>
  );
};

AddEventsPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  loading: PropTypes.bool,
  isEdit: PropTypes.bool,
  eventData: PropTypes.object,
};

export default AddEventsPopup;
