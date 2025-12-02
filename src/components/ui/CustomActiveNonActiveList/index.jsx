import {
  Box,
  Card,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography
} from '@mui/material'
import { CircleMinus, CirclePlus } from 'lucide-react'
import PropTypes from 'prop-types';

export const CustomActiveNonActiveList = (
  {
    mainTitle,
    inactiveFilterList,
    moveToActive,
    activeFilterList,
    moveToInactive,
    keyName,
  }
) => {
  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
      }}
      id="allowedNewsFilters"
    >
      <Typography
        variant="h6"
        className="sectionTitle"
        sx={{ marginBottom: '8px' }}
      >
        {mainTitle}
      </Typography>
      <Divider sx={{ margin: '12px 0px' }} />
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
              <List
                sx={{ width: '100%', padding: 0 }}
              >
                {inactiveFilterList?.map((value) => (
                  <ListItem
                    key={value}
                    secondaryAction={
                      <IconButton aria-label="add">
                        <CirclePlus
                          color="#2960EC"
                          onClick={() => moveToActive(value)}
                        />
                      </IconButton>
                    }
                    sx={{
                      border: '0.5px solid #DCDEE6',
                      borderRadius: '4px',
                      padding: '8px 16px',
                    }}
                  >
                    <ListItemText primary={value[keyName]} />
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
              <List
                sx={{ width: '100%', padding: 0 }}
              >
                {activeFilterList?.map((value) => (
                  <ListItem
                    key={value}
                    secondaryAction={
                      <IconButton aria-label="remove">
                        <CircleMinus
                          color="#FF4953"
                          onClick={() => moveToInactive(value)}
                        />
                      </IconButton>
                    }
                    sx={{
                      border: '0.5px solid #DCDEE6',
                      borderRadius: '4px',
                      padding: '8px 16px',
                    }}
                  >
                    <ListItemText primary={value[keyName]} />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </Card>
  )
}

CustomActiveNonActiveList.propTypes = {
  mainTitle: PropTypes.string.isRequired,
  inactiveFilterList: PropTypes.array.isRequired,
  moveToActive: PropTypes.func.isRequired,
  activeFilterList: PropTypes.array.isRequired,
  moveToInactive: PropTypes.func.isRequired,
  keyName: PropTypes.string.isRequired,
}

export default CustomActiveNonActiveList;
