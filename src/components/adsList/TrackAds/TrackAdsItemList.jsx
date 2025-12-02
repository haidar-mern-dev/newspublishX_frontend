import { Box } from '@mui/material';
import { PenLine } from 'lucide-react';
import React, { useState } from 'react';
import 'assets/scss/AdItem.scss';
import { toggleItem } from '../../../utils/tableUtils';
import TableComponent from '../../common/TableComponent';
import * as UiComponents from '../../ui';

const TrackAdsItemList = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [page, setPage] = React.useState([]);
  const pageOptions = [
    {
      value: '1',
      label: '1',
    },
    {
      value: '2',
      label: '2',
    },
  ];

  const columnsArticle = [
    { label: 'Ad', key: 'ad', type: 'text' },
    { label: 'Link', key: 'link', type: 'text' },
    { label: 'Channel', key: 'channel', type: 'text' },
    { label: 'Section', key: 'section', type: 'text' },
    { label: 'Agency', key: 'agency', type: 'text' },
    { label: 'Company', key: 'company', type: 'text' },
    { label: 'Width', key: 'width', type: 'text' },
    { label: 'Height', key: 'height', type: 'text' },
    {
      label: 'Page',
      key: 'page',
      type: 'text',
      render: (item) => (
        <Box>
          <UiComponents.CustomSelect
            size="small"
            value={page}
            onChange={(event) => setPage(event.target.value)}
            options={pageOptions}
            fullWidth
          />
        </Box>
      ),
    },
    { label: 'Price', key: 'price', type: 'text' },
    { label: 'Category', key: 'category', type: 'text' },
    { label: 'Status', key: 'status', type: 'text' },
    { label: 'Headline', key: 'headline', type: 'text' },
    { label: 'File Name', key: 'fileName', type: 'text' },
    { label: 'Issue Date', key: 'issueDate', type: 'text' },
    {
      label: 'Actions',
      key: 'actionStatus',
      type: 'customHtml',
      render: (item) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <UiComponents.CustomIconButton
            size="medium"
            color="secondary"
            component="p"
            variant="text"
          >
            <UiComponents.CustomTooltip title="Edit">
              <PenLine size={16} />
            </UiComponents.CustomTooltip>
          </UiComponents.CustomIconButton>
        </Box>
      ),
    },
  ];

  const tableDataInitialArticle = [
    {
      ad: '73606',
      link: '74083',
      channel: 'Layoutprint',
      section: 'Economics',
      agency: 'SAJEEB',
      company: 'SAJEEB',
      width: '29 cm',
      height: '53 cm',
      page: 'Page',
      price: '0 $',
      category: 'Services',
      status: 'Services',
      headline: 'Pespi',
      fileName: '73609.jpeg',
      issueDate: '2024-08-01',
      actionStatus: 'Actions',
    },
    {
      ad: '73606',
      link: '74083',
      channel: 'Layoutprint',
      section: 'Economics',
      agency: 'SAJEEB',
      company: 'SAJEEB',
      width: '29 cm',
      height: '53 cm',
      page: 'Page',
      price: '0 $',
      category: 'Services',
      status: 'Services',
      headline: 'Pespi',
      fileName: '73609.jpeg',
      issueDate: '2024-08-01',
      actionStatus: 'Actions',
    },
  ];

  const [tableDataArticle, setTableDataArticle] = useState(
    tableDataInitialArticle
  );

  return (
    <>
      <Box mb={6}>
        <TableComponent
          columns={columnsArticle}
          data={tableDataArticle}
          hasAction={false}
          hasCheckbox={true}
          hasPagination={true}
          onCheckboxChange={(e, item) =>
            toggleItem(e, item.id, selectedItems, setSelectedItems)
          }
          selectedItems={selectedItems}
        />
      </Box>
    </>
  );
};

export default TrackAdsItemList;
