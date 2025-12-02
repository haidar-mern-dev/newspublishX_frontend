import { Box, Typography } from '@mui/material';
import palette from '../../../theme/palette';
import { CustomButton, CustomRadio } from '../../ui';
import styles from './AdvancedActions.module.scss';
import MergedSectionCard from './MergedSectionCard';
import SectionCard from './SectionCard';

const StepContent4 = () => {
  const MasterSectionAList = [
    {
      id: 3,
      label: 'A3',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 4,
      label: 'A4',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 5,
      label: 'A5',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 6,
      label: 'A6',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 7,
      label: 'A7',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 8,
      label: 'A8',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 9,
      label: 'A9',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 10,
      label: 'A10',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
  ];
  const MasterSectionBList = [
    {
      id: 1,
      label: 'B1',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 2,
      label: 'B2',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 3,
      label: 'B3',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 4,
      label: 'B4',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 5,
      label: 'B5',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
    {
      id: 6,
      label: 'B6',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: false,
    },
  ];

  const mergedSectionList = [
    {
      id: 1,
      label: 'A1',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: true,
    },
    {
      id: 2,
      label: 'A2',
      title: 'BW',
      subTitle: 'Sports',
      isMerged: true,
    },
  ];
  return (
    <>
      <Box className={styles.stepWrapperWithList}>
        <Typography variant="h6" fontWeight={700}>
          Select pages
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <CustomButton size="medium" variant="outlined">
            Merge
          </CustomButton>
        </Box>
      </Box>
      <Box className={styles.sectionWrapper}>
        <Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Typography variant="body2" fontWeight={700}>
              Master Section A
            </Typography>
            <Box>
              <CustomRadio
                id="radioName"
                name="radioName"
                options={[
                  { value: 'all', label: 'Select All' },
                  { value: 'odd', label: 'Odd' },
                  { value: 'even', label: 'Even' },
                  { value: 'invert', label: 'Invert' },
                ]}
                groupStyles={{
                  flexDirection: 'row',
                }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: 3,
            }}
          >
            <MergedSectionCard mergedCards={mergedSectionList} />
            {MasterSectionAList.map((item) => (
              <SectionCard key={item.id} item={item} />
            ))}
          </Box>
        </Box>
        <Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Typography variant="body2" fontWeight={700}>
                Master Section B
              </Typography>
              {true && (
                <CustomButton
                  size="medium"
                  variant="outlined"
                  sx={{
                    textDecoration: 'underline',
                    color: palette.primary[700],
                    padding: 0,
                    border: 'none',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      border: 'none',
                    },
                  }}
                >
                  Clear selection
                </CustomButton>
              )}
            </Box>
            <Box>
              <CustomRadio
                id="radioName"
                name="radioName"
                options={[
                  { value: 'all', label: 'Select All' },
                  { value: 'odd', label: 'Odd' },
                  { value: 'even', label: 'Even' },
                  { value: 'invert', label: 'Invert' },
                ]}
                groupStyles={{
                  flexDirection: 'row',
                }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: 3,
            }}
          >
            {MasterSectionBList.map((item) => (
              <SectionCard key={item.id} item={item} />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default StepContent4;
