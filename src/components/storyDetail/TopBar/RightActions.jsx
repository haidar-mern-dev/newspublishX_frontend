import { Box } from '@mui/material';
import { Gauge } from 'lucide-react';
import PropTypes from 'prop-types';
import Images from '../../../utils/images';
import CustomButton from '../../form/Button';
import { CustomIconButton, CustomImage } from '../../ui';

const RightActions = ({
  setShowAiSearch,
  seoButtonProps,
  seoScore,
  seoOpen,
  prepareStory,
  handleSaveStory,
  isSaving,
  isPrepareFormValid = false,
}) => (
  <Box className="topBarRightActions">
    {console.log(isPrepareFormValid, "isPrepareFormValid")}
    <CustomIconButton
      variant="outlined"
      color="secondary"
      size="medium"
      onClick={() => setShowAiSearch((prev) => !prev)}
    >
      <CustomImage src={Images.aISquareImage} />
    </CustomIconButton>

    <CustomButton
      variant="contained"
      color={seoButtonProps.color}
      size="medium"
      className={seoButtonProps.className}
      onClick={seoOpen}
    >
      <Gauge size={16} />
      <span className="text-number">{seoScore.toFixed(1)}</span>
      <seoButtonProps.arrow size={16} />
      <span className="text-seo">SEO</span>
    </CustomButton>

    <CustomButton
      variant="outlined"
      color="secondary"
      size="medium"
      onClick={prepareStory}
    >
      Prepare
    </CustomButton>

    <CustomButton
      onClick={handleSaveStory}
      variant="contained"
      color="primary"
      size="medium"
      // disabled={isSaving || !isPrepareFormValid}
      disabled={isSaving}
    >
      {isSaving ? 'Saving' : 'Save'}
    </CustomButton>
  </Box>
);

RightActions.propTypes = {
  setShowAiSearch: PropTypes.func.isRequired,
  seoButtonProps: PropTypes.object.isRequired,
  seoScore: PropTypes.number.isRequired,
  seoOpen: PropTypes.func.isRequired,
  prepareStory: PropTypes.func.isRequired,
  handleSaveStory: PropTypes.func.isRequired,
  isSaving: PropTypes.bool.isRequired,
  isPrepareFormValid: PropTypes.bool,
};

export default RightActions; 