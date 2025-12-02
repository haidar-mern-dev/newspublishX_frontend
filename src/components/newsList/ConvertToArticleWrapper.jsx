import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { CONVERSION_OPTIONS } from '../../utils/constants/StoriesConstants';
import ReusableModal from '../common/ReusableModal';
import { CustomSelect, CustomButton } from '../ui';
import ConvertToExistingArticle from './ConvertToExistingArticle';
import ConvertToNewArticle from './ConvertToNewArticle';

function ConvertToArticleWrapper({
  open,
  onClose,
  selectedIds,
  newsData,
  singleNews = false,
  onSuccess,
}) {
  const [conversionType, setConversionType] = useState(CONVERSION_OPTIONS[0]);
  const [showNewArticleModal, setShowNewArticleModal] = useState(false);
  const [showExistingArticleModal, setShowExistingArticleModal] = useState(false);



  const handleConversionTypeChange = (e) => {
    setConversionType(e.target.value);
  };

  const handleContinue = () => {
    if (conversionType.value === 'new') {
      setShowNewArticleModal(true);
    } else {
      setShowExistingArticleModal(true);
    }
  };

  const handleCloseNewArticle = () => {
    setShowNewArticleModal(false);
    onClose();
  };

  const handleCloseExistingArticle = () => {
    setShowExistingArticleModal(false);
    onClose();
  };

  const handleSuccess = (data) => {
    if (onSuccess) {
      onSuccess(data);
    }
  };

  return (
    <>
      <ReusableModal open={open} handleClose={onClose} title="Convert to Article">
        <Box className="formPad noPad">
          <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
            Choose how you would like to convert the selected news items:
          </Typography>
          
          <CustomSelect
            label="How do you want to convert?"
            value={conversionType}
            onChange={handleConversionTypeChange}
            options={CONVERSION_OPTIONS}
            fullWidth
            sx={{ mb: 3 }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
            <CustomButton
              variant="outlined"
              color="secondary"
              size="medium"
              onClick={onClose}
            >
              Cancel
            </CustomButton>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              onClick={handleContinue}
            >
              Continue
            </CustomButton>
          </Box>
        </Box>
      </ReusableModal>

      {/* New Article Modal */}
      <ConvertToNewArticle
        open={showNewArticleModal}
        onClose={handleCloseNewArticle}
        selectedIds={selectedIds}
        newsData={newsData}
        singleNews={singleNews}
        onSuccess={handleSuccess}
      />

      {/* Existing Article Modal */}
      <ConvertToExistingArticle
        open={showExistingArticleModal}
        onClose={handleCloseExistingArticle}
        selectedIds={selectedIds}
        onSuccess={handleSuccess}
      />
    </>
  );
}

ConvertToArticleWrapper.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  selectedIds: PropTypes.array.isRequired,
  newsData: PropTypes.array.isRequired,
  singleNews: PropTypes.bool,
  onSuccess: PropTypes.func,
};

export default ConvertToArticleWrapper; 