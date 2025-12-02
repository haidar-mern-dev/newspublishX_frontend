import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';


const ChangeImageStatusOfUnlinkedImagesRule = ({ ruleConfig, updateRuleConfig }) => {
  const { imageStatus, userGroup } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6} >
        <CustomSelect
          name="user_group_id"
          label={"User Group ID"}
          required={true}
          value={ruleConfig?.user_group_id || ''}
          onChange={(e) => updateRuleConfig('user_group_id', e.target.value)}
          options={userGroup?.map((group) => ({ value: group.gm_id, label: group.gm_name }))}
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
    </Grid>
  );
};

ChangeImageStatusOfUnlinkedImagesRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default ChangeImageStatusOfUnlinkedImagesRule;