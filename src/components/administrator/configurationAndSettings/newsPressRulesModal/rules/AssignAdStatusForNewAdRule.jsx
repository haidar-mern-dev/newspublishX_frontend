import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const AssignAdStatusForNewAdRule = ({ ruleConfig, updateRuleConfig }) => {
  const { adStatus } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="ad_status_id"
          required={true}
          label="Ad Status ID"
          value={ruleConfig?.ad_status_id || ''}
          onChange={(e) => updateRuleConfig('ad_status_id', e.target.value)}
          options={adStatus?.map((adStatus) => ({ value: adStatus.as_id, label: adStatus.as_name }))}
        />
      </Grid>
    </Grid>
  );
};

AssignAdStatusForNewAdRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default AssignAdStatusForNewAdRule;