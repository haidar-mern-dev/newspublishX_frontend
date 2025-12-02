import * as Yup from 'yup';

export const buildValidationSchema = (fields) => {
  const schema = {};

  fields.forEach((field) => {
    if (field.type === 'text') {
      schema[field.name] = Yup.string().required(`${field.label} is required`);
    } else if (field.type === 'select') {
      schema[field.name] = Yup.string().required(`${field.label} is required`);
    } else if (field.type === 'checkbox') {
      schema[field.name] = Yup.boolean().oneOf(
        [true],
        `${field.label} must be accepted`
      );
    }
  });

  return schema;
};
