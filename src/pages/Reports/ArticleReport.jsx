import { Box, Container } from '@mui/material';
import { useEffect, useState } from 'react';

import Header from '../../components/common/Header';
import TableComponent from '../../components/common/TableComponent';
import ArticlesReportFilters from '../../components/reports/ArticlesReportFilters';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const ArticleReport = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Articles Report', to: '' },
    ]);
  }, []); // Depend only on fetchData and editableFilters

  const columnsArticle = [
    {
      label: 'Story ID',
      key: 'Story_ID',
      type: 'text',
    },
    {
      label: 'Story Date',
      key: 'Story_date',
      type: 'text',
    },
    {
      label: 'Story Status',
      key: 'story_status',
      type: 'text',
    },
    {
      label: 'Story Channel',
      key: 'story_channel',
      type: 'text',
    },
    {
      label: 'Story Section',
      key: 'story_section',
      type: 'text',
    },

    {
      label: 'Sub Section',
      key: 'sub_section',
      type: 'text',
    },
    {
      label: 'Delivered By',
      key: 'delivered_by',
      type: 'text',
    },
    {
      label: 'Published Time',
      key: 'published_time',
      type: 'text',
    },
    {
      label: 'Changed At',
      key: 'changed_at',
      type: 'text',
    },
    {
      label: 'Author Name',
      key: 'author_name',
      type: 'text',
    },
    {
      label: 'Created By',
      key: 'created_by',
      type: 'text',
    },
    {
      label: 'Story Byline',
      key: 'story_byline',
      type: 'text',
    },
    {
      label: 'Story Headline',
      key: 'story_headline',
      type: 'text',
    },
    {
      label: 'Words',
      key: 'words',
      type: 'text',
    },
    {
      label: 'Chars',
      key: 'chars',
      type: 'text',
    },
  ];

  const tableDataInitialArticle = [
    {
      id: 1,
      Story_ID: '316800',
      Story_date: '2025-01-09',
      story_status: 'For Publishing',
      action: 'Actions',
      story_channel: 'Layoutnews.com',
      story_section: 'Culture',
      sub_section: '-',
      delivered_by: '-',
      published_time: '-',
      changed_at: '-',
      author_name: 'mohammad atwi',
      created_by: 'walid Barakat',
      story_byline: '-',
      story_headline: 'Title',
      words: '56',
      chars: '56',
    },
    {
      id: 2,
      Story_ID: '316800',
      Story_date: '2025-01-09',
      story_status: 'For Publishing',
      action: 'Actions',
      story_channel: 'Layoutnews.com',
      story_section: 'Culture',
      sub_section: '-',
      delivered_by: '-',
      published_time: '-',
      changed_at: '-',
      author_name: 'mohammad atwi',
      created_by: 'walid Barakat',
      story_byline: '-',
      story_headline: 'Title',
      words: '56',
      chars: '56',
    },
    {
      id: 3,
      Story_ID: '316800',
      Story_date: '2025-01-09',
      story_status: 'For Publishing',
      action: 'Actions',
      story_channel: 'Layoutnews.com',
      story_section: 'Culture',
      sub_section: '-',
      delivered_by: '-',
      published_time: '-',
      changed_at: '-',
      author_name: 'mohammad atwi',
      created_by: 'walid Barakat',
      story_byline: '-',
      story_headline: 'Title',
      words: '56',
      chars: '56',
    },
    {
      id: 4,
      Story_ID: '316800',
      Story_date: '2025-01-09',
      story_status: 'For Publishing',
      action: 'Actions',
      story_channel: 'Layoutnews.com',
      story_section: 'Culture',
      sub_section: '-',
      delivered_by: '-',
      published_time: '-',
      changed_at: '-',
      author_name: 'mohammad atwi',
      created_by: 'walid Barakat',
      story_byline: '-',
      story_headline: 'Title',
      words: '56',
      chars: '56',
    },
    {
      id: 5,
      Story_ID: '316800',
      Story_date: '2025-01-09',
      story_status: 'For Publishing',
      action: 'Actions',
      story_channel: 'Layoutnews.com',
      story_section: 'Culture',
      sub_section: '-',
      delivered_by: '-',
      published_time: '-',
      changed_at: '-',
      author_name: 'mohammad atwi',
      created_by: 'walid Barakat',
      story_byline: '-',
      story_headline: 'Title',
      words: '56',
      chars: '56',
    },
  ];

  const [tableDataArticle, setTableDataArticle] = useState(
    tableDataInitialArticle
  );

  return (
    <>
      <Header
        title="Articles Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      >
        <Box
          sx={{
            width: '340px',
          }}
        >
          <UiComponents.CustomSearchBar />
        </Box>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <ArticlesReportFilters />

          <div className="">
            <TableComponent
              columns={columnsArticle}
              data={tableDataArticle}
              hasAction={false}
              hasCheckbox={false}
              hasPagination={true}
            />
          </div>
        </>
      </Container>
    </>
  );
};

export default ArticleReport;
