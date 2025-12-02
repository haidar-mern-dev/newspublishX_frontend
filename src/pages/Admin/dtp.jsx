import { Grid } from '@mui/material';
import { useFormik } from 'formik';
import React, { useState } from 'react';
import * as Yup from 'yup';

import DtpServersUrlsModel from '../../components/admin/DtpServersUrlsModel';
import Header from '../../components/common/Header';
import * as UiComponents from '../../components/ui';

const Dtp = () => {
  const [openRoutingModal, setOpenRoutingModal] = useState(false);

  const handleOpenRoutingModal = () => {
    setOpenRoutingModal(true);
  };

  const handleCloseRoutingModal = () => {
    setOpenRoutingModal(false);
  };

  const dummyRoutingData = {
    routes: [
      {
        id: 1,
        route: 'http://example.com/ids_handler',
        action: 'action1',
        active: true,
      },
      {
        id: 2,
        route: 'http://anotherexample.com/ids_handler',
        action: 'action2',
        active: false,
      },
    ],
  };
  const formik = useFormik({
    initialValues: {
      isActive: false,
      serviceUrl: '',
      pdfTimeout: '',
      indesignTags: '',
    },
    validationSchema: Yup.object().shape({
      serviceUrl: Yup.string().required('Service URL is required'),
      pdfTimeout: Yup.number()
        .required('PDF Timeout is required')
        .typeError('Must be a number'),
      indesignTags: Yup.string().required('InDesign Tags are required'),
    }),
    onSubmit: (values) => {
      console.log('Saving DTP config:', values);
      // TODO: Replace with API call
    },
  });

  const handleBack = () => {
    // TODO: implement navigation or state update
    console.log('Go back');
  };

  const breadCrumbs = [
    { label: 'Dashboard', to: '/administrator' },
    { label: 'DTP', to: '/dtp' },
  ];

  return (
    <>
      <Header title="DTP" breadcrumbs={breadCrumbs} isBackButton={true}>
        <UiComponents.CustomButton
          variant="contained"
          color="primary"
          size="large"
        >
          Save
        </UiComponents.CustomButton>
      </Header>

      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={4}>
          <Grid item xs={12}>
            <UiComponents.CustomButton
              variant="contained"
              color="primary"
              size="medium"
              onClick={handleOpenRoutingModal}
            >
              DTP Service URLs
            </UiComponents.CustomButton>
          </Grid>
          <Grid item xs={12}>
            <UiComponents.CustomCheckbox
              label="Active DTP"
              name="isActive"
              checked={formik.values.isActive}
              onClick={formik.handleChange}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <UiComponents.CustomInput
              label="PDF Profile Timeout (in seconds)"
              name="pdfTimeout"
              type="number"
              value={formik.values.pdfTimeout}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.pdfTimeout && Boolean(formik.errors.pdfTimeout)
              }
              helperText={formik.touched.pdfTimeout && formik.errors.pdfTimeout}
            />
          </Grid>

          <Grid item xs={12} md={9}>
            <UiComponents.CustomTextarea
              label="InDesign Tags"
              name="indesignTags"
              value={formik.values.indesignTags}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.indesignTags &&
                Boolean(formik.errors.indesignTags)
              }
              helperText={
                formik.touched.indesignTags && formik.errors.indesignTags
              }
            />
          </Grid>
        </Grid>
      </form>
      <DtpServersUrlsModel
        open={openRoutingModal}
        onClose={handleCloseRoutingModal}
        routingData={dummyRoutingData}
        loading={false}
        channelId="dummy-channel-id"
      />
    </>
  );
};

export default Dtp;
