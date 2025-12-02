import { Typography, Divider, Card } from '@mui/material';
import { Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import TableComponent from '../../../common/TableComponent';
import { CustomButton } from '../../../ui';

const TagsSection = ({ columns, data, onEdit, onDelete, onAddNew }) => {
  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
      }}
      id="tags"
    >
      <Typography
        variant="h6"
        className="sectionTitle"
        sx={{ marginBottom: '8px' }}
      >
        Tags
      </Typography>
      <Divider sx={{ margin: '12px 0px' }} />
      <TableComponent
        columns={columns}
        data={data}
        hasAction={true}
        hasCheckbox={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      <CustomButton
        variant="outlined"
        size="small"
        sx={{ marginTop: '16px' }}
        startIcon={<Plus size={16} />}
        onClick={onAddNew}
      >
        Add New
      </CustomButton>
    </Card>
  );
};

TagsSection.propTypes = {
  columns: PropTypes.array.isRequired,
  data: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onAddNew: PropTypes.func.isRequired,
};

export default TagsSection; 