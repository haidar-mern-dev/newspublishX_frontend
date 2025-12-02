import { Box } from '@mui/material';

import 'assets/scss/Filters.scss';

import { PenLine, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';

import palette from '../../theme/palette';
import { toggleItem } from '../../utils/tableUtils';
import AdsFilters from '../ads/Filters';
import TableComponent from '../common/TableComponent';
import EditAdLinkModal from '../popups/PageEditions/EditAdLinkModal';
import * as UiComponents from '../ui';

const adsData = [
  {
    id: 1,
    ad: '73606',
    link: '74080',
    channel: 'Layoutprin',
    section: 'Features',
    agency: 'N/A',
    company: 'N/A',
    width: '17 cm',
    height: '17 cm',
    page: '2',
    price: '$0',
    category: 'N/A',
    status: 'For Publish',
    title: 'Ads test',
    file_name: '0',
    issue_date: '2024-01-01',
    actionStatus: 'Actions',
  },
  {
    id: 2,
    ad: '73606',
    link: '74080',
    channel: 'Layoutprin',
    section: 'Features',
    agency: 'N/A',
    company: 'N/A',
    width: '17 cm',
    height: '17 cm',
    page: '2',
    price: '$0',
    category: 'N/A',
    status: 'For Publish',
    title: 'Ads test',
    file_name: '0',
    issue_date: '2024-01-01',
    actionStatus: 'Actions',
  },
  {
    id: 3,
    ad: '73606',
    link: '74080',
    channel: 'Layoutprin',
    section: 'Features',
    agency: 'N/A',
    company: 'N/A',
    width: '17 cm',
    height: '17 cm',
    page: '2',
    price: '$0',
    category: 'N/A',
    status: 'For Publish',
    title: 'Ads test',
    file_name: '0',
    issue_date: '2024-01-01',
    actionStatus: 'Actions',
  },
  {
    id: 4,
    ad: '73606',
    link: '74080',
    channel: 'Layoutprin',
    section: 'Features',
    agency: 'N/A',
    company: 'N/A',
    width: '17 cm',
    height: '17 cm',
    page: '2',
    price: '$0',
    category: 'N/A',
    status: 'For Publish',
    title: 'Ads test',
    file_name: '0',
    issue_date: '2024-01-01',
    actionStatus: 'Actions',
  },
  {
    id: 5,
    ad: '73606',
    link: '74080',
    channel: 'Layoutprin',
    section: 'Features',
    agency: 'N/A',
    company: 'N/A',
    width: '17 cm',
    height: '17 cm',
    page: '2',
    price: '$0',
    category: 'N/A',
    status: 'For Publish',
    title: 'Ads test',
    file_name: '0',
    issue_date: '2024-01-01',
    actionStatus: 'Actions',
  },
];

const PageEditionTable = ({ setAdsVisible }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [editAdLinkModal, setEditAdLinkModal] = useState(false);
  const [adsDataArticle, setAdsDataArticle] = useState(adsData);

  const handleOpenEditModal = () => {
    setEditAdLinkModal(true);
  };

  const handleCloseEditModal = () => {
    setEditAdLinkModal(false);
  };

  const adsColumns = [
    { label: 'Ad', key: 'ad', type: 'string' },
    { label: 'Link', key: 'link', type: 'string' },
    { label: 'Channel', key: 'channel', type: 'string' },
    { label: 'Section', key: 'section', type: 'string' },
    { label: 'Agency', key: 'agency', type: 'string' },
    { label: 'Company', key: 'company', type: 'string' },
    { label: 'Width', key: 'width', type: 'string' },
    { label: 'Height', key: 'height', type: 'string' },
    { label: 'Page', key: 'page', type: 'string' },
    { label: 'Price', key: 'price', type: 'string' },
    { label: 'Category', key: 'category', type: 'string' },
    { label: 'Status', key: 'status', type: 'string' },
    { label: 'Title', key: 'title', type: 'string' },
    { label: 'File Name', key: 'file_name', type: 'string' },
    { label: 'Issue Date', key: 'issue_date', type: 'string' },
    {
      label: 'Actions',
      key: 'actionStatus',
      type: 'customHtml',
      render: (item) => (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <UiComponents.CustomIconButton
            size="medium"
            color="secondary"
            component="p"
            variant="text"
            onClick={handleOpenEditModal}
          >
            <UiComponents.CustomTooltip title="Edit">
              <PenLine size={16} />
            </UiComponents.CustomTooltip>
          </UiComponents.CustomIconButton>

          <UiComponents.CustomIconButton
            size="medium"
            color="secondary"
            component="p"
            variant="text"
          >
            <UiComponents.CustomTooltip title="Delete">
              <Trash2 size={16} color={palette.error[500]} />
            </UiComponents.CustomTooltip>
          </UiComponents.CustomIconButton>
        </Box>
      ),
    },
  ];

  const allIds = adsData.reduce((ids, item) => {
    ids.push(item.id);
    return ids;
  }, []);

  const handleCheckboxChange = (e, item) => {
    toggleItem(e, item.id, selectedItems, setSelectedItems, allIds);
  };

  return (
    <>
      <AdsFilters setAdsVisible={setAdsVisible} selectedItems={selectedItems} />
      <Box className="drawer-ads-scroll">
        <TableComponent
          columns={adsColumns}
          data={adsDataArticle}
          hasCheckbox={true}
          hasPagination={true}
          hasAction={false}
          onCheckboxChange={handleCheckboxChange}
          selectedItems={selectedItems}
          checkedIDtype="id"
        />

        <Box mt={4} display="flex" justifyContent="flex-end" gap={5}>
          <UiComponents.CustomButton
            variant="contained"
            size="large"
            color="primary"
          >
            Save
          </UiComponents.CustomButton>
        </Box>
      </Box>

      {editAdLinkModal && (
        <EditAdLinkModal
          open={editAdLinkModal}
          handleClose={handleCloseEditModal}
        />
      )}
    </>
  );
};

PageEditionTable.propTypes = {
  setAdsVisible: PropTypes.func.isRequired,
};

export default PageEditionTable;
