import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import PropTypes from 'prop-types';
import * as React from 'react';
import palette from '../../../theme/palette';
import * as UiComponents from '../index';

export default function CheckboxList({
  options,
  size,
  height = '250px',
  maxHeight = '250px',
  onSelectionChange,
  selectedItems = [],
}) {
  const [checked, setChecked] = React.useState(selectedItems);
  React.useEffect(() => {
    setChecked(selectedItems);
  }, [selectedItems]);

  const handleToggle = (value) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
    onSelectionChange(newChecked);
  };

  return (
    <List
      sx={{
        width: '100%',
        border: `1px solid ${palette.neutral[200]}`,
        borderRadius: 1,
        padding: '4px 0',
        height: height,
        maxHeight: maxHeight,
        overflow: 'auto',
      }}
    >
      {options?.map((option) => {
        const id = option.id ?? option.value;
        const name = option.name ?? option.label;
        const labelId = `checkbox-list-label-${id}`;

        return (
          <>
          <ListItem
            key={id}
            disablePadding
            sx={{
              '&:nth-child(even)': {
                backgroundColor: palette.neutral[50],
              },
            }}
          >
            <ListItemButton
              dense
              sx={{
                padding: '10px 22px',
                height: '40px',
                '&:hover': {
                  backgroundColor: 'transparent',
                },
              }}
            >
              <UiComponents.CustomCheckbox
                size={size}
                id={id}
                edge="start"
                checked={checked?.includes(id)}                
                label={name}
                disableRipple
                inputProps={{ 'aria-labelledby': labelId }}
                onClick={handleToggle(id)}
              />
            </ListItemButton>
          </ListItem>
          </>
        );
      })}
    </List>
  );
}

CheckboxList.propTypes = {
  options: PropTypes.array.isRequired,
  size: PropTypes.string,
  onSelectionChange: PropTypes.func.isRequired, // Ensure this is passed down from the parent
  selectedItems: PropTypes.array.isRequired,
  height: PropTypes.string,
  maxHeight: PropTypes.string,
};
