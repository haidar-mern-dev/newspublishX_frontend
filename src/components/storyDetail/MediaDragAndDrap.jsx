import { Box, Typography, CircularProgress, Tooltip} from '@mui/material';
import { useState, useEffect } from 'react';
import { ReactSortable } from 'react-sortablejs'; // Importing react-sortablejs
import * as UiComponents from '../ui';

const MediaDragAndDrap = ({ styles, loading, data }) => {
  const [list, setList] = useState([]);
  const [orderedList, setOrderedList] = useState([]);
  useEffect(() => {
    if (data && data.length > 0) {
      setList(data);
      setOrderedList(data);
    }
  }, [data]);

  const handleSortEnd = (newList) => {
    setList(newList);
    setOrderedList(newList);
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100%"
      >
        <CircularProgress />
      </Box>
    );
  }
  return (
    <Box className={styles.mediaWrap} sx={{ gridColumn: 'span 2' }}>
      <ReactSortable
        list={list}
        setList={handleSortEnd}
        animation={200}
        easing="ease-out"
        dragClass="sortableDrag"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        {list.map((item) => (
          <Box
            key={item.im_files_id}
            className={styles.mediaItem}
            sx={{
              cursor: 'move',
              padding: '10px',
              width: '120px',
              textAlign: 'center',
            }}
          >
            <Tooltip
              title={item.im_files_title || item.filename || ''}
              placement="top"
              arrow
              enterDelay={100}
            >
              <div>
                <UiComponents.CustomImage
                src={item.main_image_url}
                alt={item.im_files_title}
                width="100%"
                className="fit-cover"
                height={110}
              />
              </div>
            </Tooltip>
            <Typography variant="small" component="p" mt={1}>
              {item.im_files_title}
            </Typography>
          </Box>
        ))}
      </ReactSortable>
    </Box>
  );
};

export default MediaDragAndDrap;
