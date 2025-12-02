import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
  CircularProgress,
} from '@mui/material';
import { ChevronDown, Download, User, ZoomIn } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import 'assets/scss/TabbedFilters.scss';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import ReusableModal from 'components/common/ReusableModal';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import {
  formatMediaDetails,
  mapRelatedStories,
  mapRelatedMedia,
  handleMapLogs,
  logsColumns,
} from '../../utils/storiesMediaUtils/storiesUtils';
import ImageZoomModal from '../common/ImageZoomModal';
import TableComponent from '../common/TableComponent';
import * as UiComponents from '../ui';
import MediaCard from './MediaCard';
import styles from './MediaDetailsPopup.module.scss';
import CommentsSection from './mediaInfoComments';

const MediaDetailsPopup = ({
  mediaItem,
  mediaItemLoading,
  show,
  onClose,
  fileSize,
  mediaId,
  mediaOptions,
  onOptionSelect,
}) => {
  const [logsTableData, setLogsTableData] = useState([]);
  const mediaDetails = formatMediaDetails(mediaItem);
  const relatedStoryTableData = mapRelatedStories(
    mediaItem?.related_stories || []
  );
  const relatedMediaTableData = mapRelatedMedia(mediaItem?.related_media || []);
  const [isZoomedIn, setIsZoomedIn] = useState(false);

  const handleDownload = async (mediaId) => {
    try {
      const token = localStorage.getItem('token');
      const baseURL = import.meta.env.VITE_API_URL;
      
      const response = await fetch(
        `${baseURL}${endPoints.media.mediaDownload}?media_id=${mediaId}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to download media');
      }

      // Get the blob from response
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);

      // Create a temporary link element
      const link = document.createElement('a');
      link.href = downloadUrl;

      // Get filename from content-disposition header or use default
      const contentDisposition = response.headers.get('content-disposition');
      const filename = contentDisposition
        ? contentDisposition.split('filename=')[1].replace(/"/g, '')
        : `media_${mediaId}.jpg`;

      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();

      // Cleanup
      window.URL.revokeObjectURL(downloadUrl);
      document.body.removeChild(link);
      
      toast.success('Media downloaded successfully');
    } catch (error) {
      console.error(error, 'error');
      toast.error('Error downloading media');
    }
  };

  const fetchLogs = async () => {
    try {
      const response = await getApiCall(endPoints.media.mediaItemsLogs, {
        media_id: mediaId,
        //adding static values for fetching first page
        page: 1,
        per_page: 10,
      });
      setLogsTableData(handleMapLogs(response?.data));
    } catch (error) {
      console.error('Error fetching logs:', error);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const relatedStoryColumns = [
    {
      label: 'Story Name',
      key: 'storyName',
      type: 'customHtml',
      render: (value) => (
        <>
          <Link to="#" style={{ color: palette.variables.primary }}>
            {value.storyName}
          </Link>
        </>
      ),
    },
    { label: 'Issue Date', key: 'issueDate', type: 'text' },
    { label: 'Author', key: 'author', type: 'text' },
  ];

  const accordionSummary = {
    padding: '12px',
    minHeight: 'auto !important',
    '& .MuiAccordionSummary-content.Mui-expanded': {
      margin: '0',
    },
    '& .MuiAccordionSummary-content': {
      margin: '0',
    },
  };

  const imageDetailsArray = [
    {
      property: 'Modify Date',
      value: '2025:02:03 14:06:44+02:00',
    },
    {
      property: 'Image Size',
      value: '259x259',
    },
    {
      property: 'X Resolution',
      value: '6.7 kB',
    },
    {
      property: 'Y Resolution',
      value: '-',
    },
    {
      property: 'Bit Depth',
      value: '-',
    },
    {
      property: 'File Size',
      value: '-',
    },
    {
      property: 'Color Mode',
      value: '-',
    },
    {
      property: 'X Units',
      value: '-',
    },
    {
      property: 'Y Units',
      value: '-',
    },
  ];

  const handleZoomIn = () => {
    setIsZoomedIn(true);
  };

  return (
    <>
      <ReusableModal open={show} handleClose={onClose} title={'Media Info'}>
        {mediaItemLoading ? (
          <Box className={styles.loaderWrapper}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Box className={styles.popupMediaCardHead}>
              <Box className={styles.popupMediaImage}>
                <Box className={styles.popupMediaImageInner}>
                  <UiComponents.CustomImage
                    src={mediaItem?.main_image_url}
                    alt="media"
                    onError={(e) => {
                      e.target.src = Images.defaultImage;
                    }}
                  />
                  <UiComponents.CustomIconButton color="secondary">
                    <ZoomIn size={16} onClick={handleZoomIn} />
                  </UiComponents.CustomIconButton>
                </Box>
                <Box className={styles.popupMediaInfoContent}>
                  <Typography variant="h6" fontWeight={700}>
                    {mediaItem?.im_files_title}
                  </Typography>
                  <Typography variant="body1" color={'#000'}>
                    {mediaItem?.im_files_caption}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Typography
                      variant="body2"
                      color={palette.neutral[600]}
                      sx={{ display: 'flex', justifyContent: 'space-between' }}
                    >
                      {fileSize}
                    </Typography>
                    <Typography
                      variant="body2"
                      color={palette.neutral[600]}
                      sx={{ display: 'flex', justifyContent: 'space-between' }}
                    >
                      {new Date(
                        mediaItem?.im_files_upload_date
                      ).toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Box>
                      <UiComponents.CustomButton
                        sx={{ padding: '8px 12px', minWidth: 'auto' }}
                        variant="outlined"
                      >
                        <User size={16} />
                      </UiComponents.CustomButton>
                      <UiComponents.CustomButton
                        sx={{ ml: '8px', }}
                      >
                        Checkout
                      </UiComponents.CustomButton>
                    </Box>
                    <UiComponents.CustomBadge
                      label={mediaItem?.status?.IMG_STA_NAME || 'Pending'}
                      variant="outlined"
                      color="primary"
                    />
                  </Box>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ width: 'calc(100% - 192px)', maxWidth: '225px' }}>
                  <UiComponents.CustomSelect
                    minWidth="100%"
                    maxWidth="225px"
                    placeholder="Actions"
                    options={mediaOptions?.map((option) => ({
                      value: option?.id,
                      label: option?.label,
                      to: option?.to,
                      id: option?.id,
                    }))}
                    fullWidth={true}
                    onChange={(e) => {
                      onOptionSelect(e?.target?.value);
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: 4,
                    paddingLeft: 4,
                  }}
                  className="ar-dl-btn"
                >
                  <UiComponents.CustomButton
                    variant="outlined"
                    size="small"
                    sx={{ width: '40px', minWidth: 'auto' }}
                    onClick={() => handleDownload(mediaId)}
                  >
                    <Download size={16} />
                  </UiComponents.CustomButton>
                  {/* <UiComponents.CustomButton
                  variant="outlined"
                  size="small"
                  sx={{ width: '40px', minWidth: 'auto' }}
                >
                  <ShoppingCart size={16} />
                </UiComponents.CustomButton> */}
                  {/* <UiComponents.CustomButton variant="outlined" size="small">
                  Reserve
                </UiComponents.CustomButton> */}
                </Box>
              </Box>
              <Box>
                <Accordion defaultExpanded>
                  <AccordionSummary
                    sx={accordionSummary}
                    expandIcon={<ChevronDown size={16} />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    <Typography
                      component="h4"
                      sx={{
                        margin: '0',
                        color: palette.variables.greyishBlue,
                        fontWeight: 700,
                      }}
                    >
                      Information
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ padding: 0 }}>
                    {mediaDetails?.map((item, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          ':nth-child(odd)': {
                            backgroundColor: palette.neutral[50],
                          },
                        }}
                      >
                        <Typography
                          variant="body2"
                          color={palette.neutral[600]}
                          sx={{
                            padding: '8px',
                          }}
                        >
                          {item?.label}
                        </Typography>
                        <Typography
                          variant="body2"
                          color={palette.neutral[600]}
                          sx={{ padding: '8px' }}
                        >
                          {item?.value}
                        </Typography>
                      </Box>
                    ))}
                  </AccordionDetails>
                </Accordion>
              </Box>
              {relatedStoryTableData?.length > 0 && (
                <Box>
                  <Accordion defaultExpanded>
                    <AccordionSummary
                      sx={accordionSummary}
                      expandIcon={<ChevronDown size={16} />}
                      aria-controls="panel2-content"
                      id="panel2-header"
                    >
                      <Typography
                        component="h4"
                        sx={{
                          margin: '0',
                          color: palette.variables.greyishBlue,
                          fontWeight: 700,
                        }}
                      >
                        Related Stories ({relatedStoryTableData?.length})
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ padding: 0 }}>
                      <TableComponent
                        columns={relatedStoryColumns}
                        data={relatedStoryTableData}
                        hasCheckbox={false}
                        hasAction={false}
                        hasPagination={false}
                      />
                    </AccordionDetails>
                  </Accordion>
                </Box>
              )}
              {relatedMediaTableData?.length > 0 && (
                <Box>
                  <Accordion defaultExpanded>
                    <AccordionSummary
                      sx={accordionSummary}
                      expandIcon={<ChevronDown size={16} />}
                      aria-controls="panel2-content"
                      id="panel2-header"
                    >
                      <Typography
                        component="h4"
                        sx={{
                          margin: '0',
                          color: palette.variables.greyishBlue,
                          fontWeight: 700,
                        }}
                      >
                        Related Images ({relatedMediaTableData?.length})
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ padding: 0 }}>
                      <Box
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(3, 1fr)',
                          gap: 2,
                          padding: 2,
                        }}
                      >
                        {relatedMediaTableData?.map((item, index) => (
                          <MediaCard
                            key={index}
                            data={item}
                            hideFeatures={true}
                          />
                        ))}
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                </Box>
              )}
              <Box>
                <Accordion defaultExpanded>
                  <AccordionSummary
                    sx={accordionSummary}
                    expandIcon={<ChevronDown size={16} />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                  >
                    <Typography
                      component="h4"
                      sx={{
                        margin: '0',
                        color: palette.variables.greyishBlue,
                        fontWeight: 700,
                      }}
                    >
                      More Info
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ padding: 0 }}>
                    {imageDetailsArray.map((item, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          ':nth-child(odd)': {
                            backgroundColor: palette.neutral[50],
                          },
                        }}
                      >
                        <Typography
                          variant="body2"
                          color={palette.neutral[600]}
                          sx={{
                            padding: '8px',
                          }}
                        >
                          {item?.property}
                        </Typography>
                        <Typography
                          variant="body2"
                          color={palette.neutral[600]}
                          sx={{ padding: '8px' }}
                        >
                          {item?.value}
                        </Typography>
                      </Box>
                    ))}
                  </AccordionDetails>
                </Accordion>
              </Box>
              {logsTableData?.length > 0 && (
                <Box>
                  <Accordion defaultExpanded>
                    <AccordionSummary
                      sx={accordionSummary}
                      expandIcon={<ChevronDown size={16} />}
                      aria-controls="panel2-content"
                      id="panel2-header"
                    >
                      <Typography
                        component="h4"
                        sx={{
                          margin: '0',
                          color: palette.variables.greyishBlue,
                          fontWeight: 700,
                        }}
                      >
                        Logs
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ padding: 0 }}>
                      <TableComponent
                        columns={logsColumns}
                        data={logsTableData}
                        hasCheckbox={false}
                        hasAction={false}
                        hasPagination={false}
                      />
                    </AccordionDetails>
                  </Accordion>
                </Box>
              )}
              <Box>
                <Accordion defaultExpanded>
                  <AccordionSummary
                    sx={accordionSummary}
                    expandIcon={<ChevronDown size={16} />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                  >
                    <Typography
                      component="h4"
                      sx={{
                        margin: '0',
                        color: palette.variables.greyishBlue,
                        fontWeight: 700,
                      }}
                    >
                      Comments
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ padding: 0 }}>
                    <CommentsSection mediaId={mediaId} />
                  </AccordionDetails>
                </Accordion>
              </Box>
            </Box>
            <ImageZoomModal
              open={isZoomedIn}
              onClose={() => setIsZoomedIn(false)}
              imageUrl={mediaItem?.main_image_url}
            />
          </>
        )}
      </ReusableModal>
    </>
  );
};

MediaDetailsPopup.propTypes = {
  mediaItem: PropTypes.object,
  mediaItemLoading: PropTypes.bool,
  show: PropTypes.bool,
  onClose: PropTypes.func,
  fileSize: PropTypes.string,
  mediaId: PropTypes.string,
  mediaOptions: PropTypes.array,
  onOptionSelect: PropTypes.func,
};

export default MediaDetailsPopup;
