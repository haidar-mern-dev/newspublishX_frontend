// eslint-disable-next-line import/order
import React, { useState } from 'react';
import { Box } from '@mui/material';
import { Grid, PenLine } from 'lucide-react';
import 'assets/scss/AdItem.scss';
import PropTypes from 'prop-types';
import { toggleItem } from '../../utils/tableUtils';
import TableComponent from '../common/TableComponent';
import * as UiComponents from '../ui';

const AdItemList = ({ adsData }) => {
  const [selectedItems, setSelectedItems] = useState([]);


  const transformedData = adsData?.map((item) => ({
    id: item.al_id,
    ad_id: String(item.ad_id || ''),
    link_id: String(item.link_id || ''),
    headline: String(item.a_headline || ''),
    publication: String(item.publication_name || ''),
    section: String(item.section_name || ''),
    category: item.category ? String(item.category.ac_name || '') : '-',
    agency: String(item.agency?.aa_name || '-'),
    client: String(item.client?.c_company_name || '-'),
    size: `${item.al_size_width || ''}x${item.al_size_height || ''} ${
      item.al_size_unit || ''
    }`,
    status: String(item.ad_status_name || ''),
    date_created: String(item.a_date_created || ''),
    image: item.file?.img_high_res_path || item.file?.img_low_res_path || null,
  }));

  const columnsArticle = [
    { label: 'Ad ID', key: 'ad_id', type: 'text' },
    { label: 'Link ID', key: 'link_id', type: 'text' },
    { label: 'Headline', key: 'headline', type: 'text' },
    { label: 'Publication', key: 'publication', type: 'text' },
    { label: 'Section', key: 'section', type: 'text' },
    { label: 'Category', key: 'category', type: 'text' },
    { label: 'Agency', key: 'agency', type: 'text' },
    { label: 'Client', key: 'client', type: 'text' },
    { label: 'Size', key: 'size', type: 'text' },
    { label: 'Status', key: 'status', type: 'text' },
    { label: 'Date Created', key: 'date_created', type: 'text' },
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

  return (
    <>
      <Box mb={6}>
        <TableComponent
          columns={columnsArticle}
          data={transformedData}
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

AdItemList.propTypes = {
  adsData: PropTypes.array.isRequired,
};

export default AdItemList;
