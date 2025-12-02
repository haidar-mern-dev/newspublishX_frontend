import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const NotifyUserInAssignToOnChangeArticleStatusRule = ({ ruleConfig, updateRuleConfig }) => {
  const { articleStatus, channels } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="article_status_ids"
          label={"Article Status ID"}
          value={ruleConfig?.article_status_ids || []}
          isMultiple={true}
          required={true}
          onChange={(e) => updateRuleConfig('article_status_ids', e.target.value)}
         options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="publiction_ids"
          label={"Channel IDs"}
          required={true}
          value={ruleConfig?.publiction_ids || []}
          isMultiple={true}
          onChange={(e) => updateRuleConfig('publiction_ids', e.target.value)}
          options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
        />
      </Grid>
    </Grid>
  );
};

NotifyUserInAssignToOnChangeArticleStatusRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default NotifyUserInAssignToOnChangeArticleStatusRule;