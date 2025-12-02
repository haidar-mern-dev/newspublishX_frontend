import { Box, Container } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import Header from '../../../components/common/Header';
import Author from '../../../components/editAuthor/Author';
import BankInfo from '../../../components/editAuthor/BankInfo';
import Contracts from '../../../components/editAuthor/Contracts';
import { PATHS } from '../../../routes/routePaths';


const EditAuthor = ({ isView = false }) => {
  const breadCrumbs = [
    { label: 'Authors List', to: PATHS.AUTHORS_LIST },
    { label: isView ? 'View Author' : 'Edit Author', to: '' },
  ];

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        // Scroll into view
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <>
      <Header
        title={isView ? 'View Author' : 'Edit Author'}
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />

      <Container
        sx={{ padding: '0 !important', height: '100%' }}
        maxWidth="100%"
      >
        {/* Author */}
        <Box className="card-bg" mb={7}>
          <Author isView={isView} />
        </Box>

        {/* Bank Info */}
        <Box className="card-bg" mb={7}>
          <BankInfo isView={isView} />
        </Box>

        {/* Contracts */}
        <Box className="card-bg" mb={7} id="contracts">
          <Contracts isView={isView} />
        </Box>
      </Container>
    </>
  );
};

EditAuthor.propTypes = {
  isView: PropTypes.bool,
};

export default EditAuthor;
