import CloseIcon from '@mui/icons-material/Close';
import {
  List,
  ListItem,
  Typography,
  Box,
  Button,
} from '@mui/material';
import 'assets/scss/StorySidePanel.scss';
import { ArrowDownAZ, ArrowUpAZ, Printer } from 'lucide-react';
import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import {
  closeInfoModal,
} from '../../store/actions/listActions';
import palette from '../../theme/palette';
import { CustomIconButton } from '../ui';

const NewsSidePanel = ({ data, setInfoModalData }) => {
  const dispatch = useDispatch();
  const { openedSidePanel, infoModalOpen } = useSelector((state) => state.list);

  const secondaryDataStyle = {
    fontSize: '12px',
  };

  const primaryDataStyle = {
    fontSize: '14px',
    lightHeight: '20px',
    letterSpacing: '-0.25px',
  };

  return (
    <Box
      className={`listedRightDetails side-panel-right ${
        infoModalOpen ? 'open' : 'closed'
      }`}
      sx={{
        width: infoModalOpen ? '386px' : '0',
        marginLeft: '16px',
      }}
    >
      <Box sx={{ padding: '20px 0' }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          padding="0 20px 20px"
          sx={{
            borderBottom: '1px solid #DCDEE6',
            marginBottom: '20px',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: '700',
            }}
          >
            ONA_English
          </Typography>
          <CustomIconButton onClick={() => dispatch(closeInfoModal())}>
            <CloseIcon sx={{fontSize: '16px !important'}} />
          </CustomIconButton>
        </Box>

        <Box
          className="aaa"
          sx={{
            maxHeight: 'calc(100vh - 180px)',
            overflow: 'hidden',
            overflowY: 'auto',
          }}
        >
          <Box
            className=""
            sx={{
              padding: '0px 20px',
            }}
          >
            <Box
              sx={{
                borderBottom: '1px solid #DCDEE6',
                paddingBottom: '16px',
                marginBottom: '8px',
              }}
            >
              <Box
                mb={5}
                sx={{
                  display: 'flex',
                }}
              >
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  sx={{
                    marginRight: '12px',
                    width: '38px',
                    height: '38px',
                    minWidth: '38px',
                  }}
                >
                  <ArrowDownAZ size={18} />
                </Button>

                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  sx={{
                    marginRight: '12px',
                    width: '38px',
                    height: '38px',
                    minWidth: '38px',
                  }}
                >
                  <ArrowUpAZ size={18} />
                </Button>

                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  sx={{
                    marginRight: '12px',
                    width: '38px',
                    height: '38px',
                    minWidth: '38px',
                  }}
                >
                  <Printer size={18} />
                </Button>
              </Box>

              <Typography
                variant="body1"
                fontWeight={700}
                mb={2}
                sx={{
                  letterSpacing: '-0.25px',
                  color: palette.neutral[800],
                }}
              >
                Oman Air Officially Launches Muscat-Manchester Route
              </Typography>
              <Typography
                variant="body2"
                fontWeight={600}
                sx={{
                  letterSpacing: '-0.25px',
                  color: palette.neutral[600],
                }}
              >
                ONA_English 01-05-2017 19:44:34 | 1362 Characters
              </Typography>
            </Box>
          </Box>
          <List
            sx={{
              padding: '0 4px',
            }}
          >
            <ListItem className="sidePanelListItem">
              <Box
                sx={{
                  fontSize: '14px',
                  letterSpacing: '-0.25px',
                  margin: '0',
                  color: palette.neutral[800],
                }}
              >
                The new service will be operated between Muscat and Manchester
                by the A330-200 aircraft. The new flight will be Oman Air's
                third daily service to the UK, which will contribute to
                strengthening the political and economic ties between the two
                friendly countries, in addition being the only direct flight
                between Muscat and Manchester in northern England.
              </Box>
            </ListItem>

            <ListItem className="sidePanelListItem">
              <Box
                sx={{
                  fontSize: '14px',
                  letterSpacing: '-0.25px',
                  margin: '0',
                  color: palette.neutral[800],
                }}
              >
                The new service will be operated between Muscat and Manchester
                by the A330-200 aircraft. The new flight will be Oman Air's
                third daily service to the UK, which will contribute to
                strengthening the political and economic ties between the two
                friendly countries, in addition being the only direct flight
                between Muscat and Manchester in northern England.
              </Box>
            </ListItem>

            <ListItem className="sidePanelListItem">
              <Box
                sx={{
                  fontSize: '14px',
                  letterSpacing: '-0.25px',
                  margin: '0',
                  color: palette.neutral[800],
                }}
              >
                Launching the new destination to Manchester comes as another
                step for Oman Air to move forward with the ambitious expansion
                plan of the rapidly growing air network. It also aims at
                deepening and developing the Sultanate's relations with the UK
                as an important trading and strategic partner.
              </Box>
            </ListItem>
          </List>
        </Box>
      </Box>
    </Box>
  );
};

StorySidePanel.propTypes = {
  data: PropTypes.object.isRequired,
  setInfoModalData: PropTypes.func.isRequired,
};

export default NewsSidePanel;
