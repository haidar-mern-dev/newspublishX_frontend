export const STORY_EDITOR_URL = 'https://npx-front.newspublish.org/WebStoryEditor/index.html';

export const CHECKOUT_STATUS = {
  NOT_CHECKED_OUT: 'NOT_CHECKED_OUT',
  CHECKED_OUT_BY_ANOTHER_USER: 'CHECKED_OUT_BY_ANOTHER_USER',
  CHECKED_OUT_BY_CURRENT_USER: 'CHECKED_OUT_BY_CURRENT_USER',
};


export const STORIES_ACTION = {
  COMPOSE: "COMPOSE",
  EDIT: "EDIT_STORY",
}

export const ADDITIONAL_PUBLICATION_OPTIONS = [
  { value: 12345, label: 'Default Channel' },
  { value: 123456, label: 'All Publication' },
  { value: 1234567, label: 'Allowed Publication' },
];




// Valid criteria are: contains, starts_with, ends_with, greater_than, less_than, between, in, not_in, exact, OR, ASC, DESC, any_word, all_words, exact_word, exact_sentence, before, date_range, today"
export const ARTICLE_CONTENT_OPTIONS = [
  { label: 'Any Word', value: 'any_word' },
  { label: 'All Words', value: 'all_words' },
  { label: 'Exact Word', value: 'exact_word' },
  { label: 'Exact Sentence', value: 'exact_sentence' },
];

export const ARTICLE_CONTENT_FIELDS = [
  { label: 'Headline', key: 'headline' },
  { label: 'Content', key: 'content' },
  { label: 'Genre', key: 'genre' },
];


export const MARKER_COLORS = ['#FF9F45', '#4CAF50', '#2196F3', '#E91E63', '#9C27B0'];

export const AUTOSAVE_INTERVAL = 60000; // 60 seconds
export const SILENT_REFRESH_INTERVAL = 10000;


export const DUMMY_PAGE_PLAN_ACTIONS = [
  { label: 'Add Pages To Plan', value: 'add_pages_to_plan' },
  {
    label: 'Remove Pages From Plan',
    value: 'remove_pages_from_plan',
  },
  { label: 'Delete Single Page', value: 'delete_single_page' },
  { label: 'Move Pages', value: 'move_pages' },
  { label: 'Merge Pages', value: 'merge_pages' },
  { label: 'Swap Pages', value: 'swap_pages' },
  { label: 'Full Plan Logs', value: 'full_plan_logs' },
  { label: 'Export Page Plan', value: 'export_page_plan' },
  { label: 'Bulk Load Maquette', value: 'bulk_load_maquette' },
  { label: 'Load Maquette', value: 'load_maquette' },
  { label: 'Save As Maquette', value: 'save_as_maquette' },
  { label: 'Page Deadline', value: 'page_deadline' },
  { label: 'Sync To', value: 'sync_to' },
  // { label: 'Export Merged Pdf', value: 'export_merged_pdf' },
  {
    label: 'Reset Plan Document Size',
    value: 'reset_plan_document_size',
  },
];


