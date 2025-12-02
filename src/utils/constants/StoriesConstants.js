//NEWS FILTERS CONSTANTS

export const DATE_RANGE_OPTIONS = [
  { label: 'All Dates', value: 'all_dates' },
  { label: 'Before', value: 'before' },
  { label: 'Today', value: 'today' },
  { label: 'Date Range', value: 'date_range' },
];

export const DATE_SELECTION_OPTIONS = [
  { label: 'Minutes', value: 'minutes' },
  { label: 'Hours', value: 'hours' },
  { label: 'Days', value: 'days' },
  { label: 'Months', value: 'months' },
];

export const SORT_BY_OPTIONS = [
  { label: 'Date Created', value: 'date_created' },
  { label: 'Headline', value: 'headline' },
  { label: 'Title Relevance', value: 'title_relevance' },
  { label: 'Status', value: 'status' },
  { label: 'Priority', value: 'priority' },
  { label: 'Provider', value: 'provider' },
  { label: 'ID', value: 'id' },
];

export const SORT_ORDER_OPTIONS = [
  { label: 'Ascending', value: 'asc' },
  { label: 'Descending', value: 'desc' },
];

export const NEWS_PRIORITY_MAP = {
  5: 'highest',
  4: 'high',
  3: 'medium',
  2: 'low',
  1: 'lowest',
};

export const NEWS_PRIORITY_OPTIONS = [
  { label: 'Highest Priority', value: 'highest' },
  { label: 'High Priority', value: 'high' },
  { label: 'Normal Priority', value: 'medium' },
  { label: 'Low Priority', value: 'low' },
  { label: 'Lowest Priority', value: 'lowest' },
];

export const VIEW_TYPE_OPTIONS = [
  { label: 'Thumbnail View', value: 'thumbnail' },
  { label: 'List View', value: 'list' },
  { label: 'Detailed View', value: 'detailed' },
  { label: 'Detailed View with one column', value: 'detailed_one_column' },
];

export const CONDITION_TYPE_OPTIONS = [
  { label: 'Greater Than', value: 'greaterThan' },
  { label: 'Less Than', value: 'lessThan' },
  { label: 'In Between', value: 'inBetween' },
];

export const CRITERIA_MAPPING = {
  'between': 'inBetween',
  'greater_than': 'greaterThan',
  'less_than': 'lessThan'
};

export const NEWS_FILTERS_OPTIONS = [
  { value: 'news_date', label: 'Date' },
  { value: 'view_type', label: 'View Type' },
  { value: 'provider', label: 'Provider' },
  { value: 'article_content', label: 'Article Content' },
  { value: 'status', label: 'Status' },
  { value: 'priority', label: 'Priority' },
  { value: 'language', label: 'Language' },
  { value: 'filter_display', label: 'Filter Display' },
  { value: 'text_condition', label: 'Text Condition' },
  { value: 'words_count', label: 'Words Count' },
];

//STORIES FILTERS CONSTANTS


export const ARTICLE_SEARCH_OPTIONS = [
  { label: 'Exact Match', value: 'exact_word' },
  { label: 'Partial Match', value: 'any_word' },
  { label: 'And', value: 'all_words' },
];

export const ARTICLE_SEARCH_IN_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Subtitle', value: 'subtitle' },
  { label: 'Byline', value: 'byline' },
  { label: 'Body', value: 'body' },
];

export const CHECKIN_OPTIONS = [
  { label: 'Checked Out', value: 'checkout' },
  { label: 'Checked In', value: 'checkin' },
  { label: 'Postponed', value: 'postponed' },
];




export const ARTICLE_DATE_RANGE_OPTIONS = [
  { label: 'Custom', value: 'custom' },
  { label: 'All Dates', value: 'all' },
  { label: 'Today', value: 'today' },
  { label: 'Yesterday', value: 'yesterday' },
  { label: 'Tomorrow', value: 'tomorrow' },
  { label: 'One Day Old', value: 'one_day_old' },
  { label: 'Two Days Old', value: 'two_days_old' },
  { label: 'Three Days Old', value: 'three_days_old' },
  { label: 'Seven Days Old', value: 'seven_days_old' },
  { label: 'Last 7 days', value: 'last_7_days' },
  { label: 'Last 30 days', value: 'last_30_days' },
  { label: 'Last 90 days', value: 'last_90_days' },
  { label: 'Last 180 days', value: 'last_180_days' },
  { label: 'Today Onwards', value: 'today_onwards' },
  { label: 'Older Than Days', value: 'older_than_days' },
  { label: 'X Days Onwards', value: 'x_days_onwards' },
  { label: 'Tomorrow Onwards', value: 'tomorrow_onwards' },
  { label: 'Onward Excluding Tomorrow', value: 'onward_excluding_tomorrow' },
  { label: 'Today Backwards', value: 'today_backwards' },
  { label: 'Now Backwards', value: 'now_backwards' },
  { label: 'Now Onwards', value: 'now_onwards' },
  { label: 'Current Week', value: 'current_week' },
  { label: 'Current Month', value: 'current_month' },
];

export const AUTHOR_CREATOR_OPTIONS = [
  { value: -3, label: 'All Except Current User' },
  { value: -1, label: 'Current User' },
  { value: -2, label: 'No one' },
]

export const UPLOADED_BY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'current', label: 'Current User' },
  { value: 'owner', label: 'Owner' },
  { value: 'uploader', label: 'Uploader' },
];

export const STORIES_FILTERS_OPTIONS = [
  { value: 'date', label: 'Date' },
  { value: 'content', label: 'Article Content' },
  { value: 'publication_section', label: 'Publication Section' },
  { value: 'status', label: 'Article Status' },
  { value: 'article_author', label: 'Story Author' },
  { value: 'assigned_to', label: 'Assigned To' },
  { value: 'language', label: 'Language' },
  { value: 'story_flag', label: 'Story Flag' },
  { value: 'groups', label: 'Groups' },
  { value: 'checkin_checkout', label: 'Checkin/Checkout' },
  { value: 'page_numbers', label: 'Page Numbers' },
];

export const MEDIA_FILTERS_OPTIONS = [
  { value: 'date', label: 'Date' },
  { value: 'content', label: 'Media Content' },
  { value: 'publication_section', label: 'Publication Section' },
  { value: 'status', label: 'Media Status' },
  { value: 'owner_upload', label: 'Owner Upload' },
  { value: 'media_title', label: 'Media Title' },
  { value: 'caption', label: 'Caption' },
  { value: 'assigned_to', label: 'Assigned To' },
  { value: 'category', label: 'Category' },
];

export const DEFAULT_FILTERS_OPTIONS = [
  { value: 'date', label: 'Date' },
  { value: 'content', label: `Content` },
  { value: 'publication_section', label: 'Publication Section' },
  { value: 'status', label: ` Status` },
  { value: 'article_author', label: `Author` },
  { value: 'assigned_to', label: 'Assigned To' },
];

export const STORY_ELIGIBILITY_OPTIONS = {
  PUBLISH: "PUBLISH",
  UNPUBLISH: "UNPUBLISH",
  HIDDEN: "HIDDEN"
};

export const CONVERSION_OPTIONS = [
  { value: 'new', label: 'New Article' },
  { value: 'existing', label: 'Existing Article' },
];


export const COMPARISON_OPTIONS = [
  { label: 'Similar Titles', value: 'title' },
  { label: 'Similar Stories', value: 'last_month' },
  { label: 'Similar Stories last 30 days', value: 'last_month' },
];

export const fieldMappings = {
  'article_author': ['art_author', 'art_role', 'art_creator'],
  'article_author-Roles': ['art_role'],
  'article_author-Creator': ['art_creator'],
  'date': ['text_date_search_type', 'date_from', 'date_to', 'date_before'],
  'news_date': ['news_date_search_type', 'news_date_from', 'news_date_to', 'news_date_before'],
  'status': ['art_status', 'news_status', 'img_status'],
  'publication_section': ['art_publication', 'art_section'],
  'publication_section-sec': ['art_section'],
  'content': ['art_content', 'art_content_search_type', 'art_content_search_in'],
  'content-include': ['art_content', 'art_content_search_type', 'art_content_search_in'],
  'content-exclude': ['art_content_exclude', 'art_content_exclude_search_type'],
  'article_content': ['art_headline', 'art_content', 'art_genre'],
  'article_content-include': ['art_headline', 'art_content', 'art_genre'],
  'article_content-exclude': ['art_headline_exclude', 'art_content_exclude', 'art_genre_exclude'],
  'media_title': ['img_headline', 'img_media_code'],
  'media_title_title': ['img_headline', 'img_media_code'],
  'assigned_to': ['art_assigned_to'],
  'language': ['art_language'],
  'story_flag': ['art_flag'],
  'groups': ['art_groups_include', 'art_groups_exclude'],
  'groups-include': ['art_groups_include'],
  'groups-exclude': ['art_groups_exclude'],
  'checkin_checkout': ['checkin', 'checkout_role'],
  'checkout_checkin_postponed_role': ['checkin', 'checkout_role'],
  'page_numbers': ['target_page'],
  'owner_upload': ['art_owner_upload'],
  'caption': ['img_caption', 'img_desc'],
  'category': ['art_category'],
  'view_type': ['news_view_type'],
  'provider': ['news_provider'],
  'priority': ['news_priority'],
  'filter_display': ['total_number_of_records', 'text_news_display'],
  'text_condition': ['text_condition'],
  'words_count': ['words_count'],
  'color_identifier': ['color_identifier']
};


export const DeleteProperties = (chipType, category) => {
  const fieldMappings = {
    'content-include': category === 'stories'
      ? ["content", "excontent", "art_body_search"]
      : category === 'media'
        ? ["image_content", "img_content_search", "img_content_search_nor", "image_content_nor"]
        : ["content", "excontent", "art_body_search", "image_content", "img_content_search", "img_content_search_nor", "image_content_nor"],
    'content-exclude': category === 'stories'
      ? ["content", "excontent", "art_body_search"]
      : category === 'media'
        ? ["image_content", "img_content_search", "img_content_search_nor", "image_content_nor"]
        : ["content", "excontent", "art_body_search", "image_content", "img_content_search", "img_content_search_normal", "image_content_normal"],
    'language': category === 'news' ? ["language"] : ["art_lan"],
    'publication_section': category === 'stories'
      ? ["art_publication", "art_assigned_to"]
      : category === 'media'
        ? ["img_publication", "img_section"]
        : ["art_publication", "art_assigned_to", "img_publication", "img_section"],
    'publication_section-sec': category === 'stories'
      ? ["art_section"]
      : category === 'media'
        ? ["img_section"]
        : ["art_section", "img_section"],
    'status': category === 'stories'
      ? ["art_status"]
      : category === 'media'
        ? ["img_status"]
        : category === 'news'
          ? ["news_status"]
          : ["art_status", "img_status"],
    'assigned_to': category === 'stories'
      ? ['art_assigned_to']
      : category === 'media'
        ? ['img_assign_to']
        : ['art_assigned_to', 'img_assign_to'],
    'article_author': ["article_author", "author_roles ", "article_creator"],
    'article_author-Roles': ["article_author", "author_roles ", "article_creator"],
    'article_author-Creator': ["article_author", "author_roles ", "article_creator"],
    'story_flag': ['flag'],
    'groups-include': ["user_groups_excluded", "user_groups"],
    'groups-exclude': ["user_groups_excluded", "user_groups"],
    'checkout_checkin_postponed_role': ['checkout', 'checkin', 'postponed'],
    'page_numbers': ['target_page'],
    'date': category === 'media' ? ["text_date_search_type"] : ["all_dates", "text_date_search_type"],
    "owner_upload": ["img_owner", "img_uploaded_by"],
    "media_title": ["img_code", "img_title"],
    'caption': ["img_caption", "img_desc"],
    'category': ["img_category"],
    'view_type': ["view_type"],
    'provider': ['provider'],
    'priority': ['priority'],
    'filter_display': ["total_number_of_records", "text_news_display", "sort_by"],
    'text_condition': ["text_condition"],
    'words_count': ["word_count"],
    'color_identifier': ["color_identifier"],
    'article_content-include': ["headline", "content", "genre"],
    'article_content-exclude': ["exheadline", "excontent", "exgenre"],
    "news_date": ["issue_date"],
  };
  return fieldMappings[chipType] || [];
};

export const DeletePropertiesV2 = (chipType, category) => {
  const fieldMappings = {
    'content-include': category === 'stories'
      ? ["content", "excontent", "art_body_search"]
      : category === 'media'
        ? ["image_content", "img_content_search", "img_content_search_nor", "image_content_nor"]
        : ["content", "excontent", "art_body_search", "image_content", "img_content_search", "img_content_search_nor", "image_content_nor"],
    'content-exclude': category === 'stories'
      ? ["content", "excontent", "art_body_search"]
      : category === 'media'
        ? ["image_content", "img_content_search", "img_content_search_nor", "image_content_nor"]
        : ["content", "excontent", "art_body_search", "image_content", "img_content_search", "img_content_search_normal", "image_content_normal"],
    'language': category === 'news' ? ["language"] : ["art_lan"],
    'publication_section': category === 'stories'
      ? ["art_publication", "art_assigned_to"]
      : category === 'media'
        ? ["img_publication", "img_section"]
        : ["art_publication", "art_assigned_to", "img_publication", "img_section"],
    'publication_section-sec': category === 'stories'
      ? ["art_section"]
      : category === 'media'
        ? ["img_section"]
        : ["art_section", "img_section"],
    'status': category === 'stories'
      ? ["art_status"]
      : category === 'media'
        ? ["img_status"]
        : category === 'news'
          ? ["news_status"]
          : ["art_status", "img_status"],
    'assigned_to': category === 'stories'
      ? ['art_assigned_to']
      : category === 'media'
        ? ['img_assign_to']
        : ['art_assigned_to', 'img_assign_to'],
    'article_author': ["article_author", "author_roles ", "article_creator"],
    'article_author-Roles': ["article_author", "author_roles ", "article_creator"],
    'article_author-Creator': ["article_author", "author_roles ", "article_creator"],
    'story_flag': ['flag'],
    'groups-include': ["user_groups_excluded", "user_groups"],
    'groups-exclude': ["user_groups_excluded", "user_groups"],
    'checkout_checkin_postponed_role': ['checkout', 'checkin', 'postponed'],
    'page_numbers': ['target_page'],
    'date': ["all_dates", "text_date_search_type"],
    "owner_upload": ["img_owner", "img_uploaded_by"],
    "media_title": ["img_code", "img_title"],
    'caption': ["img_caption", "img_desc"],
    'category': ["img_category"],
    'view_type': ["view_type"],
    'provider': ['provider'],
    'priority': ['priority'],
    'filter_display': ["total_number_of_records", "text_news_display", "sort_by"],
    'text_condition': ["text_condition"],
    'words_count': ["word_count"],
    'color_identifier': ["color_identifier"],
    'article_content-include': ["headline", "content", "genre"],
    'article_content-exclude': ["exheadline", "excontent", "exgenre"],
    "news_date": category === 'news'
      ? ["issue_date"]
      : ["issue_date"],
  };
  return fieldMappings[chipType] || [];
};

export const getRelatedChipTypes = (chipType) => {
  const componentMappings = {
    // ArticleSelection component - content include/exclude
    'content-include': ['content-include', 'content-exclude'],
    'content-exclude': ['content-include', 'content-exclude'],

    'publication_section': ['publication_section', 'publication_section-sec'],
    'publication_section-sec': ['publication_section-sec'],

    // AuthorSelection component - author, roles, creator
    'article_author': ['article_author', 'article_author-Roles', 'article_author-Creator'],
    'article_author-Roles': ['article_author', 'article_author-Roles', 'article_author-Creator'],
    'article_author-Creator': ['article_author', 'article_author-Roles', 'article_author-Creator'],

    // GroupsSelection component - groups include/exclude
    'groups-include': ['groups-include', 'groups-exclude'],
    'groups-exclude': ['groups-include', 'groups-exclude'],

    // ArticleContentSelection component - article content include/exclude
    'article_content-include': ['article_content-include', 'article_content-exclude'],
    'article_content-exclude': ['article_content-include', 'article_content-exclude'],
  };

  return componentMappings[chipType] || [chipType];
};


export const NEWS_SEARCH_IN_OPTIONS = [
  { value: 'any_word', label: 'Any Word' },
  { value: 'all_words', label: 'All Words' },
  { value: 'exact_word', label: 'Exact Word' },
  { value: 'exact_all_words', label: 'Exact All Words' },
  { value: 'exact_sentence', label: 'Exact Sentence' },
  { value: 'by_id', label: 'By ID' },
];