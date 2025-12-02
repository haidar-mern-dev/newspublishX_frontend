import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';


const AssignArticleOnChangeStatusRule = ({ ruleConfig, updateRuleConfig }) => {
  const { users, articleStatus, channels } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="user_id"
          required={true}
          label={"User ID"}
          value={ruleConfig?.user_id || ''}
          onChange={(e) => updateRuleConfig('user_id', e.target.value)}
          options={users?.map((user) => ({ value: user.USERID, label: user.name }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="article_status_ids"
          required={true}
          label={"Article Status ID"}
          value={ruleConfig?.article_status_ids || []}
          isMultiple={true}
          onChange={(e) => updateRuleConfig('article_status_ids', e.target.value)}
         options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="publiction_ids"
          required={true}
          label={"Channel IDs"}
          isMultiple={true}
          value={ruleConfig?.publiction_ids || ''}
          onChange={(e) => updateRuleConfig('publiction_ids', e.target.value)}
          options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
        />
      </Grid>
    </Grid>
  );
};

AssignArticleOnChangeStatusRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default AssignArticleOnChangeStatusRule;