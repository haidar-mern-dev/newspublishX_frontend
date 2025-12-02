import { Grid } from '@mui/material';
import PropTypes from "prop-types";
import { useSelector } from 'react-redux';
import { CustomSelect } from '../../../../ui';

const ForbidLinkingImagesRule = ({ ruleConfig, updateRuleConfig }) => {
  const { imageStatus } = useSelector((state) => state.dropdown.dropdownData);

  return (
    <Grid container spacing={2}>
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

ForbidLinkingImagesRule.propTypes = {
  ruleConfig: PropTypes.object.isRequired,
  updateRuleConfig: PropTypes.func.isRequired,
};

export default ForbidLinkingImagesRule;