import { Box, CircularProgress } from '@mui/material';
import { Formik, Form } from 'formik';
import { Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { toast } from 'sonner';
import { updateChannelRouting } from '../../../api/digitalBuilder';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';
import DraggableRoutingRow from './manage-routes-components/DraggableRoutingRow';

const ManageRoutingModal = ({
  open,
  onClose,
  routingData,
  loading: parentLoading,
  channelId,
}) => {
  const [routingList, setRoutingList] = useState(['']);
  const [routeFlagsOptions, setRouteFlagsOptions] = useState([]);
  const [redirectCodesOptions, setRedirectCodesOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (routingData && routingData.routes) {
      setRoutingList(routingData.routes);
    }
    if (routingData.route_flags) {
      setRouteFlagsOptions(
        routingData.route_flags.map((flag) => ({
          value: flag.key,
          label: flag.title,
        }))
      );
    }

    if (routingData.redirect_codes) {
      setRedirectCodesOptions(
        routingData.redirect_codes.map((code) => ({
          value: code.key,
          label: code.title,
        }))
      );
    }
  }, [routingData]);

  const handleRoutingSubmit = async (values) => {
    setLoading(true);
    const modifiedRoutingList = values.routingList.map((route, index) => ({
      ...route,
      route_flag: route.route_flag.value,
      redirect_code: route.redirect_code.value,
      route_order: index + 1,
    }));

    const routesUpdatedData = modifiedRoutingList;
    const newAddRoutes = [];
    // const newEditRoutes = [];
    const newDeleteRoutes = [];

    const deletedRoutes = routingList.filter(
      (initialRoute) =>
        !routesUpdatedData.some((route) => route.id === initialRoute.id)
    );
    deletedRoutes.forEach((route) => {
      newDeleteRoutes.push({ id: route.id });
    });

    const addedRoutes = routesUpdatedData.filter(
      (route) =>
        !routingList.some((initialRoute) => initialRoute.id === route.id)
    );
    addedRoutes.forEach((route) => {
      newAddRoutes.push(route);
    });

    // const editedRoutes = routesUpdatedData.filter((route) =>
    //   routingList.some(
    //     (initialRoute) =>
    //       initialRoute.id === route.id &&
    //       (initialRoute.route_from !== route.route_from ||
    //         initialRoute.route_flag !== route.route_flag ||
    //         initialRoute.redirect_code !== route.redirect_code)
    //   )
    // );

    // editedRoutes.forEach((route) => {
    //   newEditRoutes.push(route);
    // });

    const payload = {
      channel_id: channelId,
      routes: {
        ...(newAddRoutes.length > 0 && { add: newAddRoutes }),
        ...({ edit: modifiedRoutingList }),
        ...(newDeleteRoutes.length > 0 && { delete: newDeleteRoutes }),
      },
    };

    if (!payload.routes.add && !payload.routes.edit && !payload.routes.delete) {
      setLoading(false);
      toast.success('No Changing in Routes');
      return;
    }
    try {
      await updateChannelRouting(payload);
      setLoading(false);
      onClose();
      setRoutingList([]);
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
          route_from: route.route_from,
          route_flag: routeFlagsOptions.find(
            (option) => option.value === route.route_flag
          ) || { value: '', label: '' },
          redirect_code: redirectCodesOptions.find(
            (option) => option.value === route.redirect_code
          ) || { value: '', label: '' },
        }))
        : [],
  };

  return (
    <DndProvider backend={HTML5Backend}>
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
              route_from: '',
              route_flag: '',
              redirect_code: '',
            };
            setFieldValue('routingList', [...values.routingList, newRoute]);
          };

          const handleDelete = (routeId) => {
            const updatedRoutingList = values.routingList.filter(
              (route) => route.id !== routeId
            );
            setFieldValue('routingList', updatedRoutingList);
          };

          const moveRow = (fromIndex, toIndex) => {
            const updatedList = [...values.routingList];
            const [movedItem] = updatedList.splice(fromIndex, 1);
            updatedList.splice(toIndex, 0, movedItem);
            setFieldValue('routingList', updatedList);
          };

          return (
            <ReusableModal
              open={open}
              handleClose={() => {
                onClose();
                setRoutingList([]);
              }}
              title="Manage Routing"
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
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr',
                      alignItems: 'flex-end',
                      gap: 8,
                      '& > *': {
                        minHeight: '56px',
                      },
                    }}
                  >
                    {values.routingList.map((routeData, index) => (
                      <DraggableRoutingRow
                        key={routeData.id || `route-${index}`}
                        routeData={routeData}
                        index={index}
                        moveRow={moveRow}
                        routeFlagsOptions={routeFlagsOptions}
                        redirectCodesOptions={redirectCodesOptions}
                        setFieldValue={setFieldValue}
                        handleDelete={handleDelete}
                      />
                    ))}
                  </Box>
                  <UiComponents.CustomButton
                    size="large"
                    variant="outlined"
                    sx={{ width: 'fit-content' }}
                    startIcon={<Plus size={18} />}
                    onClick={handleAddNew}
                    disabled={loading}
                    type="button"
                  >
                    Add New
                  </UiComponents.CustomButton>
                  <Box
                    sx={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}
                  >
                    <UiComponents.CustomButton
                      size="large"
                      variant="contained"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? <CircularProgress size={24} /> : 'Save'}
                    </UiComponents.CustomButton>
                  </Box>
                </Box>
              </Form>
            </ReusableModal>
          );
        }}
      </Formik>
    </DndProvider>
  );
};

ManageRoutingModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  routingData: PropTypes.object.isRequired,
  loading: PropTypes.bool.isRequired,
  channelId: PropTypes.string.isRequired,
};

export default ManageRoutingModal;