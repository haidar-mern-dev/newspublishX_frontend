import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomInput, CustomSelect } from '../../../../ui';

const AssignArticleAndImageStatusDummyArticleRule = ({ ruleConfig, updateRuleConfig }) => {
  const { imageStatus, articleStatus, channels } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="article_status_id"
          label="Article Status ID"
          required={true}
          value={ruleConfig?.article_status_id || ''}
          onChange={(e) => updateRuleConfig('article_status_id', e.target.value)}
          options={articleStatus?.map((article) => ({ value: article.STA_ID, label: article.STA_NAME }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="image_status_id"
          required={true}
          label="Image Status ID"
          value={ruleConfig?.image_status_id || ''}
          onChange={(e) => updateRuleConfig('image_status_id', e.target.value)}
          options={imageStatus?.map((imageStatus) => ({ value: imageStatus.IMG_STA_ID, label: imageStatus.IMG_STA_NAME }))}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomInput
          type='string'
          required={true}
          name="page_name"
          label="Page Name"
          value={ruleConfig?.page_name || ''}
          onChange={(e) => updateRuleConfig('page_name', e.target.value)}
        />
      </Grid>
      <Grid item xs={6} >
        <CustomSelect
          name="publiction_ids"
          required={true}
          label={"Page Status IDs"}
          value={ruleConfig?.publiction_ids || []}
          isMultiple={true}
          onChange={(e) => updateRuleConfig('publiction_ids', e.target.value)}
          options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
        />
      </Grid>
    </Grid>
  );
};

AssignArticleAndImageStatusDummyArticleRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default AssignArticleAndImageStatusDummyArticleRule;