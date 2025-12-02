import { Container } from '@mui/material';
import { useEffect, useState } from 'react';

import Header from 'components/common/Header';

import TableComponent from '../../../components/common/TableComponent';
import AdsGeneralSalesReportFilters from '../../../components/reports/AdsGeneralSalesReportFilters';
import { PATHS } from '../../../routes/routePaths';

const AdsGeneralSalesReport = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Ads General Sales Report', to: '' },
    ]);
  }, []);

  const columns = [
    {
      label: 'Sales Person',
      key: 'sales_person',
      type: 'text',
      render: (row) => row?.sales_person || 'N/A',
    },
    {
      label: 'Number of Ads',
      key: 'number_of_ads',
      type: 'text',
      render: (row) => row?.number_of_ads || 'N/A',
    },
    {
      label: 'Amount Before Discount',
      key: 'amount_before_discount',
      type: 'text',
      render: (row) => row?.amount_before_discount || 'N/A',
    },
    {
      label: 'Amount',
      key: 'amount',
      type: 'text',
      render: (row) => row?.amount || 'N/A',
    },
  ];

  const data = [
    {
      sales_person: 'John Doe',
      number_of_ads: 5,
      amount_before_discount: 100.0,
      amount: 90.0,
    },
    {
      sales_person: 'Jane Smith',
      number_of_ads: 3,
      amount_before_discount: 50.0,
      amount: 45.0,
    },
    {
      sales_person: 'Bob Johnson',
      number_of_ads: 2,
      amount_before_discount: 20.0,
      amount: 18.0,
    },
    {
      sales_person: 'Alice Brown',
      number_of_ads: 1,
      amount_before_discount: 10.0,
      amount: 9.0,
    },
    {
      sales_person: null,
      number_of_ads: 0,
      amount_before_discount: 0.0,
      amount: 0.0,
    },
  ];

  return (
    <>
      <Header
        title="Ads General Sales Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <AdsGeneralSalesReportFilters />
          <TableComponent
            columns={columns}
            data={data}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={true}
          />
        </>
      </Container>
    </>
  );
};

export default AdsGeneralSalesReport;
