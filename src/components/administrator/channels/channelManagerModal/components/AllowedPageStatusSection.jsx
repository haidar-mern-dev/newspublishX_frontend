import { Grid, Box, List, ListItem, ListItemText, IconButton } from '@mui/material';
import { CircleMinus, CirclePlus } from 'lucide-react';
import PropTypes from 'prop-types';
import FormSection from './FormSection';

const AllowedPageStatusSection = ({ 
  inactiveList, 
  activeList, 
  onMoveToActive, 
  onMoveToInactive 
}) => {
  return (
    <FormSection id="allowedPageStatus" title="Allowed Page Status">
      <Grid item xs={12}>
        <Grid
          container
          spacing={2}
          sx={{
            marginBottom: '16px',
            padding: '0 5px 0px',
            minHeight: '160px',
            maxHeight: '300px',
            overflow: 'auto',
            height: '300px',
          }}
        >
          <Grid item xs={6}>
            <Box
              sx={{
                width: '100%',
                height: '100%',
                bgcolor: '#F6F7F9',
              }}
            >
              <List sx={{ width: '100%', padding: 0 }}>
                {inactiveList?.map((value) => (
                  <ListItem
                    key={value.pagestatus_id}
                    secondaryAction={
                      <IconButton aria-label="add">
                        <CirclePlus
                          color="#2960EC"
                          onClick={() => onMoveToActive(value)}
                        />
                      </IconButton>
                    }
                    sx={{
                      border: '0.5px solid #DCDEE6',
                      borderRadius: '4px',
                      padding: '8px 16px',
                    }}
                  >
                    <ListItemText primary={value.pagestatus_name} />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box
              sx={{
                width: '100%',
                height: '100%',
                bgcolor: '#F6F7F9',
              }}
            >
              <List sx={{ width: '100%', padding: 0 }}>
                {activeList?.map((value) => (
                  <ListItem
                    key={value.pagestatus_id}
                    secondaryAction={
                      <IconButton aria-label="remove">
                        <CircleMinus
                          color="#FF4953"
                          onClick={() => onMoveToInactive(value)}
                        />
                      </IconButton>
                    }
                    sx={{
                      border: '0.5px solid #DCDEE6',
                      borderRadius: '4px',
                      padding: '8px 16px',
                    }}
                  >
                    <ListItemText primary={value.pagestatus_name} />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </FormSection>
  );
};

AllowedPageStatusSection.propTypes = {
  inactiveList: PropTypes.array.isRequired,
  activeList: PropTypes.array.isRequired,
  onMoveToActive: PropTypes.func.isRequired,
  onMoveToInactive: PropTypes.func.isRequired,
};

export default AllowedPageStatusSection; 