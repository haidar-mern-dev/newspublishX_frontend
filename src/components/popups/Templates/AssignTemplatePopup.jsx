import { Box, Grid } from '@mui/material';
import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { assignTemplate } from '../../../api/templates';
import { fetchDropdownData } from '../../../store/actions/dropdownActions';
import Images from '../../../utils/images';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const AssignTemplatePopup = ({ open, handleClose, templateId }) => {
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const [formData, setFormData] = useState({
    channel: [],
    section: [],
    page: [],
    issueDate: new Date(),
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const publicationsList =
    dropdownData?.channels?.map((channel) => ({
      value: channel.PUB_ID,
      label: channel.PUB_NAME,
    })) || [];

  const pageNumberList =
    dropdownData?.pageNumbers?.map((page) => ({
      value: page.value,
      label: page.title,
    })) || [];

  const sectionList =
    dropdownData?.sections?.map((section) => ({
      value: section.SEC_ID,
      label: section.SEC_NAME,
    })) || [];

  useEffect(() => {
    if (dropdownData.channels?.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);

  const handleAssign = async () => {
    try {
      setIsSubmitting(true);
      const payload = {
        channel_ids: formData.channel.length > 0 
          ? formData.channel.map(item => item.value) 
          : undefined,
        section_ids: formData.section.length > 0 
          ? formData.section.map(item => item.value) 
          : undefined,
        pages: formData.page.length > 0 
          ? formData.page.map(item => item.value) 
          : undefined,
        issue_date: dayjs(formData.issueDate).format('YYYY-MM-DD'),
        template_type_ids: templateId ? [templateId] : [],
      };

      const response = await assignTemplate(payload);
      if (response.success) {
        toast.success('Template assigned successfully');
        handleClose();
      } else {
        toast.error('Failed to assign template');
      }
    } catch (error) {
      console.error('Error assigning template:', error);
      toast.error('Failed to assign template');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChannelChange = (event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      channel: typeof value === 'string' ? value.split(',') : value
    }));
  };

  const handleSectionChange = (event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      section: typeof value === 'string' ? value.split(',') : value
    }));
  };

  const handlePageChange = (event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      page: typeof value === 'string' ? value.split(',') : value
    }));
  };

  const handleDateChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      issueDate: value
    }));
  };

  return (
    <>
      <ReusableModal open={open} handleClose={handleClose} title="Reserve_File">
        <Box className="noBg">
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            <Box
              className="images-full"
              sx={{
                width: '220px',
              }}
            >
              <UiComponents.CustomImage src={Images.defaultImage} />
            </Box>
            <Box className="template-right-content">
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <UiComponents.CustomSelect
                    label="Channel"
                    size="large"
                    value={formData.channel}
                    onChange={handleChannelChange}
                    options={publicationsList}
                    isMultiple={true}
                  />
                </Grid>
                <Grid item xs={12}>
                  <UiComponents.CustomSelect
                    label="Section"
                    size="large"
                    value={formData.section}
                    onChange={handleSectionChange}
                    options={sectionList}
                    isMultiple={true}
                  />
                </Grid>

                <Grid item xs={12}>
                  <UiComponents.CustomDatePicker
                    label="Issue Date"
                    placeholder="Select Date"
                    value={formData.issueDate}
                    onChange={handleDateChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <UiComponents.CustomSelect
                    label="Page"
                    size="large"
                    value={formData.page}
                    onChange={handlePageChange}
                    options={pageNumberList}
                    isMultiple={true}
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>

          <Box mt={7} display="flex" justifyContent="flex-end" gap={5}>
            <UiComponents.CustomButton
              variant="outlined"
              size="large"
              color="primary"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Close
            </UiComponents.CustomButton>
            <UiComponents.CustomButton
              variant="contained"
              size="large"
              color="primary"
              onClick={handleAssign}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Assigning...' : 'Assign'}
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

AssignTemplatePopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  templateId: PropTypes.number,
};

export default AssignTemplatePopup;
