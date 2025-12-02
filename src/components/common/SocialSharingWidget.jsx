import { Box, Stack } from '@mui/material';
import email from 'assets/icons/email.svg';
import eyeSharing from 'assets/icons/eyeSharing.svg';
import facebook from 'assets/icons/facebook.svg';
import linkedin from 'assets/icons/linkedin.svg';
import telegram from 'assets/icons/telegram.svg';
import twitter from 'assets/icons/twitter.svg';
import whatsapp from 'assets/icons/whatsapp.svg';
import { CustomImage } from '../ui';

export default function SocialSharingWidget() {
  return (
    <Box className="socialSharing">
      <Stack direction="row" alignItems="center" className="socialSharingStack">
        <Box alignItems="center" display={'flex'}>
          <strong>Share Via: </strong>
        </Box>
        <Box alignItems="center" display={'flex'}>
          <CustomImage src={eyeSharing} alt="Eye Sharing" />1
        </Box>
        <Box alignItems="center" display={'flex'}>
          <CustomImage src={facebook} alt="Facebook" />1
        </Box>
        <Box alignItems="center" display={'flex'}>
          <CustomImage src={whatsapp} alt="Whatsapp" />1
        </Box>
        <Box alignItems="center" display={'flex'}>
          <CustomImage src={email} alt="Email" />1
        </Box>
        <Box alignItems="center" display={'flex'}>
          <CustomImage src={telegram} alt="Telegram" />1
        </Box>
        <Box alignItems="center" display={'flex'}>
          <CustomImage src={twitter} alt="Twitter" />1
        </Box>
        <Box alignItems="center" display={'flex'}>
          <CustomImage src={linkedin} alt="Linkedin" />1
        </Box>
      </Stack>
    </Box>
  );
}
