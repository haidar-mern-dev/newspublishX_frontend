import { Container } from '@mui/material';
import { useEffect, useState } from 'react';

import Header from 'components/common/Header';

import TableComponent from '../../../components/common/TableComponent';
import AuthorsDetailedReportFilters from '../../../components/reports/AuthorsDetailedReportFilters';
import { PATHS } from '../../../routes/routePaths';

const AuthorsDetailedReport2 = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Authors Detailed Report 2', to: '' },
    ]);
  }, []); // Depend only on fetchData and editableFilters

  const columnsArticle = [
    {
      label: 'Author',
      key: 'author',
      type: 'text',
      render: (row) => row?.author || 'N/A',
    },
    {
      label: 'Section',
      key: 'section',
      type: 'text',
      render: (row) => row?.section || 'N/A',
    },
    {
      label: 'Subsection',
      key: 'subsection',
      type: 'text',
      render: (row) => row?.subsection || 'N/A',
    },
    {
      label: 'Cancelled',
      key: 'cancelled',
      type: 'text',
      render: (row) => row?.cancelled || 'N/A',
    },
    {
      label: 'For Publishing',
      key: 'for_publishing',
      type: 'text',
      render: (row) => row?.for_publishing || 'N/A',
    },
    {
      label: 'Placed on Page',
      key: 'placed_on_page',
      type: 'text',
      render: (row) => row?.placed_on_page || 'N/A',
    },
    {
      label: 'For Proofreading',
      key: 'for_proofreading',
      type: 'text',
      render: (row) => row?.for_proofreading || 'N/A',
    },
    {
      label: 'For Desk Editing',
      key: 'for_desk_editing',
      type: 'text',
      render: (row) => row?.for_desk_editing || 'N/A',
    },
    {
      label: 'For Web',
      key: 'for_web',
      type: 'text',
      render: (row) => row?.for_web || 'N/A',
    },
    {
      label: 'Published on Website',
      key: 'published_on_website',
      type: 'text',
      render: (row) => row?.published_on_website || 'N/A',
    },
    {
      label: 'For Translation',
      key: 'for_translation',
      type: 'text',
      render: (row) => row?.for_translation || 'N/A',
    },
    {
      label: 'For Head of Section',
      key: 'for_head_of_section',
      type: 'text',
      render: (row) => row?.for_head_of_section || 'N/A',
    },
    {
      label: 'For Editors',
      key: 'for_editors',
      type: 'text',
      render: (row) => row?.for_editors || 'N/A',
    },
    {
      label: 'Printed',
      key: 'printed',
      type: 'text',
      render: (row) => row?.printed || 'N/A',
    },
    {
      label: 'Postponed',
      key: 'postponed',
      type: 'text',
      render: (row) => row?.postponed || 'N/A',
    },
    {
      label: 'For Management Approval',
      key: 'for_management_approval',
      type: 'text',
      render: (row) => row?.for_management_approval || 'N/A',
    },
    {
      label: 'For Director Approval',
      key: 'for_director_approval',
      type: 'text',
      render: (row) => row?.for_director_approval || 'N/A',
    },

    {
      label: 'For Reporter',
      key: 'for_reporter',
      type: 'text',
      render: (row) => row?.for_reporter || 'N/A',
    },
    {
      label: 'For Printing',
      key: 'for_printing',
      type: 'text',
      render: (row) => row?.for_printing || 'N/A',
    },
    {
      label: 'For Web Management',
      key: 'for_web_management',
      type: 'text',
      render: (row) => row?.for_web_management || 'N/A',
    },
    {
      label: 'For Web Final',
      key: 'for_web_final',
      type: 'text',
      render: (row) => row?.for_web_final || 'N/A',
    },
    {
      label: 'for web-proofreading',
      key: 'for_web_proofreading',
      type: 'text',
      render: (row) => row?.for_web_proofreading || 'N/A',
    },
    {
      label: 'PAGE MANAGEMENT,IMAGES',
      key: 'page_management_images',
      type: 'text',
      render: (row) => row?.page_management_images || 'N/A',
    },
    {
      label: 'Total',
      key: 'total',
      type: 'text',
      render: (row) => row?.total || 'N/A',
    },
  ];

  const dummyData = [
    {
      author: 'John Doe',
      section: 'News',
      subsection: 'Politics',
      cancelled: 'No',
      for_publishing: 'Yes',
      placed_on_page: 'Page 1',
      for_proofreading: 'Yes',
      for_desk_editing: 'No',
      for_web: 'Yes',
      published_on_website: 'Yes',
      for_translation: 'No',
      for_head_of_section: 'Yes',
      for_editors: 'Yes',
      printed: 'Yes',
      postponed: 'No',
      for_management_approval: 'Yes',
      for_director_approval: 'Yes',
      for_reporter: 'Yes',
      for_printing: 'Yes',
      for_web_management: 'Yes',
      for_web_final: 'Yes',
      for_web_proofreading: 'Yes',
      page_management_images: 'Yes',
      total: '10',
    },
    {
      author: 'Jane Smith',
      section: 'Sports',
      subsection: 'Football',
      cancelled: 'Yes',
      for_publishing: 'No',
      placed_on_page: 'Page 2',
      for_proofreading: 'No',
      for_desk_editing: 'Yes',
      for_web: 'No',
      published_on_website: 'No',
      for_translation: 'Yes',
      for_head_of_section: 'No',
      for_editors: 'No',
      printed: 'No',
      postponed: 'Yes',
      for_management_approval: 'No',
      for_director_approval: 'No',
      for_reporter: 'No',
      for_printing: 'No',
      for_web_management: 'No',
      for_web_final: 'No',
      for_web_proofreading: 'No',
      page_management_images: 'No',
      total: '5',
    },
    {
      author: 'Bob Johnson',
      section: 'Business',
      subsection: 'Finance',
      cancelled: 'No',
      for_publishing: 'Yes',
      placed_on_page: 'Page 3',
      for_proofreading: 'Yes',
      for_desk_editing: 'No',
      for_web: 'Yes',
      published_on_website: 'Yes',
      for_translation: 'No',
      for_head_of_section: 'Yes',
      for_editors: 'Yes',
      printed: 'Yes',
      postponed: 'No',
      for_management_approval: 'Yes',
      for_director_approval: 'Yes',
      for_reporter: 'Yes',
      for_printing: 'Yes',
      for_web_management: 'Yes',
      for_web_final: 'Yes',
      for_web_proofreading: 'Yes',
      page_management_images: 'Yes',
      total: '15',
    },
    {
      author: 'Alice Brown',
      section: 'Entertainment',
      subsection: 'Movies',
      cancelled: 'Yes',
      for_publishing: 'No',
      placed_on_page: 'Page 4',
      for_proofreading: 'No',
      for_desk_editing: 'Yes',
      for_web: 'No',
      published_on_website: 'No',
      for_translation: 'Yes',
      for_head_of_section: 'No',
      for_editors: 'No',
      printed: 'No',
      postponed: 'Yes',
      for_management_approval: 'No',
      for_director_approval: 'No',
      for_reporter: 'No',
      for_printing: 'No',
      for_web_management: 'No',
      for_web_final: 'No',
      for_web_proofreading: 'No',
      page_management_images: 'No',
      total: '8',
    },
    {
      author: 'Mike Davis',
      section: 'Technology',
      subsection: 'Gadgets',
      cancelled: 'No',
      for_publishing: 'Yes',
      placed_on_page: 'Page 5',
      for_proofreading: 'Yes',
      for_desk_editing: 'No',
      for_web: 'Yes',
      published_on_website: 'Yes',
      for_translation: 'No',
      for_head_of_section: 'Yes',
      for_editors: 'Yes',
      printed: 'Yes',
      postponed: 'No',
      for_management_approval: 'Yes',
      for_director_approval: 'Yes',
      for_reporter: 'Yes',
      for_printing: 'Yes',
      for_web_management: 'Yes',
      for_web_final: 'Yes',
      for_web_proofreading: 'Yes',
      page_management_images: 'Yes',
      total: '20',
    },
  ];

  return (
    <>
      <Header
        title="Authors Detailed Report 2"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <AuthorsDetailedReportFilters />

          {/* <div className="">           */}
          <TableComponent
            columns={columnsArticle}
            data={dummyData}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={true}
          />

          {/* </div> */}
        </>
      </Container>
    </>
  );
};

export default AuthorsDetailedReport2;
