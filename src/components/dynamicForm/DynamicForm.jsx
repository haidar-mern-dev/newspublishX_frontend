import { Box, Button } from '@mui/material';
import { Formik, Form, ErrorMessage } from 'formik';
import React from 'react';
import * as Yup from 'yup';
import {
  CustomInputField,
  CustomSelectField,
  CustomColorField,
  CustomUploadFileField,
} from './dyanmicFormComponents/index';

const DynamicForm = ({ data, onSubmit }) => {

  const initialValues = data.reduce((acc, field) => {
    acc[field.name] = field.value !== undefined ? field.value : '';
    return acc;
  }, {});

  const renderField = (field) => {
    switch (field.type) {
      case 'text':
        return <CustomInputField data={field} />;
      case 'select':
        return <CustomSelectField data={field} />;
      case 'color':
        return <CustomColorField data={field} />;
      case 'file':
        return <CustomUploadFileField data={field} />;
      default:
        return null;
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      //validationSchema={validationSchema}
      onSubmit={(values) => {
        onSubmit(values);
      }}
    >
      {({ values, handleChange, handleSubmit }) => (
        <Form>
          <Box
            sx={{
              width: '100%',
              height: '100%',
              margin: '2px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Flexbox container */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              {data.map((field) => (
                <Box
                  key={field.id}
                  sx={{
                    flex: `1 1 ${field.gridSize}%`,
                    minWidth: '200px',
                  }}
                >
                  {renderField(field)}
                </Box>
              ))}
            </Box>

            {/* Submit button */}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ width: '100%', marginTop: 2 }}
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </Box>
        </Form>
      )}
    </Formik>
  );
};

export default DynamicForm;
