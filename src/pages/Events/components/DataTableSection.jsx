import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import TableComponent from '../../../components/common/TableComponent';
import CustomButton from '../../../components/form/Button';
import palette from '../../../theme/palette';
import { EmptyState } from '../../../utils';

const DataTableSection = ({
  title,
  data,
  columns,
  actionButton,
  emptyMessage,
  hasAction = false,
  hasCheckbox = false,
  hasPagination = false,
  onEdit,
  onDelete,
}) => {
  return (
    <Box className="card-bg" mb={7}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'flex-wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          color={palette.neutral[900]}
          letterSpacing="-0.5px"
        >
          {title}
        </Typography>

        {actionButton && (
          <CustomButton
            variant="outlined"
            color="primary"
            size="medium"
            startIcon={actionButton.icon}
            onClick={actionButton.onClick}
          >
            {actionButton.label}
          </CustomButton>
        )}
      </Box>

      <Box mt={4}>
        {data && data?.length > 0 ? (
          <TableComponent
            columns={columns}
            data={data}
            hasAction={hasAction}
            hasCheckbox={hasCheckbox}
            hasPagination={hasPagination}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ) : (
          <EmptyState message={emptyMessage} />
        )}
      </Box>
    </Box>
  );
};

DataTableSection.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.array,
  columns: PropTypes.array.isRequired,
  actionButton: PropTypes.shape({
    icon: PropTypes.element,
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
  }),
  emptyMessage: PropTypes.string.isRequired,
  hasAction: PropTypes.bool,
  hasCheckbox: PropTypes.bool,
  hasPagination: PropTypes.bool,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
};

export default DataTableSection; 