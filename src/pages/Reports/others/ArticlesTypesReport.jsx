import { Container } from '@mui/material';

import Header from 'components/common/Header';

import TableComponent from '../../../components/common/TableComponent';
import ArticlesTypesReportFilters from '../../../components/reports/ArticlesTypesReportFilters';
import { PATHS } from '../../../routes/routePaths';

const ArticlesTypesReport = () => {

  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Articles Types Report', to: '' },
  ];

  const secondaryColumns = [
    {
      label: 'Postponed',
      key: 'postponed',
      type: 'text',
    },
    {
      label: 'Breaking News',
      key: 'breaking_news',
      type: 'text',
    },
    {
      label: 'Main Article',
      key: 'main_article',
      type: 'text',
    },
    {
      label: '2452025',
      key: '2452025',
      type: 'text',
    },
    {
      label: 'New Check test',
      key: 'new_check_test',
      type: 'text',
    },
    {
      label: 'New Check',
      key: 'new_check',
      type: 'text',
    },
  ];

  const columnsArticle = [
    {
      label: 'Section',
      key: 'section',
      type: 'text',
    },
    {
      label: 'Author Name',
      key: 'author',
      type: 'text',
    },
    {
      label: 'Type',
      key: 'type',
      type: 'text',
    },
    {
      label: 'Story Type',
      key: 'story_type',
      type: 'customHtml',
      render: (value) => (
        <>
          {console.log('value', value)}
          <TableComponent
            columns={secondaryColumns}
            data={value?.story_type}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={false}
          />
        </>
      ),
    },
    {
      label: 'Issue Date',
      key: 'issue_date',
      type: 'text',
    },

    {
      label: 'Number of Words',
      key: 'number_of_words',
      type: 'text',
    },
    {
      label: 'Headline',
      key: 'headline',
      type: 'text',
    },
  ];

  const data = [
    {
      section: 'Section 1',
      author: 'Author 1',
      type: 'Type 1',
      story_type: [
        {
          postponed: 'Yes',
          breaking_news: 'No',
          main_article: 'Article 1',
          2452025: 'Value 1',
          new_check_test: 'Test 1',
          new_check: 'Check 1',
        },
        {
          postponed: 'No',
          breaking_news: 'Yes',
          main_article: 'Article 2',
          2452025: 'Value 2',
          new_check_test: 'Test 2',
          new_check: 'Check 2',
        },
      ],
      issue_date: 'Issue Date 1',
      number_of_words: 'Number of Words 1',
      headline: 'Headline 1',
    },
    {
      section: 'Section 2',
      author: 'Author 2',
      type: 'Type 2',
      story_type: [
        {
          postponed: 'Yes',
          breaking_news: 'No',
          main_article: 'Article 3',
          2452025: 'Value 3',
          new_check_test: 'Test 3',
          new_check: 'Check 3',
        },
        {
          postponed: 'No',
          breaking_news: 'Yes',
          main_article: 'Article 4',
          2452025: 'Value 4',
          new_check_test: 'Test 4',
          new_check: 'Check 4',
        },
      ],
      issue_date: 'Issue Date 2',
      number_of_words: 'Number of Words 2',
      headline: 'Headline 2',
    },
  ];

  return (
    <>
      <Header
        title="Articles Types Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      ></Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <ArticlesTypesReportFilters />

          <TableComponent
            columns={columnsArticle}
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

export default ArticlesTypesReport;
