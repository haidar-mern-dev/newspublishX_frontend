import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const ChangeArticleStatusesPostponedPageRule = ({ ruleConfig, updateRuleConfig }) => {
  const { articleStatus } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="from_article_status_id"
          label="From Article Status ID"
          required={true}
          value={ruleConfig?.from_article_status_id || ''}
          onChange={(e) => updateRuleConfig('from_article_status_id', e.target.value)}
         options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="to_article_status_id"
          label="To Article Status ID"
          required={true}
          value={ruleConfig?.article_status_id || ''}
          onChange={(e) => updateRuleConfig('article_status_id', e.target.value)}
         options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
        />
      </Grid>
    </Grid>
  );
};

ChangeArticleStatusesPostponedPageRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default ChangeArticleStatusesPostponedPageRule;