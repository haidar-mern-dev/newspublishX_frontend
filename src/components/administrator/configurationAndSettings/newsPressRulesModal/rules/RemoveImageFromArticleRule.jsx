import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const RemoveImageFromArticleRule = ({ ruleConfig, updateRuleConfig }) => {
  const { articleStatus, imageStatus } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="article_status_id"
          label={"Article Status ID"}
          required={true}
          value={ruleConfig?.article_status_id || ''}
          onChange={(e) => updateRuleConfig('article_status_id', e.target.value)}
          options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
        />
      </Grid>
      <Grid item xs={6} >

        <CustomSelect
          name="from_image_status_id"
          label="From Image Status ID"
          required={true}
          value={ruleConfig?.from_image_status_id || ''}
          onChange={(e) => updateRuleConfig('from_image_status_id', e.target.value)}
          options={imageStatus?.map((imageStatus) => ({ value: imageStatus.IMG_STA_ID, label: imageStatus.IMG_STA_NAME }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="to_image_status_id"
          label="To Image Status ID"
          required={true}
          value={ruleConfig?.to_image_status_id || ''}
          onChange={(e) => updateRuleConfig('to_image_status_id', e.target.value)}
          options={imageStatus?.map((imageStatus) => ({ value: imageStatus.IMG_STA_ID, label: imageStatus.IMG_STA_NAME }))}
        />
      </Grid>
    </Grid>
  );
};

RemoveImageFromArticleRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default RemoveImageFromArticleRule;