import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomInput, CustomSelect } from '../../../../ui';

const PageDeadlineRule = ({ ruleConfig, updateRuleConfig }) => {
  const {  pageStatus } = useSelector((state) => state.dropdown.dropdownData);
  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomInput
          type='number'
          name="minutes_number"
          label="Minutes Number"
          required={true}
          value={ruleConfig?.minutes_number || ''}
          onChange={(e) => updateRuleConfig('minutes_number', e.target.value)}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="page_status_ids"
          required={true}
          label={"Page Status IDs"}
          value={ruleConfig?.page_status_ids || []}
          isMultiple={true}
          onChange={(e) => updateRuleConfig('page_status_ids', e.target.value)}
          options={pageStatus?.map((pageStatus) => ({ value: pageStatus.pagestatus_id, label: pageStatus.pagestatus_name }))}
        />
      </Grid>
    </Grid>
  );
};

PageDeadlineRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default PageDeadlineRule;