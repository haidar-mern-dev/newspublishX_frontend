import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const NotifyGroupOnChangePageStatusRule = ({ ruleConfig, updateRuleConfig }) => {
  const { channels, pageStatus, userGroup } = useSelector((state) => state.dropdown.dropdownData);
  
  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="group_user_id"
          label={"Group User ID"}
          required={true}
          value={ruleConfig?.group_user_id || ''}
          onChange={(e) => updateRuleConfig('group_user_id', e.target.value)}
          options={userGroup?.map((group) => ({ value: group.gm_id, label: group.gm_name }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="page_status_ids"
          label={"page_status_ids"}
          required={true}
          value={ruleConfig?.page_status_ids || []}
          isMultiple={true}
          onChange={(e) => updateRuleConfig('page_status_ids', e.target.value)}
          options={pageStatus?.map((pageStatus) => ({ value: pageStatus.pagestatus_id, label: pageStatus.pagestatus_name }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
        required={true}
          name="publiction_ids"
          label={"Channel IDs"}
          value={ruleConfig?.publiction_ids || []}
          isMultiple={true}
          onChange={(e) => updateRuleConfig('publiction_ids', e.target.value)}
          options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
        />
      </Grid>
    </Grid>
  );
};

NotifyGroupOnChangePageStatusRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default NotifyGroupOnChangePageStatusRule;