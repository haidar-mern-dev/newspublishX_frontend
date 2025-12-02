// utils/filterVisibility.js
export const getFieldVisibility = (selectedType) => {
  switch (selectedType?.value) {
    case 26:
      return {
        start: true,
        number_of_articles: true,
        art_sec: true,
        art_sub_sec: true,
        X_auto_complete: true,
      };
    case 3:
      return {
        start: true,
        number_of_articles: true,
        article_author: true,
        sort_by: true,
        article_field_type_search: true,
        art_body: true,
        art_body_search: true,
        text_content_exclude: true,
        art_sec: true,
        art_sub_sec: true,
        text_content_exclude_search: true,
      };
    case 28:
      return {
        cloned_page: true,
        cloned_widget: true,
      };
    case 6:
      return {
        selected_wysiwyg_text: true,
      };
    case 22:
      return {
        selected_wysiwyg_text_area: true,
      };
    case 9:
      return {
        menu_id: true,
        secondary_menu_id: true,
      };
    case 13:
      return {
        number_of_articles: true,
        date_limit: true,
        art_sec: true,
        art_sub_sec: true,
      };
    case 4:
      return {
        number_of_articles: true,
        access_control_section: true,
      };
    case 14:
      return {
        start: true,
        number_of_articles: true,
        art_sec: true,
        art_sub_sec: true,
      };
    case 19:
      return {
        start: true,
        number_of_articles: true,
      };
    case 25:
      return {
        start: true,
        number_of_articles: true,
        latest_news_section_: true,
      };
    default:
      return {};
  }
};

export const dropdownDataReducer = (state, action) => {
  switch (action.type) {
    case 'section':
      return { ...state, section: action.payload };
    case 'article_author':
      return { ...state, article_author: action.payload };
    case 'menu':
      return { ...state, menu: action.payload };
    case 'latestNews':
      return { ...state, latestNews: action.payload };
    default:
      return state;
  }
};
