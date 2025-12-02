import { Box, CircularProgress } from '@mui/material';
import { Formik, Field, Form } from 'formik';
import { Plus, Search, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';




const DtpServersUrlsModel = ({
  open,
  onClose,
  routingData,
  loading: parentLoading,
  channelId,
}) => {
  const [routingList, setRoutingList] = useState(['']);
  const [actionOptions, setActionOptions] = useState([]);

  // Dummy data for routing and actions
  useEffect(() => {
    if (routingData && routingData.routes) {
      setRoutingList(routingData.routes);
    }
    setActionOptions([
      { value: 'action1', label: 'Action 1' },
      { value: 'action2', label: 'Action 2' },
    ]);
  }, [routingData]);

  const handleRoutingSubmit = async (values) => {
    setLoading(true);
    const modifiedRoutingList = values.routingList.map((route) => ({
      ...route,
      action: route.action.value,
    }));

    const routesUpdatedData = modifiedRoutingList;

    const payload = {
      channel_id: channelId,
      routes: routesUpdatedData,
    };

    try {
      setLoading(false);
      toast.success('Routing updated successfully');
    } catch (error) {
      setLoading(false);
      toast.error('Error updating routing: ' + error.message);
    }
  };

  const initialValues = {
    routingList:
      routingList.length > 0
        ? routingList.map((route) => ({
            id: route.id,
            route: route.route,
            action: actionOptions.find(
              (option) => option.value === route.action
            ) || { value: '', label: '' },
          }))
        : [],
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleRoutingSubmit}
      enableReinitialize={true}
    >
      {({ values, handleChange, handleBlur, setFieldValue, resetForm }) => {
        useEffect(() => {
          if (!open) {
            resetForm();
            setRoutingList([]);
          }
        }, [open, resetForm]);

        const handleAddNew = () => {
          const newRoute = {
            route: '',
            action: '',
          };
          setFieldValue('routingList', [...values.routingList, newRoute]);
        };

        const handleDelete = (routeId) => {
          const updatedRoutingList = values.routingList.filter(
            (route) => route.id !== routeId
          );
          setFieldValue('routingList', updatedRoutingList);
        };

        return (
          <ReusableModal
            open={open}
            handleClose={() => {
              onClose();
              setRoutingList([]);
            }}
            title="DTP Service URLs"
            size={{ maxWidth: '1220px !important' }}
            type="submit"
          >
            {parentLoading && (
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.7)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 10,
                }}
              >
                <CircularProgress />
              </Box>
            )}
            <Form>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  {values.routingList.map((routeData, index) => {
                    return (
                      <Box
                        sx={{
                          width: '100%',
                          display: 'flex',
                        }}
                        key={routeData.id}
                      >
                        <Box sx={{ width: 'calc(100% - 300px)' }}>
                          <Field
                            name={`routingList[${index}].route`}
                            as={UiComponents.CustomInput}
                            label="Urls"
                            size="large"
                          />
                        </Box>

                        <Box
                          sx={{
                            width: '300px',
                            display: 'flex',
                            gap: 4,
                            alignItems: 'flex-end',
                            justifyContent: 'flex-end',
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 7,
                            }}
                          >
                            <UiComponents.CustomCheckbox
                              label="Url Active"
                              name="urlActive"
                            />
                            <UiComponents.CustomButton
                              startIcon={<Search size={14} />}
                              variant="outlined"
                              type="button"
                            >
                              Tools
                            </UiComponents.CustomButton>
                          </Box>
                          <UiComponents.CustomIconButton
                            size="large"
                            color="error"
                            type="button"
                            onClick={() => handleDelete(routeData.id)}
                          >
                            <Trash2 size={14} />
                          </UiComponents.CustomIconButton>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
                <UiComponents.CustomButton
                  size="large"
                  variant="outlined"
                  sx={{ width: 'fit-content' }}
                  startIcon={<Plus size={18} />}
                  onClick={handleAddNew}
                  disabled={parentLoading}
                  type="button"
                >
                  Add New
                </UiComponents.CustomButton>
                <Box
                  sx={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}
                >
                  <UiComponents.CustomButton
                    size="large"
                    variant="outlined"
                    type="button"
                    disabled={parentLoading}
                    onClick={() => onClose()}
                  >
                    Close
                  </UiComponents.CustomButton>
                  <UiComponents.CustomButton
                    size="large"
                    variant="contained"
                    type="submit"
                    disabled={parentLoading}
                  >
                    {parentLoading ? <CircularProgress size={24} /> : 'Save'}
                  </UiComponents.CustomButton>
                </Box>
              </Box>
            </Form>
          </ReusableModal>
        );
      }}
    </Formik>
  );
};

DtpServersUrlsModel.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  routingData: PropTypes.object.isRequired,
  loading: PropTypes.bool.isRequired,
  channelId: PropTypes.string.isRequired,
};

export default DtpServersUrlsModel;
