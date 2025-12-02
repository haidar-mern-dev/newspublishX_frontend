import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  Divider,
  Grid,
  Typography,
} from '@mui/material';
import { useFormik } from 'formik';
import { ArrowLeft, ChevronUp } from 'lucide-react';
import * as Yup from 'yup';

import TableComponent from '../../components/common/TableComponent';
import { CustomSelect } from '../../components/ui';

import style from './style.module.scss';

const EditProfilePrivilege = () => {
  const validationSchema = Yup.object().shape({
    role: Yup.object().required('Role is required'),
    user: Yup.object().required('Page Status is required'),
    type: Yup.object().required('Action Status is required'),
  });

  const formik = useFormik({
    initialValues: {
      role: '',
      pageStatus: '',
      actionStatus: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      console.log('Search Results:');
      const params = {
        role_id: values.role?.value || null,
        page_status_id: values.pageStatus?.value || null,
        action_status_id: values.actionStatus?.value || null,
      };

      try {
        // const response = await api.AuthorsManagement.search(params);
        console.log('Search Results:', params);
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        // setSubmitting(false);
      }
    },
  });

  const columns = [
    {
      label: 'Name',
      key: 'name',
      render: (value) => {
        return (
          <CustomSelect
            id="name"
            name="name"
            isMultiple={false}
            value={value?.name}
            options={[{ value: 1, label: 'Edit Profile Privilege' }]}
          />
        );
      },
    },
    {
      label: 'Access',
      key: 'access',
      type: 'text',
      render: (value) => value?.access || 'N/A',
    },
    {
      label: 'Description',
      key: 'description',
      type: 'text',
      render: (value) => value?.description || 'N/A',
    },
    {
      label: '',
      key: 'blank',
      type: 'text',
      render: (value) => value?.blank || 'N/A',
    },
  ];

  const dummyData = [
    {
      name: 1,
      access: 'Admin',
      description: 'This is a sample description',
      blank: 'Cancelled',
    },
    {
      name: { value: 1, label: 'Edit Profile Privilege' },
      access: 'Moderator',
      description: 'Another sample description',
      blank: 'Cancelled',
    },
    {
      name: 1,
      access: 'User',
      description: 'A third sample description',
      blank: 'For Publishing',
    },
    {
      name: { value: 1, label: 'Edit Profile Privilege' },
      access: 'N/A',
      description: 'No description available',
      blank: 'For Publishing',
    },
    {
      name: 1,
      access: 'N/A',
      description: 'N/A',
      blank: 'Test Text',
    },
  ];

  return (
    <div style={{ marginTop: '-80px' }}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box sx={{ position: 'relative', overflowY: 'auto' }}>
            <Box sx={{ overflowY: 'auto' }}>
              <form onSubmit={formik.handleSubmit}>
                <Card
                  sx={{
                    background: 'white',
                    padding: '32px',
                    marginBottom: '16px',
                  }}
                  id="generalInfo"
                >
                  <Box
                    sx={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <ArrowLeft
                        color="#838799"
                        style={{ cursor: 'pointer', marginRight: '8px' }}
                        onClick={() => window.history.back()}
                      />
                      <Typography className={style.Heading}>
                        Edit User Privileges
                      </Typography>
                    </Box>
                  </Box>
                </Card>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginBottom: '16px',
                  }}
                  id="userSetting"
                >
                  <Accordion
                    defaultExpanded
                    sx={{
                      border: 'none',
                      boxShadow: 'none',
                      '&::before': { display: 'none' },
                      '&::after': { display: 'none' },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ChevronUp />}
                      id="panel1-header"
                    >
                      <p className={style.subHeading}>
                        Story Status (Check In)
                      </p>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Divider
                        sx={{ marginTop: '-25px', marginBottom: '25px' }}
                      />
                      <TableComponent
                        columns={columns}
                        data={dummyData}
                        hasAction={false}
                        hasCheckbox={false}
                        onEdit={() => {}}
                        onDelete={() => {}}
                      />
                    </AccordionDetails>
                  </Accordion>
                </Card>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginBottom: '16px',
                  }}
                  id="userSetting"
                >
                  <Accordion
                    sx={{
                      border: 'none',
                      boxShadow: 'none',
                      '&::before': { display: 'none' },
                      '&::after': { display: 'none' },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ChevronUp />}
                      id="panel1-header"
                    >
                      <p className={style.subHeading}>
                        Story Status (Check Out)
                      </p>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Divider
                        sx={{ marginTop: '-25px', marginBottom: '25px' }}
                      />
                      <TableComponent
                        columns={columns}
                        data={dummyData}
                        hasAction={false}
                        hasCheckbox={false}
                        onEdit={() => {}}
                        onDelete={() => {}}
                      />
                    </AccordionDetails>
                  </Accordion>
                </Card>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginBottom: '16px',
                  }}
                  id="personalizedSettings"
                >
                  <Accordion
                    sx={{
                      border: 'none',
                      boxShadow: 'none',
                      '&::before': { display: 'none' },
                      '&::after': { display: 'none' },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ChevronUp />}
                      id="panel1-header"
                    >
                      <p className={style.subHeading}>Image Status</p>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Divider
                        sx={{ marginTop: '-25px', marginBottom: '25px' }}
                      />
                      <TableComponent
                        columns={columns}
                        data={dummyData}
                        hasAction={false}
                        hasCheckbox={false}
                        onEdit={() => {}}
                        onDelete={() => {}}
                      />
                    </AccordionDetails>
                  </Accordion>
                </Card>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginBottom: '16px',
                  }}
                  id="personalizedSettings"
                >
                  <Accordion
                    sx={{
                      border: 'none',
                      boxShadow: 'none',
                      '&::before': { display: 'none' },
                      '&::after': { display: 'none' },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ChevronUp />}
                      id="panel1-header"
                    >
                      <p className={style.subHeading}>Story Flags</p>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Divider
                        sx={{ marginTop: '-25px', marginBottom: '25px' }}
                      />
                      <TableComponent
                        columns={columns}
                        data={dummyData}
                        hasAction={false}
                        hasCheckbox={false}
                        onEdit={() => {}}
                        onDelete={() => {}}
                      />
                    </AccordionDetails>
                  </Accordion>
                </Card>
                <Card
                  sx={{
                    background: 'white',
                    padding: '12px 20px',
                    marginBottom: '16px',
                  }}
                  id="personalizedSettings"
                >
                  <Accordion
                    sx={{
                      border: 'none',
                      boxShadow: 'none',
                      '&::before': { display: 'none' },
                      '&::after': { display: 'none' },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ChevronUp />}
                      id="panel1-header"
                    >
                      <p className={style.subHeading}>Articles</p>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Divider
                        sx={{ marginTop: '-25px', marginBottom: '25px' }}
                      />
                      <TableComponent
                        columns={columns}
                        data={dummyData}
                        hasAction={false}
                        hasCheckbox={false}
                        onEdit={() => {}}
                        onDelete={() => {}}
                      />
                    </AccordionDetails>
                  </Accordion>
                </Card>
              </form>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </div>
  );
};

export default EditProfilePrivilege;
