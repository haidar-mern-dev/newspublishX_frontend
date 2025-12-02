// User interface preferences for different device types
export const productionView = [
  { value: 'list_view', label: 'List View' },
  { value: 'grid_view', label: 'Grid view' }
]

// Default view options for the main application page
export const mainPageDefaultView = [
  { value: 'thumbnail_view', label: 'Thumbnail View' },
  { value: 'list_view', label: 'List View' },
  { value: 'detailed_view', label: 'Detailed View' },
  { value: 'layout_view', label: 'Layout View' }
]

export const ipadDefaultPage = [
  { value: 'page_manager', label: 'Page Manager' },
  { value: 'activities', label: 'Activities' },
  { value: 'news', label: 'News' },
  { value: 'new_article', label: 'New Article' },
  { value: 'search', label: 'Search' }
]

export const trackAdsDefaultView = [
  { value: 'thumbnail_view', label: 'Thumbnail View' },
  { value: 'detailed_view', label: 'Detailed View' }
]

export const userDefaultSearchCriteria = [
  { value: 'exact', label: 'Exact' },
  { value: 'or', label: 'Or' },
  { value: 'and', label: 'And' }
]

export const defaultArticleTypeSearch = [
  { value: 'all', label: 'All' },
  { value: 'title', label: 'Title' },
  { value: 'subtitle', label: 'Subtitle' },
  { value: 'byline', label: 'Byline' },
  { value: 'body', label: 'Body' }
]

export const userShortcuts = [
  { value: 'mac', label: 'Mac' },
  { value: 'windows', label: 'Windows' }
]

export const defaultArticlePage = [
  { value: 'new_article', label: 'New Article' },
  { value: 'new_cms_article', label: 'New CMS Article' },
  { value: 'new_sms', label: 'New SMS' },
  { value: 'new_twitter', label: 'New Twitter' }
]

export const pwSort = [
  { value: 'A_LASTEDITED', label: 'Last Edited' },
  { value: 'A_NAME', label: 'Name' },
  { value: 'A_TARGETPAGE', label: 'Target Page' },
  { value: 'SEC_ID', label: 'Section' },
]
// new_window, new_tab
export const manageArticlePage = [
  { value: 'new_window', label: 'New Window' },
  { value: 'new_tab', label: 'New Tab' }
]

// paperless_page  same as above

export const defaultNewsSearchCriteria = [
  { value: 'any_word', label: 'Any Word' },
  { value: 'all_words', label: 'All Words' },
  { value: 'exact_word', label: 'Exact Word' },
  { value: 'exact_all_words', label: 'Exact All Words' },
  { value: 'exact_sentence', label: 'Exact Sentence' },
  { value: 'by_id', label: 'By ID' }
]

export const titleFontFamily = [
  { value: 'arial', label: 'Arial' },
  { value: 'comic_sans_ms', label: 'Comic Sans MS' },
  { value: 'courier_new', label: 'Courier New' },
  { value: 'tahoma', label: 'Tahoma' },
  { value: 'times_new_roman', label: 'Times New Roman' },
  { value: 'verdana', label: 'Verdana' },
]

// font_family same as above
export const userExpandBodyStyle = [
  { value: 'original', label: 'Original' },
  { value: 'full_screen', label: 'Full Screen' },
]

export const mobileDefaultPage = [
  { value: 'page_manager', label: 'Page Manager' },
  { value: 'new_article', label: 'New Article' },
]

export const titleFontFamilyCriteria = [
  { value: 8, label: '8' },
  { value: 9, label: '9' },
  { value: 10, label: '10' },
  { value: 11, label: '11' },
  { value: 12, label: '12' },
  { value: 14, label: '14' },
  { value: 16, label: '16' },
  { value: 18, label: '18' },
  { value: 20, label: '20' },
  { value: 22, label: '22' },
  { value: 24, label: '24' },
  { value: 26, label: '26' },
  { value: 28, label: '28' },
  { value: 30, label: '30' },
]

export const userFreeDrawingDefaultPenSize = [
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4' },
  { value: 5, label: '5' },
  { value: 6, label: '6' },
  { value: 7, label: '7' },
]

// Static options based on documentation
export const staticOptions = {
  productionView: [
    { value: 'grid_view', label: 'Grid View' },
    { value: 'list_view', label: 'List View' },
  ],
  mainPageDefaultView: [
    { value: 'thumbnail_view', label: 'Thumbnail View' },
    { value: 'list_view', label: 'List View' },
    { value: 'detailed_view', label: 'Detailed View' },
    { value: 'layout_view', label: 'Layout View' },
  ],
  ipadDefaultPage: [
    { value: 'page_manager', label: 'Page Manager' },
    { value: 'activities', label: 'Activities' },
    { value: 'news', label: 'News' },
    { value: 'new_article', label: 'New Article' },
    { value: 'search', label: 'Search' },
  ],
  trackAdsDefaultView: [
    { value: 'thumbnail_view', label: 'Thumbnail View' },
    { value: 'detailed_view', label: 'Detailed View' },
  ],
  userDefaultSearchCriteria: [
    { value: 'exact', label: 'Exact' },
    { value: 'or', label: 'OR' },
    { value: 'and', label: 'AND' },
  ],
  defaultArticleTypeSearch: [
    { value: 'all', label: 'All' },
    { value: 'title', label: 'Title' },
    { value: 'subtitle', label: 'Subtitle' },
    { value: 'byline,body', label: 'Byline, Body' },
  ],
  userShortcuts: [
    { value: 'mac', label: 'Mac' },
    { value: 'windows', label: 'Windows' },
  ],
  defaultArticlePage: [
    { value: 'new_article', label: 'New Article' },
    { value: 'new_cms_article', label: 'New CMS Article' },
    { value: 'new_sms,new_twitter', label: 'New SMS, New Twitter' },
  ],
  pwSort: [
    { value: 'A_LASTEDITED', label: 'Last Edited' },
    { value: 'A_NAME', label: 'Name' },
    { value: 'A_TARGETPAGE', label: 'Target Page' },
    { value: 'SEC_ID', label: 'Section ID' },
  ],
  manageArticlePage: [
    { value: 'new_window', label: 'New Window' },
    { value: 'new_tab', label: 'New Tab' },
  ],
  paperlessPage: [
    { value: 'new_window', label: 'New Window' },
    { value: 'new_tab', label: 'New Tab' },
  ],
  defaultNewsSearchCriteria: [
    { value: 'any_word', label: 'Any Word' },
    { value: 'all_words', label: 'All Words' },
    { value: 'exact_word', label: 'Exact Word' },
    { value: 'exact_all_words', label: 'Exact All Words' },
    { value: 'exact_sentence', label: 'Exact Sentence' },
    { value: 'by_id', label: 'By ID' },
  ],
  fontFamily: [
    { value: 'arial', label: 'Arial' },
    { value: 'comic_sans_ms', label: 'Comic Sans MS' },
    { value: 'courier_new', label: 'Courier New' },
    { value: 'tahoma', label: 'Tahoma' },
    { value: 'times_new_roman', label: 'Times New Roman' },
    { value: 'verdana', label: 'Verdana' },
  ],
  expandBodyStyle: [
    { value: 'original', label: 'Original' },
    { value: 'full_screen', label: 'Full Screen' },
  ],
};