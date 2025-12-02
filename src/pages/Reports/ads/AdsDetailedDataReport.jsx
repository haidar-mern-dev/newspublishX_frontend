import { Container } from '@mui/material';

import Header from 'components/common/Header';

import TableComponent from '../../../components/common/TableComponent';
import AdsDetailedReportFilters from '../../../components/reports/AdsDetailedReportFilters';
import { PATHS } from '../../../routes/routePaths';

const AdsDetailedDataReport = () => {
  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Ads Detailed Data Report', to: '' },
  ];

  const columns = [
    {
      label: 'Channel',
      key: 'channel',
      type: 'text',
      render: (row) => row?.channel || 'N/A',
    },
    {
      label: 'Issue Date',
      key: 'issue_date',
      type: 'text',
      render: (row) => row?.issue_date || 'N/A',
    },
    {
      label: 'Section',
      key: 'section',
      type: 'text',
      render: (row) => row?.section || 'N/A',
    },
    {
      label: 'Page',
      key: 'page',
      type: 'text',
      render: (row) => row?.page || 'N/A',
    },
    {
      label: 'Status',
      key: 'status',
      type: 'text',
      render: (row) => row?.status || 'N/A',
    },
    {
      label: 'Headline',
      key: 'headline',
      type: 'text',
      render: (row) => row?.headline || 'N/A',
    },
    {
      label: 'Ad Size',
      key: 'ad_size',
      type: 'text',
      render: (row) => row?.ad_size || 'N/A',
    },
    {
      label: 'For Printing',
      key: 'for_printing',
      type: 'text',
      render: (row) => row?.for_printing || 'N/A',
    },
    {
      label: 'Ad Page',
      key: 'ad_page',
      type: 'text',
      render: (row) => row?.ad_page || 'N/A',
    },
    {
      label: 'Ad Number',
      key: 'ad_number',
      type: 'text',
      render: (row) => row?.ad_number || 'N/A',
    },
    {
      label: 'Color',
      key: 'color',
      type: 'text',
      render: (row) => row?.color || 'N/A',
    },
    {
      label: 'Agency',
      key: 'agency',
      type: 'text',
      render: (row) => row?.agency || 'N/A',
    },
    {
      label: 'Reservation Time',
      key: 'reservation_time',
      type: 'text',
      render: (row) => row?.reservation_time || 'N/A',
    },
    {
      label: 'Reserved By',
      key: 'reserved_by',
      type: 'text',
      render: (row) => row?.reserved_by || 'N/A',
    },
    {
      label: 'Upload Time',
      key: 'upload_time',
      type: 'text',
      render: (row) => row?.upload_time || 'N/A',
    },
    {
      label: 'Uploaded By',
      key: 'uploaded_by',
      type: 'text',
      render: (row) => row?.uploaded_by || 'N/A',
    },
    {
      label: 'Download Time',
      key: 'download_time',
      type: 'text',
      render: (row) => row?.download_time || 'N/A',
    },
    {
      label: 'Downloaded By',
      key: 'downloaded_by',
      type: 'text',
      render: (row) => row?.downloaded_by || 'N/A',
    },
    {
      label: 'Difference Time',
      key: 'difference_time',
      type: 'text',
      render: (row) => row?.difference_time || 'N/A',
    },
    {
      label: 'Description',
      key: 'description',
      type: 'text',
      render: (row) => row?.description || 'N/A',
    },
    {
      label: 'Price',
      key: 'price',
      type: 'text',
      render: (row) => row?.price || 'N/A',
    },
  ];

  const data = [
    {
      channel: 'Channel 1',
      issue_date: '2022-01-01',
      section: 'Section A',
      page: 'Page 1',
      status: 'Active',
      headline: 'Headline 1',
      ad_size: 'Full Page',
      for_printing: 'Yes',
      ad_page: 'Page 2',
      ad_number: 'AD-001',
      color: 'Color',
      agency: 'Agency 1',
      reservation_time: '2022-01-01 10:00',
      reserved_by: 'John Doe',
      upload_time: '2022-01-01 11:00',
      uploaded_by: 'Jane Doe',
      download_time: '2022-01-01 12:00',
      downloaded_by: 'John Doe',
      difference_time: '1 hour',
      description: 'This is a sample ad',
      price: '$1000',
    },
    {
      channel: 'Channel 2',
      issue_date: '2022-01-02',
      section: 'Section B',
      page: 'Page 3',
      status: 'Inactive',
      headline: 'Headline 2',
      ad_size: 'Half Page',
      for_printing: 'No',
      ad_page: 'Page 4',
      ad_number: 'AD-002',
      color: 'Black and White',
      agency: 'Agency 2',
      reservation_time: '2022-01-02 10:00',
      reserved_by: 'Jane Doe',
      upload_time: '2022-01-02 11:00',
      uploaded_by: 'John Doe',
      download_time: '2022-01-02 12:00',
      downloaded_by: 'Jane Doe',
      difference_time: '2 hours',
      description: 'This is another sample ad',
      price: '$500',
    },
    {
      channel: 'Channel 3',
      issue_date: '2022-01-03',
      section: 'Section C',
      page: 'Page 5',
      status: 'Pending',
      headline: 'Headline 3',
      ad_size: 'Quarter Page',
      for_printing: 'Yes',
      ad_page: 'Page 6',
      ad_number: 'AD-003',
      color: 'Color',
      agency: 'Agency 3',
      reservation_time: '2022-01-03 10:00',
      reserved_by: 'John Smith',
      upload_time: '2022-01-03 11:00',
      uploaded_by: 'Jane Smith',
      download_time: '2022-01-03 12:00',
      downloaded_by: 'John Smith',
      difference_time: '3 hours',
      description: 'This is a third sample ad',
      price: '$750',
    },
    {
      channel: 'Channel 4',
      issue_date: '2022-01-04',
      section: 'Section D',
      page: 'Page 7',
      status: 'Active',
      headline: 'Headline 4',
      ad_size: 'Full Page',
      for_printing: 'No',
      ad_page: 'Page 8',
      ad_number: 'AD-004',
      color: 'Black and White',
      agency: 'Agency 4',
      reservation_time: '2022-01-04 10:00',
      reserved_by: 'Jane Johnson',
      upload_time: '2022-01-04 11:00',
      uploaded_by: 'John Johnson',
      download_time: '2022-01-04 12:00',
      downloaded_by: 'Jane Johnson',
      difference_time: '4 hours',
      description: 'This is a fourth sample ad',
      price: '$1200',
    },
    {
      channel: 'Channel 5',
      issue_date: '2022-01-05',
      section: 'Section E',
      page: 'Page 9',
      status: 'Inactive',
      headline: 'Headline 5',
      ad_size: 'Half Page',
      for_printing: 'Yes',
      ad_page: 'Page 10',
      ad_number: 'AD-005',
      color: 'Color',
      agency: 'Agency 5',
      reservation_time: '2022-01-05 10:00',
      reserved_by: 'John Williams',
      upload_time: '2022-01-05 11:00',
      uploaded_by: 'Jane Williams',
      download_time: '2022-01-05 12:00',
      downloaded_by: 'John Williams',
      difference_time: '5 hours',
      description: 'This is a fifth sample ad',
      price: '$900',
    },
  ];

  return (
    <>
      <Header
        title="Ads Detailed Data Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <AdsDetailedReportFilters />
          <TableComponent
            columns={columns}
            data={data}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={false}
          />
        </>
      </Container>
    </>
  );
};

export default AdsDetailedDataReport;
