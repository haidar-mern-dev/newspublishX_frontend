import { Box, Button, TextField, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';

import ReusableModal from '../../../components/common/ReusableModal';
import { CustomSelect } from '../../../components/ui';

function AnnotationPopup({
  annotationPopupOpen,
  setAnnotationPopupOpen,
  popupPosition,
  annotationText,
  setAnnotationText,
  handleSaveAnnotation,
  handleDeleteAnnotation,
}) {
  const [selectedStory, setSelectedStory] = useState(null);
  const [selectedPageLibrary, setSelectedPageLibrary] = useState(null);

  return (
    <ReusableModal
      open={annotationPopupOpen}
      handleClose={() => setAnnotationPopupOpen(false)}
      title="Add Annotation"
      size={{ maxWidth: '400px' }}
    >
      <Typography variant="subtitle1" mb={1}>
        Add Annotation
      </Typography>
      <CustomSelect
        placeholder="Select Story"
        size="large"
        sx={{ mb: 2 }}
        options={[]}
        value={selectedStory}
        onChange={(e) => setSelectedStory(e.target.value)}
      />
      <CustomSelect
        placeholder="Select Page Library"
        size="large"
        sx={{ mb: 2 }}
        options={[]}
        value={selectedPageLibrary}
        onChange={(e) => setSelectedPageLibrary(e.target.value)}
      />
      <TextField
        fullWidth
        multiline
        rows={10}
        value={annotationText}
        onChange={(e) => setAnnotationText(e.target.value)}
        placeholder="Enter annotation text..."
        variant="outlined"
        size="large"
        sx={{ mb: 2 }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
        <Button
          variant="outlined"
          onClick={handleDeleteAnnotation}
          color="error"
        >
          Delete
        </Button>
        <Button
          variant="outlined"
          onClick={() => setAnnotationPopupOpen(false)}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSaveAnnotation}
          color="primary"
          size="large"
        >
          Save
        </Button>
      </Box>
    </ReusableModal>
  );
}

AnnotationPopup.propTypes = {
  annotationPopupOpen: PropTypes.bool.isRequired,
  setAnnotationPopupOpen: PropTypes.func.isRequired,
  popupPosition: PropTypes.object.isRequired,
  annotationText: PropTypes.string.isRequired,
  setAnnotationText: PropTypes.func.isRequired,
  handleSaveAnnotation: PropTypes.func.isRequired,
  handleDeleteAnnotation: PropTypes.func.isRequired,
};
export default AnnotationPopup;
