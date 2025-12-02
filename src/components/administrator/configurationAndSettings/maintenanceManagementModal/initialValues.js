

export const getInitialValues = (selectedAction) => {
  const baseValues = {
    action: selectedAction || '',
    ruleConfig: {},
  };

  // Set default values based on selected action
  switch (selectedAction) {
    case 'delete_articles_publish_date':
      return {
        ...baseValues,
        ruleConfig: {
          minutes_number: '',
          olderThan: '',
          duration: '',
          section: '',
          status: '',
          process: '',
        },
      };
    case 'publish_articles_to_cms':
      return {
        ...baseValues,
        ruleConfig: {
          pub_id: '',
          article_status_id: '',
          new_article_status_id: '',
          image_status_id: '',
          new_image_status_id: '',
          site_type: '',
          api: '',
          new_article_status_error_id: '',
          run_at: '',
          run_always: false,
          process_number: '',
          vod_article_status: '',
          vod_image_status: '',
          publish_on_time: false,
        },
      };
    default:
      return baseValues;
  }
};