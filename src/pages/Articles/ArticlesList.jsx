import { useState } from 'react';

import Header from '../../components/common/Header';
import TableComponent from '../../components/common/TableComponent';
import { toggleItem } from '../../utils/tableUtils';

import ArticlesListFilters from './ArticlesListFilters';
import EditModal from './EditModal';

const columns = [
  {
    label: 'Story ID',
    key: 'id',
    render: (row) => row?.id || 'N/A',
  },
  {
    label: 'Story Name',
    key: 'column1',
    render: (row) => row?.column1 || 'N/A',
  },
  {
    label: 'Publication > Section >Issue Date',
    key: 'column2',
    render: (row) => row?.column2 || 'N/A',
  },
  {
    label: 'Author Name',
    key: 'column3',
    render: (row) => row?.column3 || 'N/A',
  },
  {
    label: 'Page No',
    key: 'column4',
    render: (row) => row?.column4 || 'N/A',
  },
  {
    label: 'Number of Word',
    key: 'column5',
    render: (row) => row?.column5 || 'N/A',
  },
  {
    label: 'Type',
    key: 'column6',
    render: (row) => row?.column6 || 'N/A',
  },
  {
    label: 'price',
    key: 'price',
    render: (row) => `${row?.price} AED`,
  },
];

const tableData = [
  {
    id: 1,
    column1: 'Value 1',
    column2: 'Value 2',
    column3: 'Value 3',
    column4: 'Value 4',
    column5: 'Value 5',
    column6: 'Value 6',
    price: 10.99,
  },
  {
    id: 2,
    column1: 'Value 7',
    column2: 'Value 8',
    column3: 'Value 9',
    column4: 'Value 10',
    column5: 'Value 11',
    column6: 'Value 12',
    price: 5.99,
  },
  {
    id: 3,
    column1: 'Value 13',
    column2: 'Value 14',
    column3: 'Value 15',
    column4: 'Value 16',
    column5: 'Value 17',
    column6: 'Value 18',
    price: 7.99,
  },
  {
    id: 4,
    column1: 'Value 19',
    column2: 'Value 20',
    column3: 'Value 21',
    column4: 'Value 22',
    column5: 'Value 23',
    column6: 'Value 24',
    price: 12.99,
  },
  {
    id: 5,
    column1: 'Value 25',
    column2: 'Value 26',
    column3: 'Value 27',
    column4: 'Value 28',
    column5: 'Value 29',
    column6: 'Value 30',
    price: 9.99,
  },
];

const ArticlesList = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  const allIds = tableData.map((item) => item.id);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEdit = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <Header title="Stories" isBackButton={false}>
        {/* <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsEdit(false);
            setInitialFormValues({});
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton> */}
      </Header>
      <ArticlesListFilters />
      <TableComponent
        columns={columns}
        data={tableData}
        hasAction={true}
        hasCheckbox={true}
        // currentPage={page}
        // totalPages={totalPages}
        // onPageChange={(e, value) => setPage(value)}
        onEdit={handleEdit}
        // onDelete={(item) => {
        //   setDeleteItem(item.adh_id);
        //   setIsDeleteModalOpen(true);
        // }}
        isDelete={false}
        isPrice={true}
        onCheckboxChange={(e, item) =>
          toggleItem(e, item.id, selectedItems, setSelectedItems, allIds)
        }
        selectedItems={selectedItems}
      />
      <EditModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
    </>
  );
};

export default ArticlesList;
