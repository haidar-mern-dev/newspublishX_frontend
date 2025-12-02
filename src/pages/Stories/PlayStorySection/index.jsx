import { Box, Typography } from '@mui/material'
import styles from './index.module.scss';

function PlayStorySection() {
  return (
      <Box className={styles.formWrap} sx={{ color: 'white', height: '100%' }}>
        <Box className={styles.formHead}>
          <Typography variant="h6" sx={{color: 'black'}} >Play Story</Typography>
        </Box>
      </Box>
  )
}

export default PlayStorySection;