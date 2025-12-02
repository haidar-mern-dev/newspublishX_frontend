import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { CustomInput, CustomSelect } from '../../../../ui';

const ArticleImageStatusRule = ({ ruleConfig, updateRuleConfig }) => {
  const { articleStatus, imageStatus } = useSelector(
    (state) => state.dropdown.dropdownData
  );

  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <CustomSelect
          name="article_status_id"
          required={true}
          label={'Article Status ID'}
          value={ruleConfig?.article_status_id || ''}
          onChange={(e) =>
            updateRuleConfig('article_status_id', e.target.value)
          }
          options={articleStatus?.map((article) => ({
            value: article.STA_ID,
            label: article.STA_NAME,
          }))}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          name="from_image_status_id"
          required={true}
          label="From Image Status ID"
          value={ruleConfig?.from_image_status_id || ''}
          onChange={(e) =>
            updateRuleConfig('from_image_status_id', e.target.value)
          }
          options={imageStatus?.map((imageStatus) => ({
            value: imageStatus.IMG_STA_ID,
            label: imageStatus.IMG_STA_NAME,
          }))}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomInput
          name="extra_values"
          required={true}
          label="Extra Values"
          value={ruleConfig?.extra_values?.join(' ') || ''}t
          onChange={(e) => {
            const values = e.target.value.split(' ').filter(Boolean); 
            updateRuleConfig('extra_values', values);
          }}
        />
      </Grid>
      <Grid item xs={6}>
        <CustomSelect
          name="to_image_status_id"
          required={true}
          label="To Image Status ID"
          value={ruleConfig?.to_image_status_id || ''}
          onChange={(e) =>
            updateRuleConfig('to_image_status_id', e.target.value)
          }
          options={imageStatus?.map((imageStatus) => ({
            value: imageStatus.IMG_STA_ID,
            label: imageStatus.IMG_STA_NAME,
          }))}
        />
      </Grid>
    </Grid>
  );
};

ArticleImageStatusRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default ArticleImageStatusRule;
