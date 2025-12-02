import { Box, Container, Typography } from '@mui/material';

import Header from 'components/common/Header';

import TableComponent from '../../../components/common/TableComponent';
import GeneralSectionsEfficiencyFilters from '../../../components/reports/GeneralSectionsEfficiencyFilters';
import { PATHS } from '../../../routes/routePaths';

const GeneralSectionsEfficiency = () => {
  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'General Sections Efficiency', to: '' },
  ];

  const columns = [
    {
      label: 'Section',
      key: 'section',
      type: 'text',
      render: (row) => row?.section || 'N/A',
    },
    {
      label: 'Cancelled',
      key: 'cancelled',
      type: 'text',
      render: (row) => row?.cancelled || 'N/A',
    },
    {
      label: 'For Desk Editing',
      key: 'for_desk_editing',
      type: 'text',
      render: (row) => row?.for_desk_editing || 'N/A',
    },
    {
      label: 'For Director Approval',
      key: 'for_director_approval',
      type: 'text',
      render: (row) => row?.for_director_approval || 'N/A',
    },
    {
      label: 'For Editors',
      key: 'for_editors',
      type: 'text',
      render: (row) => row?.for_editors || 'N/A',
    },
    {
      label: 'For Head of Section',
      key: 'for_head_of_section',
      type: 'text',
      render: (row) => row?.for_head_of_section || 'N/A',
    },
    {
      label: 'For Management Approval',
      key: 'for_management_approval',
      type: 'text',
      render: (row) => row?.for_management_approval || 'N/A',
    },
    {
      label: 'For Printing',
      key: 'for_printing',
      type: 'text',
      render: (row) => row?.for_printing || 'N/A',
    },
    {
      label: 'For Proofreading',
      key: 'for_proofreading',
      type: 'text',
      render: (row) => row?.for_proofreading || 'N/A',
    },
    {
      label: 'For Publishing',
      key: 'for_publishing',
      type: 'text',
      render: (row) => row?.for_publishing || 'N/A',
    },
    {
      label: 'For Reporter',
      key: 'for_reporter',
      type: 'text',
      render: (row) => row?.for_reporter || 'N/A',
    },
    {
      label: 'For Translation',
      key: 'for_translation',
      type: 'text',
      render: (row) => row?.for_translation || 'N/A',
    },
    {
      label: 'For Web',
      key: 'for_web',
      type: 'text',
      render: (row) => row?.for_web || 'N/A',
    },
    {
      label: 'For Web Final',
      key: 'for_web_final',
      type: 'text',
      render: (row) => row?.for_web_final || 'N/A',
    },
    {
      label: 'For Web Management',
      key: 'for_web_management',
      type: 'text',
      render: (row) => row?.for_web_management || 'N/A',
    },
    {
      label: 'For Web Proofreading',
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
      label: 'Placed on Page',
      key: 'placed_on_page',
      type: 'text',
      render: (row) => row?.placed_on_page || 'N/A',
    },
    {
      label: 'Postponed',
      key: 'postponed',
      type: 'text',
      render: (row) => row?.postponed || 'N/A',
    },
    {
      label: 'Printed',
      key: 'printed',
      type: 'text',
      render: (row) => row?.printed || 'N/A',
    },
    {
      label: 'Published on Website',
      key: 'published_on_website',
      type: 'text',
      render: (row) => row?.published_on_website || 'N/A',
    },
    {
      label: 'Total',
      key: 'total',
      type: 'text',
      render: (row) => row?.total || 'N/A',
    },
  ];

  const data = [
    {
      heading: 'Department A',
      rows: [
        {
          section: 'Politics',
          cancelled: '2',
          for_desk_editing: '3',
          for_director_approval: '1',
          for_editors: '4',
          for_head_of_section: '1',
          for_management_approval: '2',
          for_printing: '5',
          for_proofreading: '1',
          for_publishing: '3',
          for_reporter: '2',
          for_translation: '0',
          for_web: '6',
          for_web_final: '1',
          for_web_management: '0',
          for_web_proofreading: '2',
          page_management_images: '3',
          placed_on_page: '4',
          postponed: '1',
          printed: '3',
          published_on_website: '5',
          total: '44',
        },
        {
          section: 'International',
          cancelled: '1',
          for_desk_editing: '2',
          for_director_approval: '0',
          for_editors: '3',
          for_head_of_section: '2',
          for_management_approval: '1',
          for_printing: '2',
          for_proofreading: '2',
          for_publishing: '1',
          for_reporter: '3',
          for_translation: '1',
          for_web: '4',
          for_web_final: '0',
          for_web_management: '1',
          for_web_proofreading: '2',
          page_management_images: '2',
          placed_on_page: '2',
          postponed: '0',
          printed: '4',
          published_on_website: '3',
          total: '36',
        },
      ],
    },
    {
      heading: 'Department B',
      rows: [
        {
          section: 'Economy',
          cancelled: '0',
          for_desk_editing: '4',
          for_director_approval: '1',
          for_editors: '5',
          for_head_of_section: '2',
          for_management_approval: '1',
          for_printing: '3',
          for_proofreading: '2',
          for_publishing: '1',
          for_reporter: '3',
          for_translation: '2',
          for_web: '3',
          for_web_final: '2',
          for_web_management: '2',
          for_web_proofreading: '1',
          page_management_images: '2',
          placed_on_page: '3',
          postponed: '1',
          printed: '2',
          published_on_website: '2',
          total: '44',
        },
        {
          section: 'Business',
          cancelled: '1',
          for_desk_editing: '3',
          for_director_approval: '2',
          for_editors: '2',
          for_head_of_section: '1',
          for_management_approval: '2',
          for_printing: '4',
          for_proofreading: '3',
          for_publishing: '2',
          for_reporter: '2',
          for_translation: '0',
          for_web: '5',
          for_web_final: '1',
          for_web_management: '2',
          for_web_proofreading: '1',
          page_management_images: '3',
          placed_on_page: '2',
          postponed: '1',
          printed: '3',
          published_on_website: '4',
          total: '48',
        },
      ],
    },
    {
      heading: 'Department C',
      rows: [
        {
          section: 'Science',
          cancelled: '0',
          for_desk_editing: '2',
          for_director_approval: '1',
          for_editors: '2',
          for_head_of_section: '1',
          for_management_approval: '0',
          for_printing: '1',
          for_proofreading: '2',
          for_publishing: '0',
          for_reporter: '3',
          for_translation: '1',
          for_web: '4',
          for_web_final: '1',
          for_web_management: '0',
          for_web_proofreading: '1',
          page_management_images: '1',
          placed_on_page: '1',
          postponed: '0',
          printed: '1',
          published_on_website: '2',
          total: '24',
        },
        {
          section: 'Technology',
          cancelled: '1',
          for_desk_editing: '3',
          for_director_approval: '1',
          for_editors: '2',
          for_head_of_section: '1',
          for_management_approval: '1',
          for_printing: '3',
          for_proofreading: '2',
          for_publishing: '2',
          for_reporter: '2',
          for_translation: '2',
          for_web: '3',
          for_web_final: '2',
          for_web_management: '1',
          for_web_proofreading: '1',
          page_management_images: '2',
          placed_on_page: '2',
          postponed: '1',
          printed: '3',
          published_on_website: '3',
          total: '37',
        },
      ],
    },
  ];

  return (
    <>
      <Header
        title="General Sections Efficiency"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <GeneralSectionsEfficiencyFilters />

          {data.length > 0 &&
            data.map((data, index) => {
              return (
                <Box key={index} sx={{ mb: 4 }}>
                  <Typography variant="h6">{data?.heading}</Typography>
                  <TableComponent
                    key={index}
                    columns={columns}
                    data={data.rows}
                    hasAction={false}
                    hasCheckbox={false}
                    hasPagination={false}
                  />
                </Box>
              );
            })}
          {/* }
          } */}
          {/* <TableComponent
            columns={columns}
            data={[]}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={true}
          /> */}
        </>
      </Container>
    </>
  );
};

export default GeneralSectionsEfficiency;
