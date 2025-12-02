import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Divider,
  Grid
} from "@mui/material";
import { ChevronUp } from "lucide-react";
import PropTypes from 'prop-types';
import { memo } from 'react';
import { CustomInput, CustomSelect } from "../../../components/ui";


const GeneralInformation = memo(({ 
  formik, 
  expanded, 
  handleAccordionToggle, 
  language,
  style 
}) => {

  return (
    <Accordion
      sx={{
        border: 'none',
        boxShadow: 'none',
        '&::before': { display: 'none' },
        '&::after': { display: 'none' }
      }}
      expanded={expanded === 'generalInfo'}
      onChange={handleAccordionToggle('generalInfo')}
    >
      <AccordionSummary
        expandIcon={<ChevronUp />}
        id="panel1-header"
      >
        <p className={style.subHeading}>General Information</p>
      </AccordionSummary>
      <AccordionDetails>
        <Divider sx={{ marginTop: "-25px", marginBottom: "25px" }} />
        <Grid container spacing={8}>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="User Name"
              id="user_name"
              name="user_name"
              required={true}
              value={formik.values.user_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.user_name && Boolean(formik.errors.user_name)}
              helperText={formik.touched.user_name && formik.errors.user_name}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="Role"
              id="role"
              name="role"
              value={formik.values.role}
              disabled={true}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="First Name"
              id="first_name"
              name="first_name"
              required={true}
              value={formik.values.first_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.first_name && Boolean(formik.errors.first_name)}
              helperText={formik.touched.first_name && formik.errors.first_name}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="Last Name"
              id="last_name"
              name="last_name"
              required={true}
              value={formik.values.last_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.last_name && Boolean(formik.errors.last_name)}
              helperText={formik.touched.last_name && formik.errors.last_name}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="Email"
              id="email"
              name="email"
              type={"email"}
              // required={true}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="Mobile"
              id="phone"
              name="phone"
              // required={true}
              type="number"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="Password"
              id="password"
              name="password"
              type={"password"}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.password
                && Boolean(formik.errors.password)
              }
              helperText={
                formik.touched.password
                && formik.errors.password
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomInput
              label="Confirm password"
              id="password_confirmation"
              name="password_confirmation"
              type={"password"}
              value={formik.values.password_confirmation}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.password_confirmation
                && Boolean(formik.errors.password_confirmation)
              }
              helperText={formik.touched.password_confirmation
                && formik.errors.password_confirmation
              }
            />
          </Grid>
          <Grid item sm={12} md={6}>
            <CustomSelect
              name="language"
              label="Language"
              required={true}
              value={formik.values.language}
              onChange={formik.handleChange}
              options={language?.map((item) => ({ value: item.lm_id, label: item.lm_lang_name }))}
              error={formik.touched.language && formik.errors.language}
              helperText={formik.touched.language && formik.errors.language}
            />
          </Grid>
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
});

GeneralInformation.propTypes = {
  formik: PropTypes.object.isRequired,
  expanded: PropTypes.string.isRequired,
  handleAccordionToggle: PropTypes.func.isRequired,
  language: PropTypes.array.isRequired,
  style: PropTypes.object.isRequired
};

GeneralInformation.displayName = 'GeneralInformation';

export default GeneralInformation;
