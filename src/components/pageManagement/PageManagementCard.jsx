import { Box, Typography } from '@mui/material';
import { Info, MessageSquare, Newspaper } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../../routes/routePaths';
import Images from '../../utils/images';
import {
  CustomBadge,
  CustomButton,
  CustomCheckbox,
  CustomIconButton,
  CustomImage,
  CustomMoreIconDropdown,
} from '../ui';
import styles from './PageManagementCard.module.scss';

const LabelCheckbox = () => {
  return (
    <>
      <CustomCheckbox
        size="small"
        label="Select"
        id="select-page"
        sx={{ marginLeft: -1 }}
      />
    </>
  );
};

const OptionsDropdown = ({ item, onOptionSelect }) => {
  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <CustomBadge
          color="secondary"
          label={item.pma_page_number}
          extraStyles={{ borderRadius: 4 }}
        />
        <CustomMoreIconDropdown
          id={'options-dropdown' + item.id}
          options={[
            'Deadline',
            'Logs',
            'Cancel Checkout',
            'Paperless workflow',
            'Post Download',
            'Assign Template',
            'Assign Postponed Page',
            'Set Page Name',
            'Page Tracker',
            '*Dtp_generate_pdf',
            '*InDesign_Versions',
            'Copy Page To Edition',
            'Add Pages After This Page',
          ]}
          onOptionSelect={(option) => onOptionSelect(option, item)}
        />
      </Box>
    </>
  );
};

const handleImageError = (error) => {
  error.target.src = Images.defaultImage;
};

const CardImage = ({ item }) => {
  return (
    <CustomImage src={item?.thumbnail} onError={handleImageError} alt={item.page_name} />
  );
};

const PageManagementCard = ({
  listStyle,
  setAdvancedActionsOpen,
  item,
  onOptionSelect,
  setManagmentInfoToggle
}) => {
  const navigate = useNavigate();
  
  const getInfoValue = (title) => {
    const infoItem = item.info?.find(info => info.title === title);
    return infoItem ? infoItem.value : 'N/A';
  };
  
  const lastAccessedBy = getInfoValue('Last Accessed By');
  const issueDate = getInfoValue('Issue Date');
  const statusValue = getInfoValue('Status');
  const numberOfAds = getInfoValue('Number of Ads');
  const reservedBy = getInfoValue('Reserved By');
  
  return (
    <>
      {listStyle == 'grid' ? (
        <Box className={styles.pageManagementCard}>
          <Box className={styles.pageManagementCardHeader}>
            <LabelCheckbox />
            <OptionsDropdown item={item} onOptionSelect={onOptionSelect} />
          </Box>
          <Box className={styles.pageManagementCardBody}>
            <Typography variant="body1" fontWeight={700}>
              {item.page_name || "Page Name"}
            </Typography>
            <Box
              className={`${styles.pageManagementCardImage} pointer`}
              onClick={() => {
                navigate(PATHS.PAPERLESS_MANAGEMENT);
              }}
            >
              <CardImage item={item} />
            </Box>
          </Box>
          <Box className={styles.pageManagementCardFooter}>
            <CustomBadge
              label={item.status?.pagestatus_name || statusValue}
              color={item.status ? "success" : "secondary"}
              variant="outlined"
              extraStyles={{
                width: '100%',
                borderRadius: '50px',
                fontSize: '14px',
                lineHeight: '20px',
                backgroundColor: item.status?.pagestatus_color || undefined
              }}
            />
            <Box className={styles.pageManagementActions}>
              <Box>
                <CustomButton
                  variant="text"
                  color="secondary"
                  startIcon={<MessageSquare size={10} />}
                  size="small"
                >
                  Edit
                </CustomButton>
                <CustomIconButton size="medium" color="secondary">
                  <CustomImage
                    src={Images.adImage}
                    alt="adImage"
                    width="16px"
                  />
                </CustomIconButton>
                <CustomIconButton size="medium" color="secondary"
                  onClick={() => setManagmentInfoToggle((prev) => !prev)}
                >
                  <Info />
                </CustomIconButton>
              </Box>
              <CustomIconButton size="medium" color="secondary">
                <Newspaper />
              </CustomIconButton>
              <CustomIconButton size="medium" color="secondary">
                <CustomImage
                  src={Images.idGraphics}
                  alt="idGraphics"
                  width="16px"
                />
              </CustomIconButton>
            </Box>
          </Box>
        </Box>
      ) : (
        <Box className={`${styles.pageManagementCard} ${styles.listView}`}>
          <Box className={styles.pageListCard}>
            <CardImage item={item} />
          </Box>
          <Box className={styles.pageManagementCardHeader}>
            <LabelCheckbox />
            <OptionsDropdown item={item} onOptionSelect={onOptionSelect} />
          </Box>
          <Box className={styles.pageManagementCardBody}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xl: 'repeat(4, 1fr)',
                  lg: 'repeat(3, 1fr)',
                  md: 'repeat(2, 1fr)',
                  sm: 'repeat(1, 1fr)',
                },
                gap: 3,
              }}
            >
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Typography variant="body1" mr={3} fontWeight={400}>
                  Section
                </Typography>
                {item.section?.SEC_NAME || "N/A"}
              </Typography>
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Typography variant="body1" mr={3} fontWeight={400}>
                  Ads
                </Typography>
                {numberOfAds || "0"}
              </Typography>

              <Typography
                variant="body1"
                fontWeight={700}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gridColumn: {
                    xl: 'span 2',
                    lg: 'span 1',
                    md: 'span 1',
                    sm: 'span 1',
                  },
                }}
              >
                <Typography variant="body1" mr={3} fontWeight={400}>
                  Date
                </Typography>
                {issueDate || "N/A"}
              </Typography>
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Typography variant="body1" mr={3} fontWeight={400}>
                  Status
                </Typography>
                <CustomBadge
                  label={item.status?.pagestatus_name || statusValue}
                  extraStyles={{ 
                    borderRadius: 4,
                    backgroundColor: item.status?.pagestatus_color || undefined
                  }}
                />
              </Typography>
              <Typography
                variant="body1"
                fontWeight={700}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Typography variant="body1" mr={3} fontWeight={400}>
                  Last Accessed
                </Typography>
                {lastAccessedBy}
              </Typography>
            </Box>
          </Box>
          <Box className={styles.pageManagementCardFooter}>
            <Box
              className={styles.pageManagementActions}
              sx={{
                justifyContent:
                  listStyle === 'grid'
                    ? 'space-between'
                    : 'flex-start !important',
              }}
            >
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <CustomButton
                  variant="text"
                  color="secondary"
                  startIcon={<MessageSquare size={10} />}
                  size="small"
                >
                  Edit
                </CustomButton>
                <CustomIconButton size="medium" color="secondary">
                  <CustomImage
                    src={Images.adImage}
                    alt="adImage"
                    width="16px"
                  />
                </CustomIconButton>
                <CustomIconButton size="medium" color="secondary"
                  onClick={() => setManagmentInfoToggle((prev) => !prev)}
                >
                  <Info />
                </CustomIconButton>
              </Box>
              <CustomIconButton size="medium" color="secondary">
                <Newspaper />
              </CustomIconButton>
              <CustomIconButton size="medium" color="secondary">
                <CustomImage
                  src={Images.idGraphics}
                  alt="idGraphics"
                  width="16px"
                />
              </CustomIconButton>
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};

export default PageManagementCard;
