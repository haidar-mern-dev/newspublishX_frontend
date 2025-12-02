import { Box, CircularProgress, Grid, IconButton } from '@mui/material';
import { CirclePlus, Trash } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';

import ReusableModal from '../../../components/common/ReusableModal';
import {
  CustomButton,
  CustomDatePicker,
  CustomSelect,
} from '../../../components/ui';

const BlukLoadMaquette = ({ isModalOpen, setIsModalOpen }) => {
  const [formData, setFormData] = useState([
    {
      publication: '',
      maquette: '',
    },
  ]);

  const [issueDate, setIssueDate] = useState(''); // separate issueDate
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (index, e) => {
    const { name, value } = e.target;
    const newFormData = [...formData];
    newFormData[index][name] = value;
    setFormData(newFormData);
  };

  const handleAddRow = () => {
    setFormData([
      ...formData,
      {
        publication: '',
        maquette: '',
      },
    ]);
  };

  const handleRemoveRow = (index) => {
    const newFormData = formData.filter((_, i) => i !== index);
    setFormData(newFormData);
  };

  const handleIssueDateChange = (date) => {
    setIssueDate(date);
  };

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title="Bulk Load Maquettes"
    >
      <Box className="formPad noPad">
        {isSaving ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <CustomDatePicker
                  label="Issue Date"
                  value={issueDate}
                  onChange={handleIssueDateChange}
                />
              </Grid>
              <Grid item xs={12}>
                {formData.map((item, index) => (
                  <Grid container spacing={2} key={index}>
                    <Grid item xs={5}>
                      <CustomSelect
                        label="Publications"
                        name="publication"
                        value={item.publication}
                        onChange={(e) => handleInputChange(index, e)}
                        options={[
                          { label: 'Select One', value: '' },
                          { label: 'Publication 1', value: '1' },
                          { label: 'Publication 2', value: '2' },
                          { label: 'Publication 3', value: '3' },
                        ]}
                      />
                    </Grid>
                    <Grid item xs={5}>
                      <CustomSelect
                        label="Maquettes"
                        name="maquette"
                        value={item.maquette}
                        onChange={(e) => handleInputChange(index, e)}
                        options={[
                          { label: 'Select One', value: '' },
                          { label: 'Maquette 1', value: '1' },
                          { label: 'Maquette 2', value: '2' },
                          { label: 'Maquette 3', value: '3' },
                        ]}
                      />
                    </Grid>
                    <Grid item xs={1} sx={{ mt: 8 }}>
                      {index === 0 ? (
                        <IconButton onClick={handleAddRow}>
                          <CirclePlus />
                        </IconButton>
                      ) : (
                        <IconButton onClick={() => handleRemoveRow(index)}>
                          <Trash color="red" />
                        </IconButton>
                      )}
                    </Grid>
                  </Grid>
                ))}
              </Grid>

              <Grid item xs={12}></Grid>
            </Grid>
            <Box
              className="formActions"
              sx={{
                position: 'sticky',
                bottom: 0,
                backgroundColor: '#fff',
                padding: '5px 0px 24px  0px',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                width: '100%',
              }}
            >
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={() => setIsSaving(false)}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Bulk Load Maquettes'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

BlukLoadMaquette.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default BlukLoadMaquette;
