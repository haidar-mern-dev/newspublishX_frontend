import { Box } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/common/Header';
import { PATHS } from '../../../routes/routePaths';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomSelect } from '../../ui';

const tableDataInitial = [
  {
    maquetteName: "Maquette 1",
    channel: "Channel A",
    isDefault: false,
  },
  {
    maquetteName: "Maquette 2",
    channel: "Channel B",
    isDefault: true,
  },
  {
    maquetteName: "Maquette 3",
    channel: "Channel C",
    isDefault: false,
  },
  {
    maquetteName: "Maquette 4",
    channel: "Channel D",
    isDefault: false,
  },
  {
    maquetteName: "Maquette 5",
    channel: "Channel E",
    isDefault: false,
  },
  {
    maquetteName: "Maquette 6",
    channel: "Channel F",
    isDefault: false,
  },
];

const breadcrumbs = [
  { label: 'Print', },
  { label: 'Manage Maquettes', to: PATHS.MANAGE_MAQUETTES },
];

const PredefinedPlans = () => {
  const navigate = useNavigate();

  const [publication, setPublication] = useState([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [tableData, setTableData] = useState(tableDataInitial);
  const [deleteItem, setDeleteItem] = useState(null);

  const options = [
    {
      value: 'In publishing and graphic design',
      label: 'In publishing and graphic design',
    },
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];

  const columns = [
    {
      label: 'Maquette Name',
      key: 'maquetteName',
      type: 'text',
      render: (value) => value?.maquetteName || 'N/A',
    },
    {
      label: 'Channel',
      key: 'channel',
      type: 'text',
      render: (value) => value?.channel || 'N/A',
    },
    {
      label: 'Is Default',
      key: 'isDefault',
      type: 'text',
      render: (value) => value?.isDefault ? '(Default)' : '',
    },
  ];


  // useEffect(() => {
  //   let filteredData = [...tableDataInitial];

  //   if (publication.length > 0) {
  //     filteredData = filteredData.filter((row) =>
  //       publication.includes(row.publication)
  //     );
  //   }
  //   if (section.length > 0) {
  //     filteredData = filteredData.filter((row) =>
  //       section.includes(row.section)
  //     );
  //   }
  //   if (role.length > 0) {
  //     filteredData = filteredData.filter((row) => role.includes(row.role));
  //   }
  //   if (pageStatus.length > 0) {
  //     filteredData = filteredData.filter((row) =>
  //       pageStatus.includes(row.pageStatus)
  //     );
  //   }
  //   if (actionStatus.length > 0) {
  //     filteredData = filteredData.filter((row) =>
  //       actionStatus.includes(row.actionStatus)
  //     );
  //   }

  //   setTableData(filteredData);
  // }, [publication, section, role, pageStatus, actionStatus]);

  const handleEdit = (row) => {
    navigate(PATHS.PREDEFINED_PLANS_EDIT);
  };

  const handleDelete = (row) => {
    setDeleteItem(row.aa_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = () => { }

  return (
    <>
      <Header title="Manage Maquettes" breadcrumbs={breadcrumbs} />
      <section className="privileges-box">
        <Box className="privileges-wrap-v2">
          <Box className="privileges-col-v2">
            <CustomSelect
              isMultiple={false}
              label="Channel"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              minWidth={250}
            />
          </Box>
        </Box>
        <TableComponent
          columns={columns}
          data={tableData}
          hasAction={true}
          hasCheckbox={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isCopy={true}
          isStar={true}
        />
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Plan with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default PredefinedPlans;
