import { Box, Typography, Grid } from '@mui/material';
import { Trash } from 'lucide-react';
import { CustomImage, CustomIconButton } from '../../components/ui';
import palette from '../../theme/palette';

export function renderVideoPreview({ videoUrl, title, label = 'Current Video' }) {
  if (!videoUrl) return null;
  return (
    <Grid item xs={12}>
      <Typography
        variant="body1"
        fontWeight={700}
        sx={{ color: palette.variables.greyishBlue, mb: 2 }}
      >
        {label}
      </Typography>
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          paddingTop: '56.25%', // 16:9 aspect ratio
          backgroundColor: '#000',
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <iframe
          src={videoUrl}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none',
          }}
          allowFullScreen
          title={title}
        />
      </Box>
    </Grid>
  );
}

export function renderThumbnailPreview({
  thumbnailUrl,
  thumbnailFile,
  onRemove,
  label = 'Current Thumbnail',
  subLabel = 'Existing thumbnail from DailyMotion',
  removable = false,
}) {
  if (!thumbnailUrl && !thumbnailFile) return null;
  const isFile = !!thumbnailFile;
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      className="filesEntry"
      sx={{ mb: 2 }}
    >
      <Box
        display="flex"
        sx={{ width: 'calc(100% - 164px)' }}
        alignItems="center"
      >
        <Box
          sx={{
            width: '60px',
            height: '60px',
            borderRadius: '8px',
            marginRight: '8px',
            overflow: 'hidden',
          }}
        >
          <CustomImage
            src={isFile ? URL.createObjectURL(thumbnailFile) : thumbnailUrl}
            alt={label}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </Box>
        <Box>
          <Typography variant="body3" fontWeight={600}>
            {isFile ? thumbnailFile.name : label}
          </Typography>
          <Typography
            variant="body2"
            mt={0}
            sx={{ color: palette.neutral[800] }}
          >
            {isFile
              ? `${(thumbnailFile.size / (1024 * 1024)).toFixed(2)} MB`
              : subLabel}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          width: '164px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
        }}
      >
        {removable && isFile && (
          <CustomIconButton
            onClick={onRemove}
            aria-label="delete"
            color="error"
          >
            <Trash color="red" />
          </CustomIconButton>
        )}
        {!isFile && (
          <Typography variant="caption" sx={{ color: palette.neutral[600] }}>
            Upload new to replace
          </Typography>
        )}
      </Box>
    </Box>
  );
}
