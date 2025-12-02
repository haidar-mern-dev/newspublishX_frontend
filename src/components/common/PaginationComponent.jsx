import { Box, Button } from '@mui/material';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PropTypes from 'prop-types';

const PaginationComponent = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const getVisiblePages = () => {
    const delta = 2; // Number of pages to show on each side of current page
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const visiblePages = getVisiblePages();



  const paginationButtonBasic = {
    minWidth: '24px',
    width: '24px',
    height: '24px',
    fontSize: '14px',
    lineHeight: '20px',
    padding: '0',
    borderRadius: '3px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        marginTop: '16px',
        width: '100%',
        flexWrap: 'wrap',
      }}
    >
      <Button
        sx={{ ...paginationButtonBasic, color: '#7A869A' }}
        variant="text"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ChevronLeft size={18} />
      </Button>

      {visiblePages.map((page, index) => (
        <Button
          sx={{
            ...paginationButtonBasic,
            color: currentPage === page ? '#ffffff' : '#7A869A',
          }}
          key={index}
          variant={currentPage === page ? 'contained' : 'text'}
          onClick={() => typeof page === 'number' ? onPageChange(page) : null}
          disabled={page === '...'}
        >
          {page}
        </Button>
      ))}
      <Button
        size="small"
        sx={{ ...paginationButtonBasic, color: '#7A869A' }}
        variant="text"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <ChevronRight size={18} />
      </Button>
    </Box>
  );
};

PaginationComponent.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default PaginationComponent;
