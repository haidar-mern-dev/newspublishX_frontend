import { Box, Grid, Typography } from '@mui/material';
import { Search } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import Images from '../../../utils/images';
import { CustomButton, CustomDrawer, CustomImage, CustomSearchBar, CustomSelect } from '../../ui';
import styles from './AssignTemplatesDrawer.module.scss';
import './AssignTemplatesDrawer.scss';

const AssignTemplatesDrawer = ({ open, handleClose }) => {
  const templatesList = [
    {
      id: 1,
      name: 'Template 1',
      image: Images.defaultImage,
    },
    {
      id: 2,
      name: 'Template 2',
      image: Images.defaultImage,
    },
    {
      id: 3,
      name: 'Template 3',
      image: Images.defaultImage,
    },
    {
      id: 4,
      name: 'Template 4',
      image: Images.defaultImage,
    },
    {
      id: 5,
      name: 'Template 5',
      image: Images.defaultImage,
    },
  ];
  return (
    <CustomDrawer
      open={open}
      handleClose={handleClose}
      title="Assign Templates"
      align="bottom"
      maxWidth="100%"
    >
      <Grid container spacing={2} sx={{ padding: '24px 24px 0px 24px' }}>
        <Grid item xs={2.5} >
          <CustomSearchBar
            size="medium"
            placeholder="Search"
            label="Search"
            isLabel={true}
          />
        </Grid>
        <Grid item xs={2.5}>
          <CustomSelect
            label="Publication"
            options={[{ value: 1, label: 'All' }]}
          // size='small'
          />
        </Grid>
        <Grid item xs={2.5}>
          <CustomSelect
            label="Section"
            options={[{ value: 1, label: 'All' }]}
          // size='small'
          />
        </Grid>
        <Grid item xs={1}>
          <CustomSelect
            label="Page NO."
            placeholder='0'
            options={[{ value: 1, label: '1' }, { value: 2, label: '2' }]}
          // size='small'
          />
        </Grid>
        <Grid item xs={2.5}>
          <CustomSelect
            label="Template Type"
            options={[{ value: 1, label: 'Template Type 1' }, { value: 2, label: 'Template Type 2' }]}
          // size='small'
          />
        </Grid>
      </Grid>
      <Box className="filter-scroll" sx={{ height: 'auto' }}>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {templatesList.map((template) => (
            <Box
              key={template.id}
              sx={{
                width: '195px',
                height: '278px',
                display: 'flex',
                flexDirection: 'column',
                padding: '8px',
                borderRadius: '8px',
                border: `1px solid ${palette.neutral[200]}`,
              }}
            >
              <Box
                sx={{ width: '178px', flexGrow: 1, borderRadius: '8px', background: 'green' }}
                className={styles.templateCard}
              >
                <CustomImage
                  src={template.image}
                  alt="..."
                  className="fit-cover"
                  width="100%"
                  height="100%"
                  style={{ borderRadius: '8px', }}
                  borderRadius="8px"
                />
                <Box className={styles.templateOverlay}>
                  <CustomButton size="small">Assign</CustomButton>
                  <CustomButton variant='outlined' size="small" startIcon={<Search size={14} />}>
                    Preview
                  </CustomButton>
                </Box>
              </Box>
              <Box
                sx={{
                  padding: 1,
                  // borderTop: `1px solid ${palette.neutral[200]}`,
                  // backgroundColor: palette.neutral[50],
                }}
              >
                <Typography variant="body2" component="h4" sx={{ fontWeight: 700 }}>
                  {template.name}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </CustomDrawer>
  );
};

AssignTemplatesDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default AssignTemplatesDrawer;
