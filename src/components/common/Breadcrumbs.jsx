import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { ChevronRight } from 'lucide-react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Breadcrumb = ({ breadcrumpsData, linking = true }) => {
  const navigate = useNavigate();
  const activeIds = useSelector((state) => state.common.activeIds);
  const story_id = activeIds.story_id;
  const handleClick = (event, item) => {
    let path = item.to;

    // Replace {story_id} placeholder with actual story_id
    if (path.includes('{story_id}') && story_id) {
      path = path.replace('{story_id}', story_id);
    }

    navigate(path); // Navigate to the specified route
  };

  const breadcrumbs = [
    breadcrumpsData?.map((item, index) => (
      <Link
        underline="hover"
        key={index}
        color="inherit"
        onClick={(event) => (linking ? handleClick(event, item) : null)}
        style={{ textDecoration: 'none' }}
      >
        {item.label}
      </Link>
    )),
  ];

  return (
    <Stack spacing={2}>
      <Breadcrumbs
        className="breadcrumbs"
        separator={<ChevronRight size={16} />}
        aria-label="breadcrumb"
        sx={{
          cursor: 'pointer',          
        }}
      >
        {breadcrumbs}
      </Breadcrumbs>
    </Stack>
  );
};

Breadcrumb.propTypes = {
  breadcrumpsData: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      to: PropTypes.string.isRequired,
    })
  ),
  linking: PropTypes.bool,
};

export default Breadcrumb;
