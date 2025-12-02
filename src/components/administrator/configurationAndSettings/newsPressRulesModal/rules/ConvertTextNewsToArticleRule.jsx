import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const ConvertTextNewsToArticleRule = ({ ruleConfig, updateRuleConfig }) => {
  const { articleStatus } = useSelector((state) => state.dropdown.dropdownData);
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
    </Grid>
  );
};

ConvertTextNewsToArticleRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default ConvertTextNewsToArticleRule;