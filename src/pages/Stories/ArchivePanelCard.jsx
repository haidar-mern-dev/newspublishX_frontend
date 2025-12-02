import { Box, Typography, } from '@mui/material';
import { Image, Info } from 'lucide-react';
import defaultImage from '../../assets/images/default.svg';
import { CustomDropDown,  CustomImage } from '../../components/ui';
import palette from '../../theme/palette';
import style from "./style.module.scss";

const ArchivePanelCard = () => {

  return (
    <Box sx={{ height: "270px", width: "230px", background: '#fff', p: 3 }}>
      {/* <Grid container spacing={2}>
        <Grid></Grid>
      </Grid> */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box>
          <span style={{ fontSize: '12px', color: palette.neutral[600] }} >123445 | Apr 25 23:23</span>

        </Box>
        {/* <MoreOptionMenu
          setOptions={['Download', 'Delete']}
          options={['Download', 'Delete']}
          open={true}
          onClose={() => setStatusChangeOpen(false)}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          statusOptions={[{ title: 'Download', value: 'Download' }, { label: 'Delete', value: 'Delete' }]}
          onSubmit={() => { }}
          className="custom-menu"
        /> */}
        <CustomDropDown
          options={[{ title: 'Download', value: 'Download' }, { title: 'Delete', value: 'Delete' }]}
          // options={['Download', 'Delete']}
          // onOptionSelect={(option) => {
          //   // handleMoreIconDropdown(option);
          // }}
          className="custom-menu"
          size="large"
        // icon={Star}
        />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
        <Box className={style.imageSizeContainer} sx={{ maxWidth: '200px' }}>
          <CustomImage
            alt="image"
            src={defaultImage}
            className={style.customImage}
          />
        </Box>
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 'bold' }} >Image.jpg</Typography>
      <Box sx={{ display: 'flex' }}>
        <Image size={16} color={palette.neutral[600]} />
        <Typography variant="body2" sx={{ fontSize: '12px', ml: 1, color: palette.neutral[600] }} >4000 x 2000 (2.15Mb)</Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
        <button
          style={{
            // '&:hover': {
            //   border: 'none',
            //   boxShadow: 'none', 
            // },
            border: 'none',
            padding: 0,
            width: '10px !important',
            background: 'none',
            color: palette.primary[900],
            cursor: 'pointer'
          }}
        >
          + Add
        </button>
        <Info size={16} color={palette.neutral[600]} onClick={() => { 
          
         }} />
      </Box>
    </Box>
  );
};

ArchivePanelCard.propTypes = {
  // item: PropTypes.object,
};

export default ArchivePanelCard;
