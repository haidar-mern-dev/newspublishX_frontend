import { Box, Grid, Typography } from '@mui/material';
import { Info, Plus } from 'lucide-react';
import { useState } from 'react';
import AddChannelModal from '../popups/Extractor/AddChannelModal';
import InfoChannelModal from '../popups/Extractor/InfoChannelModal';
import * as UiComponents from '../ui';
import { CustomAccordion } from '../ui';

const ChannelProperties = () => {

  const [addChannelModal, setAddChannelModal] = useState(false);
  const [publication, setPublication] = useState([]);
  const [open, setOpen] = useState(false);

  const options = [
    {
      value: 'In publishing',
      label: 'In publishing',
    },
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];

  const panels = [
    {
      id: '1',
      title: (
        <>
          <Box className="" sx={{ mb: '0 !important', display: 'flex', gap: '10px',  }}>
            <Typography variant="h6" fontWeight={700}>
              Channel Properties
            </Typography>
            <Box sx={{ mr: 10, mt: '7px', alignItems: 'center' }}>
              <Info size={18} onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
              }} />
            </Box>
          </Box>
        </>
      ),
      content: (
        <>
          <Grid className="initialSection subGreySection">
            <Box
              mb={5}
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box
                sx={{
                  marginLeft: '-8px',
                  paddingRight: '10px',
                }}
                className='events-radio-lists'
              >
                <UiComponents.CustomCheckbox
                  label="Multiply Publications Order By Priority"
                  name="unchecked"
                />
              </Box>
              <Box>
                <UiComponents.CustomButton
                  variant="outlined"
                  startIcon={<Plus size={14} />}
                  onClick={() => setAddChannelModal(true)}
                >
                  Add Channel
                </UiComponents.CustomButton>
              </Box>
            </Box>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Channel"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Date"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Section"
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6}>
                <UiComponents.CustomSelect
                  size="large"
                  label="Progress"
                  required={true}
                  value={publication}
                  onChange={(event) => setPublication(event.target.value)}
                  options={options}
                  fullWidth
                />
              </Grid>
            </Grid>
          </Grid>
        </>
      ),
    },
  ];

  return (
    <>
      <Box className="accordion-right-icon accordion-arrow-down remove-accordion-styles">
        <CustomAccordion panels={panels} defaultExpanded={true} />
      </Box>

      {open && (
        <InfoChannelModal
          open={open}
          handleClose={() => setOpen(false)}
        />
      )}
      {addChannelModal && (
        <AddChannelModal
          open={addChannelModal}
          handleClose={() => setAddChannelModal(false)}
        />
      )}


    </>
  );
};

export default ChannelProperties;
