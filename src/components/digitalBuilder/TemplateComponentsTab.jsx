import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from '@mui/material';
import { PenLine, Copy } from 'lucide-react';
import React from 'react';

const TemplateComponentsTab = ({
  templateComponents,
  activeCategory,
  switchComponentCategory,
  openCodeEditor,
  cloneTemplate,
}) => {
  return (
    <Box>
      <Typography variant="h3">Template Components</Typography>
      <Box className="leftBarContent">
        {/* Category Selection */}
        <Box className="formSelect formPad">
          <FormControl fullWidth className="inputMain">
            <InputLabel sx={{ transform: 'none', position: 'initial' }}>
              Select Category
            </InputLabel>
            <Select
              label="Category"
              onChange={(e) => switchComponentCategory(e)}
              IconComponent={ChevronDown}
            >
              {templateComponents.categories.map((category, index) => (
                <MenuItem key={index} value={category.value}>
                  {category.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* List of Template Components */}
        <List>
          {templateComponents.components
            .filter(
              (component) =>
                component.category === activeCategory ||
                activeCategory === 'all'
            )
            .map((component, index) => (
              <ListItem key={index}>
                <ListItemText primary={component.title} />
                <IconButton onClick={() => openCodeEditor(component)}>
                  <PenLine size={20} />
                </IconButton>
                <IconButton onClick={() => cloneTemplate(component)}>
                  <Copy size={20} />
                </IconButton>
              </ListItem>
            ))}
        </List>
      </Box>
    </Box>
  );
};

export default TemplateComponentsTab;
