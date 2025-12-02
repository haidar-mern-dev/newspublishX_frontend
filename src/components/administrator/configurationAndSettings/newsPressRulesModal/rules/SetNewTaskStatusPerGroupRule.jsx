import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';


const SetNewTaskStatusPerGroupRule = ({ ruleConfig, updateRuleConfig }) => {
  const { userGroup, taskStatus } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="task_status_id"
          label={"Task Status ID"}
          required={true}
          value={ruleConfig?.task_status_id || ''}
          onChange={(e) => updateRuleConfig('task_status_id', e.target.value)}
          options={taskStatus?.map((taskStatus) => ({ value: taskStatus.ts_id, label: taskStatus.ts_name }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="user_group_ids"
          label={"User Group IDs"}
          value={ruleConfig?.user_group_ids || []}
          isMultiple={true}
          required={true}
          onChange={(e) => updateRuleConfig('user_group_ids', e.target.value)}
          options={userGroup?.map((group) => ({ value: group.gm_id, label: group.gm_name }))}
        />
      </Grid>
    </Grid>
  );
};

SetNewTaskStatusPerGroupRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default SetNewTaskStatusPerGroupRule;