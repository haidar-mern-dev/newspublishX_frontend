import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const AlertPageStatusAfterTimeRule = ({ ruleConfig, updateRuleConfig }) => {

  const { pageStatus } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="minutes_number"
          label={"Minutes Number"}
          required={true}
          isMultiple={false}
          value={ruleConfig?.minutes_number || ''}
          onChange={(e) => updateRuleConfig('minutes_number', e.target.value)}
          options={[
            { value: 5, label: '5 min' },
            { value: 10, label: '10 min' },
            { value: 20, label: '20 min' },
            { value: 30, label: '30 min' },
            { value: 40, label: '40 min' },
          ]}
        />

      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="page_status_ids"
          label={"Page Status IDs"}
          value={ruleConfig?.page_status_ids || []}
          isMultiple={true}
          required={true}
          onChange={(e) => updateRuleConfig('page_status_ids', e.target.value)}
          options={pageStatus?.map((pageStatus) => ({ value: pageStatus.pagestatus_id, label: pageStatus.pagestatus_name }))}
        />
      </Grid>
    </Grid>
  );
};

AlertPageStatusAfterTimeRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default AlertPageStatusAfterTimeRule;