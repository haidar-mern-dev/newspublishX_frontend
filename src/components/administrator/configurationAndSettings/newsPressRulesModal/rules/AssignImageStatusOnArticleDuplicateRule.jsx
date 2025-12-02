import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const ChangeArticleStatusesPostponedPageRule = ({ ruleConfig, updateRuleConfig }) => {
  const { imageStatus, channels } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="image_status_id"
          label="Image Status ID"
          required={true}
          value={ruleConfig?.image_status_id || ''}
          onChange={(e) => updateRuleConfig('image_status_id', e.target.value)}
          options={imageStatus?.map((imageStatus) => ({ value: imageStatus.IMG_STA_ID, label: imageStatus.IMG_STA_NAME }))}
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

ChangeArticleStatusesPostponedPageRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default ChangeArticleStatusesPostponedPageRule;