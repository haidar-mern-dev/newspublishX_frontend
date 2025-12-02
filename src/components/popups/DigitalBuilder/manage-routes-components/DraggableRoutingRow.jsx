import { Box } from '@mui/material';
import { Field } from 'formik';
import { Trash2, GripVertical } from 'lucide-react';
import PropTypes from 'prop-types';
import { useDrag, useDrop } from 'react-dnd';
import { CustomIconButton, CustomInput, CustomSelect } from '../../../ui';

const DraggableRoutingRow = ({
  routeData,
  index,
  moveRow,
  routeFlagsOptions,
  redirectCodesOptions,
  setFieldValue,
  handleDelete,
}) => {
  const [{ isDragging }, drag, preview] = useDrag({
    type: 'ROUTING_ROW',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'ROUTING_ROW',
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveRow(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  return (
    <Box
      ref={(node) => preview(drop(node))}
      sx={{
        display: 'contents',
        opacity: isDragging ? 0.5 : 1,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Box
          ref={drag}
          sx={{
            cursor: 'grab',
            display: 'flex',
            alignItems: 'center',
            padding: '4px',
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.04)',
            },
            '&:active': {
              cursor: 'grabbing',
            },
          }}
        >
          <GripVertical size={16} color="#666" />
        </Box>
        <CustomSelect
          options={routeFlagsOptions}
          label="Type"
          size="large"
          value={routeData.route_flag}
          onChange={(e) =>
            setFieldValue(`routingList[${index}].route_flag`, e.target.value)
          }
          fullWidth
        />
      </Box>
      <Box sx={{ padding: '8px 0px 8px 25px' }}>
        <Field
          name={`routingList[${index}].route_from`}
          as={CustomInput}
          label="Route"
          size="large"
        />
      </Box>
      <Box
        sx={{
          display: 'flex',
          gap: 8,
          alignItems: 'flex-end',
          width: '100%',
          
        }}
      >
        <CustomSelect
          options={redirectCodesOptions}
          value={routeData.redirect_code}
          onChange={(e) =>
            setFieldValue(
              `routingList[${index}].redirect_code`,
              e.target.value
            )
          }
          label="Status Code"
          id="status-code"
          size="large"
          sx={{ width: '100%' }}
          minWidth="calc(100% - 68px)"
          fullWidth
        />
        <CustomIconButton
          size="large"
          color="error"
          type="button"
          sx={{ paddingBottom: '32px' }}
          onClick={() => handleDelete(routeData.id)}
        >
          <Trash2 size={14} />
        </CustomIconButton>
      </Box>
    </Box>
  );
};


DraggableRoutingRow.propTypes = {
  routeData: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  moveRow: PropTypes.func.isRequired,
  routeFlagsOptions: PropTypes.array.isRequired,
  redirectCodesOptions: PropTypes.array.isRequired,
  setFieldValue: PropTypes.func.isRequired,
  handleDelete: PropTypes.func.isRequired,
};

export default DraggableRoutingRow;