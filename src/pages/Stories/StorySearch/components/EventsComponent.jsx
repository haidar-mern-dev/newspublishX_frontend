import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useParams } from 'react-router-dom';
import ArchiveComponentFolder from './ArchiveComponentFolder';

const EventsComponent = ({ searchQuery }) => {
  
  return (
    <Grid container spacing={4}>

        <ArchiveComponentFolder searchQuery={searchQuery} />

    </Grid>
  );
};

EventsComponent.propTypes = {
  searchQuery: PropTypes.string.isRequired,
};

export default EventsComponent;
