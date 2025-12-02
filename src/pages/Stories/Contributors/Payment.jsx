import { Box, Grid, Tab, Tabs } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';

import Header from '../../../components/common/Header';
import TableComponent from '../../../components/common/TableComponent';
import { CustomBadge, CustomSelect } from '../../../components/ui';
import { PATHS } from '../../../routes/routePaths';
import { toggleItem } from '../../../utils/tableUtils';

import AuthorFinancials from './AuthorFinancials';
import AddEditModal from './PaymentModal/AddEditModal';
import PaymentFilter from './PaymentModal/PaymentFilter';

const breadCrumbs = [
  { label: 'Contributors' },
  { label: 'Payments', to: PATHS.PAYMENTS },
];

const pageOptions = [{ value: 'Dummy Text', label: 'Dummy Text' }];

const Payment = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [section, setSection] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [savedFilters, setSavedFilters] = useState([]);
  const [removeKey, setRemoveKey] = useState(null);
  const [filterDrawerOpen, toggleFilterDrawer] = useState(false);
  const columns = [
    {
      label: 'ID',
      key: 'id',
      type: 'text',
      render: (value) => value?.id || 'N/A',
    },

    {
      label: 'columns 1',
      key: 'columns1',
      render: (value) => value?.columns1 || 'N/A',
    },
    {
      label: 'columns 2',
      key: 'columns2',
      type: 'text',
      render: (value) => value?.columns6 || 'N/A',
    },
    {
      label: 'Author Name',
      key: 'authorName',
      render: (value) => value?.authorName || 'N/A',
    },
    {
      label: 'columns 3',
      key: 'columns3',
      type: 'text',
      render: (value) => value?.columns3 || 'N/A',
    },
    {
      label: 'columns 4',
      key: 'columns4',
      type: 'text',
      render: (value) => value?.columns4 || 'N/A',
    },
    {
      label: 'columns 5',
      key: 'columns5',
      type: 'text',
      render: (value) => value?.columns5 || 'N/A',
    },
    {
      label: 'columns 6',
      key: 'columns6',
      type: 'text',
      render: (value) => value?.columns6 || 'N/A',
    },
  ];

  const data = [
    {
      id: 1,
      columns1: 'Value 1',
      columns2: 'Value 2',
      columns3: 'Value 3',
      columns4: 'Value 4',
      columns5: 'Value 5',
      columns6: 'Value 6',
      authorName: 'John Doe',
    },
    {
      id: 2,
      columns1: 'Value 7',
      columns2: 'Value 8',
      columns3: 'Value 9',
      columns4: 'Value 10',
      columns5: 'Value 11',
      columns6: 'Value 12',
      authorName: 'Jane Doe',
    },
    {
      id: 3,
      columns1: 'Value 13',
      columns2: 'Value 14',
      columns3: 'Value 15',
      columns4: 'Value 16',
      columns5: 'Value 17',
      columns6: 'Value 18',
      authorName: 'Bob Smith',
    },
    {
      id: 4,
      columns1: 'Value 13',
      columns2: 'Value 14',
      columns3: 'Value 15',
      columns4: 'Value 16',
      columns5: 'Value 17',
      columns6: 'Value 18',
      authorName: 'Bob Smith',
    },
    {
      id: 5,
      columns1: 'Value 13',
      columns2: 'Value 14',
      columns3: 'Value 15',
      columns4: 'Value 16',
      columns5: 'Value 17',
      columns6: 'Value 18',
      authorName: 'Bob Smith',
    },
    // Add more data here...
  ];

  const handleEdit = (item) => {
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const [value, setValue] = useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }

  CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

  const allIds = data.map((item) => item.id);

  return (
    <>
      <Header
        title="Payments Management"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      ></Header>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Author Management Stories" />
          <Tab label="Author Financials" />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <Grid container spacing={2} sx={{ marginBottom: '16px' }}>
          <Grid item xs={1} sx={{ marginTop: '20px' }}>
            <PaymentFilter
              filterDrawerOpen={filterDrawerOpen}
              toggleFilterDrawer={toggleFilterDrawer}
              setSavedFilters={setSavedFilters}
              removeKey={removeKey}
              setRemoveKey={setRemoveKey}
            />
          </Grid>
          <Grid item xs={3}>
            <CustomSelect
              label="Action 1"
              value={section}
              onChange={(event) => setSection(event.target.value)}
              options={pageOptions}
              sx={{ marginRight: '26px' }}
            />
          </Grid>
          <Grid item xs={3}>
            <CustomSelect
              label="Action 2"
              value={section}
              onChange={(event) => setSection(event.target.value)}
              options={pageOptions}
            />
          </Grid>
          <Grid sm={12}>
            {savedFilters.length > 0 && (
              <Box
                display="flex"
                // flexWrap="wrap"
                gap={2}
                mt={3}
                // justifyContent="flex-end"
                pr={2}
              >
                {savedFilters.map((filter, index) => (
                  <CustomBadge
                    key={index}
                    label={filter.label}
                    onDelete={() => {
                      setRemoveKey(filter.key);
                    }}
                    color="primary"
                    variant="outlined"
                  />
                ))}
                <CustomBadge
                  label="Reset All"
                  onDelete={() => {
                    setRemoveKey('all');
                  }}
                  color="primary"
                  variant="outlined"
                />
              </Box>
            )}
          </Grid>
        </Grid>
        <TableComponent
          columns={columns}
          data={data}
          hasCheckbox={true}
          hasAction={true}
          onEdit={handleEdit}
          isDelete={false}
          onCheckboxChange={(e, item) =>
            toggleItem(e, item.id, selectedItems, setSelectedItems, allIds)
          }
          selectedItems={selectedItems}
        />
        <AddEditModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          isEdit={true}
        />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <AuthorFinancials />
      </CustomTabPanel>
    </>
  );
};

export default Payment;
