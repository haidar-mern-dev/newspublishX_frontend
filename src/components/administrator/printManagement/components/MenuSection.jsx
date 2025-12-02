import { Grid, Typography, Divider, Card, Box, List, ListItem } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomCheckbox, CustomInput, CustomSelect } from '../../../ui';

const MenuSection = ({ formik, menuData, menuItems, onMenuDataChange }) => {
  const handleCheckboxChange = (e, key) => {
    const isChecked = e.target.checked;
    onMenuDataChange(key, 'isHidden', isChecked);
  };

  const handleInputChange = (e, key) => {
    const value = e.target.value;
    onMenuDataChange(key, 'translation', value);
  };

  return (
    <Card
      sx={{
        background: 'white',
        padding: '12px 20px',
        marginBottom: '16px',
      }}
      id="menu"
    >
      <Grid container spacing={8}>
        <Grid item xs={12}>
          <Typography
            variant="h6"
            className=""
            sx={{ marginBottom: '8px' }}
          >
            Menu
          </Typography>
          <Divider sx={{ margin: '12px 0px' }} />
        </Grid>
        <Grid item xs={4}>
          <CustomSelect
            label="Template"
            name="template"
            isMultiple={false}
            options={[
              { value: 1, label: '1 Item Per Row' },
              { value: 2, label: '2 Items Per Row' },
              { value: 3, label: '3 Items Per Row' },
            ]}
            value={formik.values.template}
            onChange={formik.handleChange}
            error={formik.touched.template && Boolean(formik.errors.template)}
            helperText={formik.touched.template && formik.errors.template}
          />
        </Grid>
        <Grid item xs={12}>
          <Typography
            variant="h6"
            className="sectionTitle"
            sx={{ marginBottom: '8px' }}
          >
            Activate Deactivate Menu Items
          </Typography>
          <List>
            {menuItems.map((item) => (
              <ListItem
                key={item.key}
                disableGutters
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '8px 0',
                }}
              >
                <Box sx={{ minWidth: '250px' }}>
                  <CustomCheckbox
                    label={item.name}
                    name={`isHidden_${item.key}`}
                    checked={menuData[item.key]?.isHidden || false}
                    onChange={(e) => handleCheckboxChange(e, item.key)}
                  />
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  {menuData[item.key]?.isHidden ? (
                    <CustomInput
                      label="Translation"
                      name={`translation_${item.key}`}
                      value={menuData[item.key]?.translation || ''}
                      onChange={(e) => handleInputChange(e, item.key)}
                      fullWidth
                    />
                  ) : (
                    <Box sx={{ minHeight: '56px' }} />
                  )}
                </Box>
              </ListItem>
            ))}
          </List>
        </Grid>
        <Grid item xs={12}>
          <Typography
            variant="h6"
            className="sectionTitle"
            sx={{ marginBottom: '8px' }}
          >
            Activate Deactivate Menu Buttons
          </Typography>
          {[
            { key: 'exportPreviewPages', label: 'export preview_pages' },
            { key: 'sendToPpi', label: 'send_to_ppi' },
            { key: 'checkinIncopy', label: 'checkin_incopy' },
          ].map((button) => (
            <Box key={button.key} sx={{ mb: 2 }}>
              <p>{button.label}</p>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <CustomCheckbox 
                    label="Activated" 
                    name={`${button.key}_activated`} 
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomInput
                    label="Translation"
                    name={`${button.key}_translation`}
                  />
                </Grid>
              </Grid>
            </Box>
          ))}
        </Grid>
      </Grid>
    </Card>
  );
};

MenuSection.propTypes = {
  formik: PropTypes.object.isRequired,
  menuData: PropTypes.object.isRequired,
  menuItems: PropTypes.array.isRequired,
  onMenuDataChange: PropTypes.func.isRequired,
};

export default MenuSection; 