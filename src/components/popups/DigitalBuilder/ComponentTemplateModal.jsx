import { Box, CircularProgress, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import palette from '../../../theme/palette';
import ReusableModal from '../../common/ReusableModal';
import { CustomImage } from '../../ui';
import * as UiComponents from '../../ui';

const ComponentTemplateModal = ({
  show,
  handleClose,
  elementTypes,
  icon: Icon,
  componentsData,
  loading,
  onSelectType,
  onSelectComponent,
}) => {
  const [selectedElementType, setSelectedElementType] = useState('');
  const [selectedWidget, setSelectedWidget] = useState(null);
  const [filteredComponents, setFilteredComponents] = useState([]);

  useEffect(() => {
    if (show && elementTypes.length > 0) {
      setSelectedElementType(elementTypes[0]);
      onSelectType(elementTypes[0]);
    }
  }, [elementTypes]);

  useEffect(() => {
    if (show && componentsData.length > 0) {
      setSelectedWidget(componentsData[0].id);
      onSelectComponent(componentsData[0]);
    }
  }, [componentsData]);

  useEffect(() => {
    if (selectedElementType && elementTypes.length > 0) {
      const selectedType = elementTypes.find(
        (type) => type?.value === selectedElementType?.value
      );

      if (selectedType && selectedType.components_category) {
        const filtered = componentsData.filter((component) => {
          return component.category === selectedType.components_category.value;
        });

        setFilteredComponents(filtered);
      }
    }
  }, [selectedElementType, elementTypes, componentsData]);

  const handleElementTypeChange = (event) => {
    const newSelectedType = event.target.value;
    setSelectedElementType(newSelectedType);
    onSelectType(newSelectedType);
  };

  const handleWidgetSelect = (widgetId) => {
    setSelectedWidget(widgetId);
  };

  return (
    <>
      <ReusableModal
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        open={show}
        handleClose={handleClose}
        // icon={ArrowLeft}
        size={{ maxWidth: '920px' }}
        title="Component Template"
        iconFunction={() => {}}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <UiComponents.CustomSelect
            size="large"
            label="Type"
            name="type"
            maxWidth="30%"
            value={selectedElementType}
            onChange={handleElementTypeChange}
            options={elementTypes}
          />

          <Box className="noScrollBar">
            {loading ? (
              <Box pt={10}>
                <Stack
                  sx={{ color: '#C1CCD5' }}
                  spacing={1}
                  direction="row"
                  justifyContent="center"
                >
                  <CircularProgress size={60} color="inherit" />
                </Stack>
                <Typography
                  variant="small"
                  component="p"
                  sx={{
                    color: palette.neutral[500],
                    textAlign: 'center',
                    marginTop: '24px',
                  }}
                >
                  Loading ...
                </Typography>
              </Box>
            ) : (
              <Box
                className="component-row"
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  margin: '-32px -16px 0',
                }}
              >
                {filteredComponents.length > 0 ? (
                  filteredComponents.map((item, index) => (
                    <Box
                      key={index}
                      className="component-col"
                      sx={{
                        width: '33.33%',
                        padding: '0 16px',
                        marginTop: '32px',
                      }}
                      onClick={() => onSelectComponent(item)}
                    >
                      <Box
                        className="component-div"
                        style={
                          selectedWidget === item.id
                            ? { borderColor: palette.primary[700] }
                            : {}
                        }
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          padding: '16px',
                          cursor: 'pointer', // Indicate it's clickable
                        }}
                        onClick={() => {
                          handleClose();
                          handleWidgetSelect(item.id);
                        }}
                      >
                        <Box
                          sx={{
                            flexGrow: '1',
                            height: '160px',
                          }}
                        >
                          <CustomImage
                            src={
                              `https://latest-np.layoutworkflows.com/backup/page_builder/new_builder_previews/${item.id}.png` ||
                              '/assets/images/default.svg'
                            }
                            alt="media"
                          />
                        </Box>
                        <Box pt={4}>
                          <Typography
                            variant="body2"
                            fontWeight={600}
                            sx={{
                              color: palette.neutral[900],
                            }}
                          >
                            {item.title}{' '}
                            {/* Assuming the fetched item has a 'title' */}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  ))
                ) : (
                  // This part will be shown if the data array is empty
                  <Box sx={{ width: '100%', textAlign: 'center', padding: 2 }}>
                    <Typography
                      variant="body2"
                      sx={{ color: palette.neutral[500] }}
                    >
                      No data available
                    </Typography>
                  </Box>
                )}
              </Box>
            )}
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

export default ComponentTemplateModal;
