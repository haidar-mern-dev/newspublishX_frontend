import { Box, Container, Grid, Typography } from '@mui/material';

import 'assets/scss/Form.scss';
import { BookUp, FileText, PenLine, Trash2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from 'components/common/Header';

import TableComponent from '../../components/common/TableComponent';
import AdsFileVersonPopup from '../../components/popups/Ads/AdsFileVersonPopup';
import AdsLogsViewPopup from '../../components/popups/Ads/AdsLogsViewPopup';
import EditAdLinkModal from '../../components/popups/PageEditions/EditAdLinkModal';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import { toggleItem } from '../../utils/tableUtils';

const ViewAd = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [adsLogsViewPopup, setAdsLogsViewPopup] = useState(false);
  const [adsFileVersonPopup, setAdsFileVersonPopup] = useState(false);
  const [editAdLinkModal, setEditAdLinkModal] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setBreadcrumps([
      { label: 'Print', to: PATHS.ADS_LIST },
      { label: 'Ads', to: PATHS.ADS_LIST },
      { label: 'View Ad', to: PATHS.VIEW_AD },
    ]);
  }, []); // Depend only on fetchData and editableFilters

  const [action, setAction] = React.useState([]);
  const actionOptions = [
    { value: 'Create New Link', label: 'Create New Link' },
    { value: 'Delete', label: 'Delete' },
    { value: 'Change Status', label: 'Change Status' },
    { value: 'Edit Ad Link', label: 'Edit Ad Link' },
  ];

  const columnsArticle = [
    { label: 'Ad', key: 'ad', type: 'text' },
    { label: 'Ad ID', key: 'adl', type: 'text' },
    { label: 'Issue Date', key: 'issueDate', type: 'text' },
    { label: 'Publication', key: 'publication', type: 'text' },
    { label: 'Section', key: 'section', type: 'text' },
    { label: 'Status', key: 'status', type: 'text' },
    { label: 'Ad Size', key: 'adSize', type: 'text' },
    { label: 'Color', key: 'color', type: 'text' },
    { label: 'Page', key: 'page', type: 'text' },
    { label: 'W x H', key: 'wxh', type: 'text' },
    { label: 'Price', key: 'price', type: 'text' },
    { label: 'Ad Page', key: 'adPage', type: 'text' },
    {
      label: 'Actions',
      key: 'actionStatus',
      type: 'customHtml',
      render: (item) => (
        <Box className="view-ads-actions">
          <UiComponents.CustomIconButton
            size="medium"
            color="secondary"
            component="p"
            variant="text"
            onClick={() => setEditAdLinkModal(true)}
          >
            <UiComponents.CustomTooltip title="Edit">
              <PenLine size={16} />
            </UiComponents.CustomTooltip>
          </UiComponents.CustomIconButton>

          <UiComponents.CustomIconButton
            component="p"
            variant="text"
            color="secondary"
            size="medium"
          >
            <UiComponents.CustomTooltip title="Push to Plan">
              <BookUp size={16} />
            </UiComponents.CustomTooltip>
          </UiComponents.CustomIconButton>
          <UiComponents.CustomIconButton
            component="p"
            variant="text"
            size="medium"
            color="secondary"
            onClick={() => setAdsLogsViewPopup(true)}
          >
            <UiComponents.CustomTooltip title="Text">
              <FileText size={16} />
            </UiComponents.CustomTooltip>
          </UiComponents.CustomIconButton>
          <UiComponents.CustomIconButton
            component="p"
            variant="text"
            color="secondary"
            size="medium"
          >
            <UiComponents.CustomTooltip title="Delete">
              <Trash2 size={16} />
            </UiComponents.CustomTooltip>
          </UiComponents.CustomIconButton>
        </Box>
      ),
    },
  ];

  const tableDataInitialArticle = [
    {
      ad: '73606',
      adl: '74080',
      issueDate: '10/04/2024',
      publication: 'Layoutprint',
      section: 'Economics',
      status: 'New',
      adSize: 'Custom',
      color: 'Colored',
      page: '1',
      wxh: '24 x 12 cm',
      price: '$0',
      adPage: '0',
      actionStatus: 'Actions',
    },
  ];

  const [tableDataArticle, setTableDataArticle] = useState(
    tableDataInitialArticle
  );

  return (
    <>
      <Header title="View Ad" breadcrumbs={breadcrumbs}>
        <UiComponents.CustomButton
          variant="contained"
          color="primary"
          size="large"
        >
          Save
        </UiComponents.CustomButton>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <Box
            className="card-bg"
            mb={6}
            sx={{
              border: '1px solid',
              borderColor: palette.neutral[200],
            }}
          >
            <Box className="viewad-row">
              <Box className="viewad-left">
                <Box className="viewad-image">
                  <UiComponents.CustomImage src={Images.defaultImage} />
                </Box>
              </Box>
              <Box
                className="viewad-right"
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Box
                  sx={{
                    flexGrow: '1',
                  }}
                >
                  <Grid container spacing={6}>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Ad Title
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          Ad reserv
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Description
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          --
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Company Name
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          -
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Ad Agency
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          -
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Category
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          -
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Company Discount
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          0 %
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Agency Discount
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          0 %
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Language
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          English
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Product
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          -
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Ad ID
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          44800
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Ad Number
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          0
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          Reserved By
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          KHUSHBU
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={4} md={4} lg={3}>
                      <Box>
                        <Typography
                          variant="body1"
                          mb={1}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[900],
                          }}
                        >
                          File Name
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight={700}
                          sx={{
                            letterSpacing: '-0.25px',
                            color: palette.neutral[800],
                          }}
                        >
                          -
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
                <Box pt={5}>
                  <Typography
                    variant="body1"
                    fontWeight={700}
                    pb={2}
                    mb={1}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[900],
                      borderBottom: '1px solid',
                      borderColor: palette.neutral[200],
                    }}
                  >
                    Actions
                  </Typography>

                  <Box
                    sx={{
                      paddingTop: '24px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Box className="btn-holder">
                      <UiComponents.CustomButton
                        variant="contained"
                        color="primary"
                        size="large"
                        startIcon={<PenLine size={16} />}
                        // onClick={() => setEditAdLinkModal(true)}
                        onClick={() => navigate(PATHS.CREATE_AD)}
                      >
                        Edit
                      </UiComponents.CustomButton>

                      <UiComponents.CustomButton
                        variant="outlined"
                        color="primary"
                        size="large"
                        onClick={() => setAdsFileVersonPopup(true)}
                      >
                        File Versions
                      </UiComponents.CustomButton>
                    </Box>
                    <Box>
                      <UiComponents.CustomButton
                        variant="outlined"
                        color="error"
                        size="large"
                      >
                        Delete
                      </UiComponents.CustomButton>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box className="card-bg" mb={6}>
            <Box mb={3}>
              <Typography
                variant="h6"
                fontWeight={700}
                color={palette.neutral[900]}
                letterSpacing="-0.5px"
              >
                Bulk Action
              </Typography>
            </Box>
            <Box
              sx={{
                width: '240px',
              }}
            >
              <UiComponents.CustomSelect
                size="large"
                label=""
                value={action}
                onChange={(event) => setAction(event.target.value)}
                options={actionOptions}
                fullWidth
              />
            </Box>
            <Box mt={4}>
              <TableComponent
                columns={columnsArticle}
                data={tableDataArticle}
                hasAction={false}
                hasCheckbox={true}
                hasPagination={false}
                onCheckboxChange={(e, item) =>
                  toggleItem(e, item.id, selectedItems, setSelectedItems)
                }
                selectedItems={selectedItems}
              />
            </Box>
          </Box>
        </>
      </Container>

      {adsLogsViewPopup && (
        <AdsLogsViewPopup
          open={adsLogsViewPopup}
          handleClose={() => setAdsLogsViewPopup(false)}
        />
      )}

      {adsFileVersonPopup && (
        <AdsFileVersonPopup
          open={adsFileVersonPopup}
          handleClose={() => setAdsFileVersonPopup(false)}
        />
      )}

      {editAdLinkModal && (
        <EditAdLinkModal
          open={editAdLinkModal}
          handleClose={() => setEditAdLinkModal(false)}
        />
      )}
    </>
  );
};

export default ViewAd;
