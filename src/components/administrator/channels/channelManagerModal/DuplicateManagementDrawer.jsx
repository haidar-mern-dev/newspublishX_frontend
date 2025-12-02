import { Box, Grid, SwipeableDrawer, Typography } from '@mui/material';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { showDuplicateManager } from '../../../../api/admin';
import { getSubSection } from '../../../../api/stories';
import { fetchDropdownData } from '../../../../store/actions/dropdownActions';
import { 
  getFieldProps, 
  transformDropdownOptions, 
  transformFromApiResponse 
} from '../../../../utils/admin/duplicateManagement';
import {
  CustomButton,
  CustomCheckbox,
  CustomDatePicker,
  CustomRadio,
  CustomSelect,
  CustomInput
} from '../../../ui';

const DuplicateManagementDrawer = ({ open, onClose, formik, isEdit, isView, viewId }) => {
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const [sourceSubSections, setSourceSubSections] = useState([]);
  const [destinationSubSections, setDestinationSubSections] = useState([]);

  useEffect(() => {
    if (!dropdownData.channels?.length || !dropdownData.sections?.length || !dropdownData.statuses?.length || !dropdownData.storyFlag?.length) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);

  useEffect(() => {
    const fetchSubSections = async () => {
      if (formik.values.source?.section?.value) {
        const response = await getSubSection({ section_id: formik.values.source.section.value });
        if (response?.success) {
          setSourceSubSections(transformDropdownOptions(response.data, 'subs_id', 'subs_name'));
        } else {
          setSourceSubSections([]);
        }
      } else {
        setSourceSubSections([]);
      }
    };
    fetchSubSections();
  }, [formik.values.source?.section]);

  useEffect(() => {
    const fetchSubSections = async () => {
      if (formik.values.destination?.section?.value) {
        const response = await getSubSection({ section_id: formik.values.destination.section.value });
        if (response?.success) {
          setDestinationSubSections(transformDropdownOptions(response.data, 'subs_id', 'subs_name'));
        } else {
          setDestinationSubSections([]);
        }
      } else {
        setDestinationSubSections([]);
      }
    };
    fetchSubSections();
  }, [formik.values.destination?.section]);

  useEffect(() => {
    const fetchViewData = async () => {
      if ((isView || isEdit) && viewId && open) {
        const response = await showDuplicateManager({ id: viewId });
        if (response?.success && response.data) {
          const transformedData = transformFromApiResponse(response.data);
          formik.setValues(transformedData);
        }
      }
    };
    fetchViewData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isView, isEdit, viewId, open]);

  // Channel options
  const channelOptions = transformDropdownOptions(dropdownData.channels, 'PUB_ID', 'PUB_NAME');
  const sectionOptions = transformDropdownOptions(dropdownData.sections, 'SEC_ID', 'SEC_NAME');
  const statusOptions = transformDropdownOptions(dropdownData.statuses, 'STA_ID', 'STA_NAME');
  const storyFlagOptions = transformDropdownOptions(dropdownData.storyFlag, 'af_id', 'af_value');

  return (
    <SwipeableDrawer anchor="right" open={open} onClose={onClose}>
      <form onSubmit={formik.handleSubmit}>
        <Box sx={{ padding: '24px', width: '65vw', height: '97vh' }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '12px',
            }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 700, letterSpacing: '-0.5px' }}
            >
              {isEdit
                ? 'Edit Duplicate Management'
                : isView
                ? 'View Duplicate Management'
                : 'Add Duplicate Management'}
            </Typography>
            <X onClick={onClose} style={{ cursor: 'pointer' }} />
          </Box>
          
          <Box
            sx={{ maxHeight: '90%', overflowY: 'auto', marginBottom: '14px' }}
          >
            <Grid container spacing={8}>
              {/* Preset Name */}
              <Grid item xs={12}>
                <CustomInput
                  label="Preset Name"
                  value={formik.values.presetName}
                  onChange={(e) => formik.setFieldValue('presetName', e.target.value)}
                  disabled={isView}
                  fullWidth
                  error={formik.touched.presetName && Boolean(formik.errors.presetName)}
                  helperText={formik.touched.presetName && formik.errors.presetName}
                />
              </Grid>
              
              {/* Source Parameters */}
              <Grid item xs={6}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 550, marginBottom: 2 }}
                >
                  Source Parameters
                </Typography>
                
                <CustomSelect
                  isMultiple={false}
                  value={formik.values.source?.channel?.value}
                  label="Channel"
                  options={channelOptions}
                  {...getFieldProps(formik, 'source', 'channel')}
                  error={formik.touched.source?.channel && Boolean(formik.errors.source?.channel)}
                  helperText={formik.touched.source?.channel && formik.errors.source?.channel}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Section"
                  value={formik.values.source?.section?.value}
                  options={sectionOptions}
                  {...getFieldProps(formik, 'source', 'section')}
                  error={formik.touched.source?.section && Boolean(formik.errors.source?.section)}
                  helperText={formik.touched.source?.section && formik.errors.source?.section}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Sub Section"
                  value={formik.values.source?.subSection?.value}
                  options={sourceSubSections}
                  {...getFieldProps(formik, 'source', 'subSection')}
                  error={formik.touched.source?.subSection && Boolean(formik.errors.source?.subSection)}
                  helperText={formik.touched.source?.subSection && formik.errors.source?.subSection}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Status"
                  value={formik.values.source?.status?.value}
                  options={statusOptions}
                  {...getFieldProps(formik, 'source', 'status')}
                  error={formik.touched.source?.status && Boolean(formik.errors.source?.status)}
                  helperText={formik.touched.source?.status && formik.errors.source?.status}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Story Flag"
                  value={formik.values.source?.storyFlag?.value}
                  options={storyFlagOptions}
                  {...getFieldProps(formik, 'source', 'storyFlag')}
                  error={formik.touched.source?.storyFlag && Boolean(formik.errors.source?.storyFlag)}
                  helperText={formik.touched.source?.storyFlag && formik.errors.source?.storyFlag}
                  disabled={isView}
                />

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <CustomDatePicker
                      label="From Date"
                      value={formik.values.source?.fromDate || null}
                      onChange={(e) => formik.setFieldValue('source.fromDate', e.target.value)}
                      disabled={isView}
                      error={formik.touched.source?.fromDate && Boolean(formik.errors.source?.fromDate)}
                      helperText={formik.touched.source?.fromDate && formik.errors.source?.fromDate}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomDatePicker
                      label="To Date"
                      value={formik.values.source?.toDate || null}
                      onChange={(e) => formik.setFieldValue('source.toDate', e.target.value)}
                      disabled={isView}
                      error={formik.touched.source?.toDate && Boolean(formik.errors.source?.toDate)}
                      helperText={formik.touched.source?.toDate && formik.errors.source?.toDate}
                    />
                  </Grid>
                </Grid>
              </Grid>
              
              {/* Destination Parameters */}
              <Grid item xs={6}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 550, marginBottom: 2 }}
                >
                  Destination Parameters
                </Typography>
                
                <CustomSelect
                  isMultiple={false}
                  label="Channel"
                  value={formik.values.destination?.channel?.value}
                  options={channelOptions}
                  {...getFieldProps(formik, 'destination', 'channel')}
                  error={formik.touched.destination?.channel && Boolean(formik.errors.destination?.channel)}
                  helperText={formik.touched.destination?.channel && formik.errors.destination?.channel}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Section"
                  value={formik.values.destination?.section?.value}
                  options={sectionOptions}
                  {...getFieldProps(formik, 'destination', 'section')}
                  error={formik.touched.destination?.section && Boolean(formik.errors.destination?.section)}
                  helperText={formik.touched.destination?.section && formik.errors.destination?.section}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Sub Section"
                  value={formik.values.destination?.subSection?.value}
                  options={destinationSubSections}
                  {...getFieldProps(formik, 'destination', 'subSection')}
                  error={formik.touched.destination?.subSection && Boolean(formik.errors.destination?.subSection)}
                  helperText={formik.touched.destination?.subSection && formik.errors.destination?.subSection}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Status"
                  value={formik.values.destination?.status?.value}
                  options={statusOptions}
                  {...getFieldProps(formik, 'destination', 'status')}
                  error={formik.touched.destination?.status && Boolean(formik.errors.destination?.status)}
                  helperText={formik.touched.destination?.status && formik.errors.destination?.status}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Story Flag"
                  value={formik.values.destination?.storyFlag?.value}
                  options={storyFlagOptions}
                  {...getFieldProps(formik, 'destination', 'storyFlag')}
                  error={formik.touched.destination?.storyFlag && Boolean(formik.errors.destination?.storyFlag)}
                  helperText={formik.touched.destination?.storyFlag && formik.errors.destination?.storyFlag}
                  disabled={isView}
                />
                
                <CustomSelect
                  isMultiple={false}
                  label="Change Original Article Status"
                  value={formik.values.destination?.changeOriginalArticleStatus?.value}
                  options={statusOptions}
                  {...getFieldProps(formik, 'destination', 'changeOriginalArticleStatus')}
                  error={formik.touched.destination?.changeOriginalArticleStatus && Boolean(formik.errors.destination?.changeOriginalArticleStatus)}
                  helperText={formik.touched.destination?.changeOriginalArticleStatus && formik.errors.destination?.changeOriginalArticleStatus}
                  disabled={isView}
                />

                <Grid item xs={12}>
                  <CustomRadio
                    row
                    label="Copy Images"
                    name="radioGroup"
                    value={formik.values.radioGroup}
                    onChange={formik.handleChange}
                    options={[
                      { label: 'Linked Images', value: 1 },
                      { label: 'Original Images', value: 2 },
                    ]}
                    disabled={isView}
                  />
                </Grid>
                
                <Grid item xs={12} sx={{ paddingTop: '12px !important' }}>
                  <CustomCheckbox
                    label="Exclude Duplicate"
                    name="excludeDuplicate"
                    checked={formik.values.excludeDuplicate}
                    onChange={formik.handleChange}
                    disabled={isView}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Box>
          
          <Box
            sx={{ display: 'flex', justifyContent: 'end', padding: '0px 12px' }}
          >
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              type="submit"
              disabled={isView || formik.isSubmitting}
            >
              {formik.isSubmitting ? 'Saving...' : 'Save'}
            </CustomButton>
          </Box>
        </Box>
      </form>
    </SwipeableDrawer>
  );
};

DuplicateManagementDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  formik: PropTypes.object.isRequired,
  isEdit: PropTypes.bool,
  isView: PropTypes.bool,
  viewId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default DuplicateManagementDrawer; 