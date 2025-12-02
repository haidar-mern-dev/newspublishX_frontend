import { Grid, List } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomSelect } from '../../../../ui';
import DraggableItem from './DraggableItem';
import FormSection from './FormSection';

const AllowedSectionSection = ({ 
  formik, 
  items, 
  initialItems, 
  onItemsChange, 
  onMoveItem, 
  onDeleteItem 
}) => {
  return (
    <FormSection id="allowedSection" title="Allowed Section">
      <Grid item xs={6}>
        <CustomSelect
          label="Allowed Section (no api)"
          name="userDefaultStoryStatus"
          isMultiple={true}
          onChange={(value) => {
            onItemsChange(value.target.value.map((item) => ({ id: item.value, label: item.label })));
          }}
          value={items?.map((item) => ({ value: item.id, label: item.label }))}
          options={initialItems?.map((item) => ({ value: item.id, label: item.label }))}
        />
      </Grid>
      {items.length > 0 && (
        <Grid item xs={6}>
          <List
            sx={{
              width: '100%',
              border: '1px solid #ddd',
              padding: '8px',
            }}
          >
            {items.map((item, index) => (
              <DraggableItem 
                key={item.id} 
                item={item} 
                index={index} 
                onDelete={onDeleteItem}
                onMove={onMoveItem}
              />
            ))}
          </List>
        </Grid>
      )}
    </FormSection>
  );
};

AllowedSectionSection.propTypes = {
  formik: PropTypes.object.isRequired,
  items: PropTypes.array.isRequired,
  initialItems: PropTypes.array.isRequired,
  onItemsChange: PropTypes.func.isRequired,
  onMoveItem: PropTypes.func.isRequired,
  onDeleteItem: PropTypes.func.isRequired,
};

export default AllowedSectionSection; 