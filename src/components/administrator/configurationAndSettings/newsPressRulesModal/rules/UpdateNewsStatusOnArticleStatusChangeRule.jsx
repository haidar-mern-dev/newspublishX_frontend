import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const UpdateNewsStatusOnArticleStatusChangeRule = ({ ruleConfig, updateRuleConfig }) => {
  const { articleStatus, newsStatus } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="article_status_id"
          required={true}
          label={"Article Status ID"}
          value={ruleConfig?.article_status_id || ''}
          onChange={(e) => updateRuleConfig('article_status_id', e.target.value)}
          options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="news_status_id"
          required={true}
          label={"News Status ID"}
          value={ruleConfig?.news_status_id || ''}
          onChange={(e) => updateRuleConfig('news_status_id', e.target.value)}
          options={newsStatus?.map((newsStatus) => ({ value: newsStatus.ns_id, label: newsStatus.ns_name }))}
        />
      </Grid>
    </Grid>
  );
};

UpdateNewsStatusOnArticleStatusChangeRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default UpdateNewsStatusOnArticleStatusChangeRule;