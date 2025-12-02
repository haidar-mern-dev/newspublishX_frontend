import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import Images from '../../../utils/images';
import ReusableModal from '../../common/ReusableModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomFileUpload,
  CustomImage,
  CustomInput,
  CustomLabel,
  CustomSelect,
} from '../../ui';

const EditMenuOptions = ({ open, handleClose }) => {
  const [selectedOption, setSelectedOption] = useState('');
  const [linkPageOption, setLinkPageOption] = useState('');
  const selectOptions = [
    {
      label: 'No Image',
      value: 'no-image',
    },
    {
      label: 'Upload',
      value: 'upload',
    },
    {
      label: 'Icon',
      value: 'icon',
    },
  ];
  const linkPageOptions = [
    {
      label: 'External Url',
      value: 'external-url',
    },
    {
      label: 'More In-Section Link',
      value: 'more-in-section-link',
    },
  ];
  const handleSelectChange = (e) => {
    setSelectedOption(e.target.value);
  };
  const handleLinkPageChange = (e) => {
    setLinkPageOption(e.target.value);
  };

  return (
    <>
      <ReusableModal
        open={open}
        handleClose={handleClose}
        title="Edit"
        size={{ maxWidth: '500px' }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: 4,
          }}
        >
          <Box>
            <CustomInput
              required={true}
              size="small"
              label="Custom_name"
              sx={{ marginBottom: 2 }}
            />
            <CustomSelect
              size="small"
              value={selectedOption}
              options={selectOptions}
              onChange={handleSelectChange}
            />
            {selectedOption.value !== 'no-image' && (
              <Box sx={{ mt: 2 }}>
                {selectedOption.value === 'icon' && (
                  <CustomInput
                    size="small"
                    sx={{ marginBottom: 2 }}
                    placeholder="e.g. fa-solid fa-camera"
                  />
                )}
                {selectedOption.value === 'upload' && (
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 2,
                      flexDirection: 'column',
                    }}
                  >
                    <CustomFileUpload label="Upload Image" />
                    <Box
                      sx={{
                        display: 'grid',
                        gap: 3,
                        gridTemplateColumns: 'repeat(6, 1fr)',
                      }}
                    >
                      <Box sx={{ width: '100%', height: '60px' }}>
                        <CustomImage
                          src={Images.defaultImage}
                          className="fit-cover"
                        />
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box>
            )}
          </Box>
          <Box>
            <CustomLabel size="small" label="Link to page" required={true} />
            <CustomSelect
              size="small"
              value={linkPageOption}
              options={linkPageOptions}
              onChange={handleLinkPageChange}
            />
            {linkPageOption.value === 'external-url' && (
              <>
                <CustomInput
                  size="small"
                  sx={{ marginTop: 2 }}
                  placeholder="https://www.google.com"
                />
                <CustomCheckbox
                  label="Open in new tab"
                  disableRipple
                  sx={{ marginLeft: '-4px' }}
                />
              </>
            )}
            {linkPageOption.value === 'more-in-section-link' && (
              <>
                <CustomSelect size="small" options={[]} sx={{ marginTop: 2 }} />
                <CustomSelect size="small" options={[]} sx={{ marginTop: 2 }} />
              </>
            )}
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              width: '100%',
            }}
          >
            <Box>
              <CustomCheckbox
                label="Hide Item"
                disableRipple
                sx={{ marginLeft: '-4px' }}
              />
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <CustomButton
                variant="outlined"
                size="small"
                onClick={handleClose}
              >
                Cancel
              </CustomButton>
              <CustomButton
                variant="contained"
                size="small"
                onClick={handleClose}
              >
                Save
              </CustomButton>
            </Box>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

EditMenuOptions.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default EditMenuOptions;
