import { Box, Container, Typography } from '@mui/material';
import React, { useState } from 'react';
import Header from 'components/common/Header';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';

const TextAmendment = () => {

  const breadcrumbs = [
    { label: 'Admin', to: PATHS.ADMIN_PAGE },
    { label: 'Text Amendment', to: '' },
  ];

  const [showSelectedValue, setShowSelectedValue] = useState("1");
  const [showTextAmendments, setShowTextAmendments] = useState(false);
  const [showDTPBox, setShowDTPBox] = useState(false);
  const [showHighlightBox, setShowHighlightBox] = useState(false);
  const [showStatusColor, setShowStatusColor] = useState(false);
  const [showOverviewBox, setShowOverviewBox] = useState(false);
  const [showBox, setShowBox] = useState(false);

  const [publication, setPublication] = React.useState([]);
  const optionsDropdown = [
    { value: 'For Web', label: 'For Web' },
    { value: 'For Admin 1', label: 'For Admin 1' },
    { value: 'For Admin 2', label: 'For Admin 2' },
    { value: 'For Admin 3', label: 'For Admin 3' },
  ];

  const selectMultiOption = [
    { value: 'For Web', label: 'For Web' },
    { value: 'For Admin 1', label: 'For Admin 1' },
    { value: 'For Admin 2', label: 'For Admin 2' },
    { value: 'For Admin 3', label: 'For Admin 3' },
    { value: 'For Admin 4', label: 'For Admin 4' },
    { value: 'For Admin 5', label: 'For Admin 5' },
    { value: 'For Admin 6', label: 'For Admin 6' },
  ]

  return (
    <>
      <Header title="Text Amendment" breadcrumbs={breadcrumbs} >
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
          <Box className="text-amendment-card">
            <Box className="card-bg card-with-border">
              <UiComponents.CustomRadio
                label=""
                id="radioName"
                name="radioName"
                value={showSelectedValue}
                onChange={(e) => setShowSelectedValue(e.target.value)}
                options={[
                  { value: '1', label: 'Always allow text amendments' },
                  {
                    value: '2',
                    label:
                      'Allow text amendements only if page is checked out by the same user',
                  },
                  {
                    value: '3',
                    label:
                      'Allow text amendments only if story is checked out by the same user',
                  },
                ]}
              />

              {showSelectedValue === "3" && (

                <Box
                  sx={{
                    paddingLeft: '25px',
                  }}
                >
                  <Box pt={2}
                    sx={{
                      width: '280px'
                    }}
                  >
                    <UiComponents.ListWithCheckbox
                      size="large"
                      options={selectMultiOption}
                      height='auto'
                    />
                  </Box>

                  <Box
                    mt={3}
                    sx={{
                      width: '280px',
                    }}
                  >
                    <UiComponents.CustomSelect
                      label="On story checkin, change status to"
                      id={"onStory"}
                      value={publication}
                      options={optionsDropdown}
                      onChange={(event) => setPublication(event.target.value)}
                      fullWidth
                    />
                  </Box>
                </Box>
              )}

            </Box>


            <Box className="card-bg card-with-border">
              <UiComponents.CustomCheckbox
                label="Text Amendments Bullet Points"
                size="large"
                defaultChecked={false}
                name="TextAmendmentsPoints"
                onChange={(e) => setShowTextAmendments(e.target.checked)}
                sx={{
                  textTransform: 'uppercase',
                }}
              />
              {showTextAmendments && (
                <Box
                  sx={{
                    paddingLeft: '15px',
                  }}
                >
                  <Box>
                    <UiComponents.CustomCheckbox
                      label="Allow to Delete Red Tags From Text Ammednements"
                      size="large"
                      name="Disable Edit"
                    />
                  </Box>
                  <Box>
                    <UiComponents.CustomCheckbox
                      label="Text Amendments Overflow Indicator"
                      size="large"
                      name="Disable Edit"
                    />
                  </Box>
                  <Box>
                    <UiComponents.CustomCheckbox
                      label="Allow to Remove Space After Red Dots on Refresh"
                      size="large"
                      name="Disable Edit"
                    />
                  </Box>
                  <Box>
                    <UiComponents.CustomCheckbox
                      label="Show Red Bullets"
                      size="large"
                      name="Disable Edit"
                    />
                  </Box>
                </Box>
              )}
              <Box mt={3}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    width: '300px',
                    marginLeft: '12px',
                  }}
                >
                  <UiComponents.CustomInput
                    label="Auto Save in"
                    id="inputName"
                  />
                  <Typography variant="bpdy1" pb={1.5} pl={3}>
                    Seconds
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box className="card-bg card-with-border">
              <UiComponents.CustomCheckbox
                label="dtp"
                size="large"
                defaultChecked={false}
                name="dtp"
                onChange={(e) => setShowDTPBox(e.target.checked)}
                sx={{
                  textTransform: 'uppercase',
                }}
              />
              {showDTPBox && (
                <Box
                  sx={{
                    paddingLeft: '15px',
                  }}
                >
                  <UiComponents.CustomCheckbox
                    label="Send Text Ammendemnts directly to DTP"
                    size="large"
                    name="dtp"
                  />
                </Box>
              )}
            </Box>

            <Box className="card-bg card-with-border">
              <UiComponents.CustomCheckbox
                label="highlight modified box"
                size="large"
                defaultChecked={false}
                name="highlightModifiedBox"
                onChange={(e) => setShowHighlightBox(e.target.checked)}
                sx={{
                  textTransform: 'uppercase',
                }}
              />
              {showHighlightBox && (
                <Box
                  sx={{
                    paddingLeft: '15px',
                  }}
                >
                  <UiComponents.CustomRadio
                    label=""
                    id="radioName"
                    name="highlightModifiedBox"
                    options={[
                      {
                        value: '1',
                        label: 'Have a blue border for boxes modified',
                      },
                      {
                        value: '2',
                        label: 'Have a blue background for boxes modified',
                      },
                    ]}
                  />
                </Box>
              )}
            </Box>

            <Box className="card-bg card-with-border">
              <UiComponents.CustomCheckbox
                label="show status color"
                size="large"
                defaultChecked={false}
                name="showStatusColor"
                onChange={(e) => setShowStatusColor(e.target.checked)}
                sx={{
                  textTransform: 'uppercase',
                }}
              />
              {showStatusColor && (
                <Box
                  sx={{
                    paddingLeft: '15px',
                  }}
                >
                  <UiComponents.CustomRadio
                    label=""
                    id="radioName"
                    name="showStatusColor"
                    options={[
                      { value: '1', label: 'Article Status Border Color' },
                      {
                        value: '2',
                        label: 'Article Status Background Color',
                      },
                    ]}
                  />
                </Box>
              )}
            </Box>

            <Box className="card-bg card-with-border">
              <UiComponents.CustomCheckbox
                label="Overflow"
                size="large"
                defaultChecked={false}
                name="Overview"
                onChange={(e) => setShowOverviewBox(e.target.checked)}
                sx={{
                  textTransform: 'uppercase',
                }}
              />
              {showOverviewBox && (
                <Box
                  sx={{
                    paddingLeft: '15px',
                  }}
                >
                  <UiComponents.CustomRadio
                    label=""
                    id="radioName"
                    name="overviewText"
                    options={[
                      { value: '1', label: 'Red Border' },
                      {
                        value: '2',
                        label: 'Red Background',
                      },
                    ]}
                  />
                </Box>
              )}
            </Box>

            <Box className="card-bg card-with-border">
              <Typography variant="body1" mb={2} color={palette.neutral[800]} letterSpacing={'-0.25px'} >
                Open text as
              </Typography>
              <UiComponents.CustomRadio
                label=""
                id="radioName"
                name="openText"
                options={[
                  { value: '1', label: 'Popup' },
                  {
                    value: '2',
                    label: 'Text Amendment Left Panel',
                  },
                ]}
              />
            </Box>

            <Box className="card-bg card-with-border">
              <UiComponents.CustomCheckbox
                label="edit text with tables"
                size="large"
                defaultChecked={false}
                name="Edit Text"
                onChange={(e) => setShowBox(e.target.checked)}
                sx={{
                  textTransform: 'uppercase',
                }}
              />
              {showBox && (
                <Box
                  sx={{
                    paddingLeft: '15px',
                  }}
                >
                  <UiComponents.CustomCheckbox
                    label="*Disable_edit_text_with_tables"
                    size="large"
                    name="Disable Edit"
                  />
                </Box>
              )}
            </Box>
          </Box>
        </>
      </Container>
    </>
  );
};

export default TextAmendment;
