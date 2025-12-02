import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { getPages, duplicateWidget } from '../../../api/digitalBuilder';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

const CopyWidgetModel = ({ show, handleClose, widgetId, refreshWidgets }) => {
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  const [loading, setLoading] = useState(true);
  const [pages, setPages] = useState([]);
  const [saveLoading, setSaveLoading] = useState(false);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const response = await getPages({ channel_id: activeChannelId });
        if (response.success && Array.isArray(response.data)) {
          const formattedPages = response.data.map((page) => ({
            value: page.p_id,
            label: page.p_title,
          }));
          setPages(formattedPages);
        } else {
          toast.error('Failed to load pages.');
          setPages([]);
        }
      } catch (error) {
        toast.error('Error fetching pages.');
        console.error('Error fetching pages:', error);
      } finally {
        setLoading(false);
      }
    };

    if (show) {
      setLoading(true);
      fetchPages();
    }
  }, [show, activeChannelId]);

  const formik = useFormik({
    initialValues: {
      selectedPage: '',
    },
    validationSchema: Yup.object({
      selectedPage: Yup.string().required('Please select a page'),
    }),
    onSubmit: async (values) => {
      try {
        setSaveLoading(true);
        const response = await duplicateWidget({
          widget_id: widgetId,
          page_id: values.selectedPage,
        });
        if (response.success) {
          toast.success('Widget copied successfully!');
          refreshWidgets();
          handleClose();
        } else {
          toast.error('Failed to copy widget.');
        }
      } catch (error) {
        console.error('Error duplicating widget:', error);
        toast.error('An error occurred while copying.');
      }
      setSaveLoading(false);
    },
  });

  return (
    <ReusableModal
      title="Copy Widget"
      open={show}
      handleClose={() => handleClose(false)}
      size={{ maxWidth: '600px' }}
    >
      <form onSubmit={formik.handleSubmit}>
        <Box
          sx={{
            maxHeight: '60vh',
            width: '100%',
            overflowY: 'auto',
            paddingBottom: '20px',
            '&::-webkit-scrollbar': { display: 'none' },
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {loading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              minHeight="100px"
            >
              <CircularProgress />
            </Box>
          ) : (
            <>
              <UiComponents.CustomSelect
                options={pages}
                label="Select Page"
                size="large"
                fullWidth
                name="selectedPage"
                value={
                  pages.find((p) => p.value === formik.values.selectedPage) ||
                  ''
                }
                onChange={(selectedOption) => {
                  formik.setFieldValue(
                    'selectedPage',
                    selectedOption.target.value.value
                  );
                }}
                error={
                  formik.touched.selectedPage &&
                  Boolean(formik.errors.selectedPage)
                }
                helperText={
                  formik.touched.selectedPage && formik.errors.selectedPage
                }
              />
            </>
          )}
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 2,
            marginTop: 3,
          }}
        >
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            onClick={handleClose}
            disabled={saveLoading}
          >
            Close
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            size="large"
            variant="contained"
            type="submit"
            disabled={!formik.values.selectedPage || loading || saveLoading}
          >
            {saveLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Save'
            )}
          </UiComponents.CustomButton>
        </Box>
      </form>
    </ReusableModal>
  );
};

CopyWidgetModel.propTypes = {
  show: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  widgetId: PropTypes.string.isRequired,
};

export default CopyWidgetModel;
